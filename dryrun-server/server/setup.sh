#!/usr/bin/env bash
# One-shot setup for the dry-run server on a fresh Ubuntu 22.04/24.04 VM (Oracle Cloud Ampere A1 or any VPS).
# Usage (on the VM, from the dryrun-server folder):  sudo DOMAIN=dryrun.yourtechbuddy101.com bash server/setup.sh
set -euo pipefail
DOMAIN="${DOMAIN:?set DOMAIN, e.g. DOMAIN=dryrun.yourtechbuddy101.com}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
APP=/opt/ytb-dryrun

echo "==> packages"
apt-get update -y
apt-get install -y ca-certificates curl gnupg nodejs debian-keyring debian-archive-keyring apt-transport-https iptables-persistent

echo "==> swap on small servers (the free 1 GB Oracle Micro needs it to build and run)"
MEM_MB=$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo)
if [ "$MEM_MB" -lt 3000 ] && ! swapon --show | grep -q /swapfile; then
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "==> docker"
if ! command -v docker >/dev/null; then curl -fsSL https://get.docker.com | sh; fi
systemctl enable --now docker

echo "==> caddy (automatic HTTPS)"
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi

echo "==> open ports 80/443 in the VM firewall (Oracle images block them by default)"
for p in 80 443; do
  iptables -C INPUT -p tcp --dport $p -m state --state NEW -j ACCEPT 2>/dev/null || iptables -I INPUT 5 -p tcp --dport $p -m state --state NEW -j ACCEPT
done
netfilter-persistent save || true

echo "==> sandbox image (takes 5-10 minutes the first time)"
docker build -t ytb-dryrun "$HERE"

echo "==> app"
id ytbdr >/dev/null 2>&1 || useradd --system --create-home --shell /usr/sbin/nologin ytbdr
usermod -aG docker ytbdr
mkdir -p $APP && cp "$HERE/server/server.mjs" $APP/
if [ ! -f /etc/ytb-dryrun.env ]; then
  echo "DR_KEY=$(openssl rand -hex 24)" > /etc/ytb-dryrun.env
  echo "DR_CONCURRENCY=$([ "$MEM_MB" -lt 3000 ] && echo 1 || echo 3)" >> /etc/ytb-dryrun.env   # one run at a time on 1 GB
  chmod 600 /etc/ytb-dryrun.env
fi
if [ "$MEM_MB" -lt 3000 ]; then   # slow 1 GB server: allow more time per run
  grep -q '^DR_TRACE_TIMEOUT=' /etc/ytb-dryrun.env || echo "DR_TRACE_TIMEOUT=20" >> /etc/ytb-dryrun.env
  grep -q '^DR_HARD_MS=' /etc/ytb-dryrun.env || echo "DR_HARD_MS=55000" >> /etc/ytb-dryrun.env
fi
cat > /etc/systemd/system/ytb-dryrun.service <<EOF
[Unit]
Description=YourTechBuddy dry-run server
After=docker.service
Requires=docker.service

[Service]
User=ytbdr
EnvironmentFile=/etc/ytb-dryrun.env
ExecStart=/usr/bin/node $APP/server.mjs
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now ytb-dryrun
systemctl restart ytb-dryrun

cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
  encode gzip
  reverse_proxy 127.0.0.1:8080
}
EOF
systemctl reload caddy || systemctl restart caddy

echo "==> cleanup job: remove leftover containers every 10 minutes"
cat > /etc/cron.d/ytb-dryrun <<'EOF'
*/10 * * * * root docker ps -q --filter "name=dr-" --filter "status=running" | xargs -r docker inspect -f '{{.ID}} {{.State.StartedAt}}' | awk '{ cmd="date -d "$2" +%s"; cmd | getline s; close(cmd); if (systime()-s > 120) print $1 }' | xargs -r docker kill >/dev/null 2>&1
EOF

sleep 2
echo
echo "Done. Health check:"
curl -s 127.0.0.1:8080/health; echo
echo
echo "Your shared secret (put it in the Cloudflare Worker as DRYRUN_KEY):"
grep DR_KEY /etc/ytb-dryrun.env | cut -d= -f2
echo "Server URL (put it in the Worker as DRYRUN_URL): https://$DOMAIN"
