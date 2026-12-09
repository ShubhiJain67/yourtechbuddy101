#!/bin/bash
# Run by .github/workflows/oracle-retry.yml every few minutes.
# Tries to create a free dry-run server in Oracle Mumbai every ~20s for up to ~5h45m, then stops.
# NAME / SHAPE pick which one: dryrun = Ampere VM.Standard.A1.Flex (default), dryrun-micro = AMD VM.Standard.E2.1.Micro.
# Uses the network ("dryrun-vcn" / "dryrun-subnet") that oracle-retry.sh already made in Cloud Shell.
# Writes created=yes and ip=<address> to $GITHUB_OUTPUT when it gets a server.
set -u
DOMAIN="dryrun.yourtechbuddy101.com"
REPO="https://github.com/ShubhiJain67/yourtechbuddy101.git"
T=$(sed -n 's/^tenancy *= *//p' ~/.oci/config | head -1)
[ -z "$T" ] && { echo "OCI_CONFIG secret has no tenancy= line"; exit 1; }
q() { "$@" 2>/dev/null; }
NAME="${NAME:-dryrun}"; SHAPE="${SHAPE:-VM.Standard.A1.Flex}"
# Ampere: ask for the whole free allowance first (4 OCPU / 24 GB), then smaller. All of these are Always Free.
if [ "$SHAPE" = VM.Standard.A1.Flex ]; then SIZES=('{"ocpus":4,"memoryInGBs":24}' '{"ocpus":2,"memoryInGBs":12}' '{"ocpus":1,"memoryInGBs":6}'); else SIZES=(''); fi

for state in RUNNING PROVISIONING STARTING STOPPED; do
  if [ -n "$(q oci compute instance list --compartment-id "$T" --display-name "$NAME" --lifecycle-state $state --query 'data[0].id' --raw-output)" ]; then
    echo "A server named '$NAME' already exists ($state). Nothing to do — you can disable this workflow."; exit 0
  fi
done

AD=$(oci iam availability-domain list --compartment-id "$T" --query 'data[0].name' --raw-output) || exit 1
IMG=$(oci compute image list --compartment-id "$T" --operating-system "Canonical Ubuntu" --operating-system-version "24.04" \
      --shape "$SHAPE" --sort-by TIMECREATED --sort-order DESC --query 'data[0].id' --raw-output)
VCN=$(q oci network vcn list --compartment-id "$T" --display-name dryrun-vcn --query 'data[0].id' --raw-output)
SUB=$(q oci network subnet list --compartment-id "$T" --vcn-id "$VCN" --display-name dryrun-subnet --query 'data[0].id' --raw-output)
[ -z "$IMG" ] && { echo "Couldn't find the Ubuntu 24.04 image"; exit 1; }
[ -z "$SUB" ] && { echo "No dryrun-subnet found. Run oracle-retry.sh once in Cloud Shell to create the network."; exit 1; }

cat > /tmp/dryrun-init.sh <<INIT
#!/bin/bash
git clone $REPO /opt/site
cd /opt/site/dryrun-server && DOMAIN=$DOMAIN bash server/setup.sh > /var/log/dryrun-setup.log 2>&1
INIT

# keep trying for up to 5h45m (GitHub stops a job at 6h); the hourly schedule starts the next run
end=$((SECONDS + 20700)); n=0
while [ $SECONDS -lt $end ]; do
  for size in "${SIZES[@]}"; do
    if [ -n "$size" ]; then CFG=(--shape-config "$size"); else CFG=(); fi
    n=$((n + 1))
    out=$(oci compute instance launch --no-retry --availability-domain "$AD" --compartment-id "$T" --display-name "$NAME" \
          --shape "$SHAPE" "${CFG[@]}" --image-id "$IMG" --subnet-id "$SUB" --assign-public-ip true \
          --boot-volume-size-in-gbs 50 --ssh-authorized-keys-file /tmp/dryrun.pub --user-data-file /tmp/dryrun-init.sh 2>&1)
    if echo "$out" | grep -q '"lifecycle-state"'; then
      ID=$(echo "$out" | python3 -c 'import json,sys; print(json.load(sys.stdin)["data"]["id"])')
      echo "Created ($size). Waiting for it to start…"
      oci compute instance get --instance-id "$ID" --wait-for-state RUNNING --max-wait-seconds 600 >/dev/null 2>&1
      IP=""; for i in $(seq 30); do   # the address can take a few minutes to appear
        IP=$(q oci compute instance list-vnics --instance-id "$ID" --query 'data[0]."public-ip"' --raw-output)
        [ -n "$IP" ] && [ "$IP" != null ] && break; IP=""; sleep 10
      done
      [ -z "$IP" ] && IP="(not shown yet: see Compute > Instances > $NAME in the Oracle console)"
      echo "created=yes" >> "$GITHUB_OUTPUT"; echo "ip=$IP" >> "$GITHUB_OUTPUT"; echo "size=$size" >> "$GITHUB_OUTPUT"
      echo "Server is running. Public IP: $IP"; exit 0
    fi
    if echo "$out" | grep -qiE 'capacity|TooManyRequests|InternalError'; then
      echo "$(date -u '+%H:%M') try $n ($size): no room yet"; continue
    fi
    echo "Stopped on an unexpected error:"; echo "$out" | head -20; exit 1
  done
  sleep 20
done
echo "No room this round. The next scheduled run will try again."
