# Dry-run server (Java, C, C++, Go, Rust, JavaScript)

Python dry runs happen in the browser. The other six languages are compiled and traced here, on your own
server, one fresh locked-down Docker container per run (no network, 512 MB RAM, 1 CPU, 10 s limit, read-only disk,
non-root user). The website never talks to this server directly: the Cloudflare Worker checks Premium and a daily
limit (`DRYRUN_DAILY_LIMIT`, default 150) and then forwards the run with a shared secret.

```
browser ──► Worker /api/dryrun/run (Premium + daily limit) ──► https://dryrun.yourtechbuddy101.com/run ──► docker run …
```

## 1. Create the free Oracle Cloud VM (about 20 minutes, one time)

1. Sign up at **cloud.oracle.com** → *Start for free*. A card is needed for verification only. The Always Free
   tier does not charge you. Pick the home region closest to your users (Mumbai or Hyderabad). It can't be changed later.
2. Menu → **Compute → Instances → Create instance**.
   - Image: **Canonical Ubuntu 24.04**.
   - Shape: *Change shape* → **Ampere** → `VM.Standard.A1.Flex`, **4 OCPU, 24 GB** (all Always Free).
     If it says "out of capacity", try 2 OCPU / 12 GB or another availability domain, or retry later.
   - Networking: keep "Assign a public IPv4 address" on.
   - SSH keys: *Generate a key pair for me* → **download the private key** (keep it safe).
   - Boot volume: 100 GB is fine.
3. When it's *Running*, copy the **Public IP address**.
4. Open web ports: on the instance page click the **Subnet** → **Security list** → *Add ingress rules*:
   source `0.0.0.0/0`, TCP, destination ports `80,443`.

## 2. Point a subdomain at it

Wherever your domain's DNS lives, add an **A record**: `dryrun` → the VM's public IP.
If the DNS is on Cloudflare, set it to **DNS only (grey cloud)** so the server can get its HTTPS certificate.

## 3. Install (about 10 minutes, one command)

From your Mac:

```bash
chmod 600 ~/Downloads/ssh-key-*.key
ssh -i ~/Downloads/ssh-key-*.key ubuntu@<PUBLIC_IP>
```

On the VM:

```bash
git clone https://github.com/<you>/<your-site-repo>.git site
cd site/dryrun-server
sudo DOMAIN=dryrun.yourtechbuddy101.com bash server/setup.sh
```

It installs Docker and Caddy, builds the sandbox image, starts the service and prints two values at the end:
**DRYRUN_URL** and **DRYRUN_KEY**.

## 4. Connect the Worker

```bash
cd api
npx wrangler secret put DRYRUN_URL   # paste https://dryrun.yourtechbuddy101.com
npx wrangler secret put DRYRUN_KEY   # paste the key from setup.sh
make api-deploy
```

Done. /dryrun/ and the playground's **Dry run** button now work for every language (Premium only).
Until the secrets are set, those languages show "Dry run for this language is not switched on yet."

## Running it

- Health: `curl https://dryrun.yourtechbuddy101.com/health` shows runs, errors and the queue.
- Logs: `sudo journalctl -u ytb-dryrun -f`
- Update after changing tracers: `cd ~/site && git pull && cd dryrun-server && sudo docker build -t ytb-dryrun . && sudo cp server/server.mjs /opt/ytb-dryrun/ && sudo systemctl restart ytb-dryrun`
- Capacity: 3 runs at once (`DR_CONCURRENCY` in `/etc/ytb-dryrun.env`), most runs take 0.3–1.5 s. Extra requests
  queue (up to 30), then get "busy, try again".
- Oracle reclaims Always Free VMs that sit almost completely idle for 7 days. Real traffic avoids that. If you
  ever see the instance stopped, start it again from the console.

## Test locally (optional, needs Docker)

```bash
docker build -t ytb-dryrun .
echo '{"lang":"c","code":"#include <stdio.h>\nint main(){int a=2;printf(\"%d\\n\",a*3);}"}' | docker run --rm -i --network none ytb-dryrun
```

## Limits worth knowing

- Up to 1,500 steps and 10 s per run; code up to 20,000 characters, input up to 10,000.
- Java: the class with `main` can have any name. C/C++/Go/Rust need a `main`. JavaScript runs as a Node script
  (`readline()` reads the next input line, like the playground).
- A loop written entirely on one line in C/C++/Go/Rust (`while(1){ s++; }`) shows as a single step until the time limit.
  Normal multi-line loops step fine.
- Go maps show as `map (...)` rather than their contents.
