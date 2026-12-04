# Sandbox image for the YourTechBuddy dry-run tracer: Java, C, C++, Go, Rust, JavaScript.
# Works on amd64 and arm64 (Oracle Cloud Ampere A1).
FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl gcc g++ gdb python3 openjdk-21-jdk-headless golang-go nodejs coreutils procps \
    && rm -rf /var/lib/apt/lists/*

# Rust from rustup (ships the gdb pretty printers), installed system-wide
ENV RUSTUP_HOME=/opt/rustup CARGO_HOME=/opt/cargo PATH=/opt/cargo/bin:$PATH
RUN curl -sSf https://sh.rustup.rs | sh -s -- -y --profile minimal --default-toolchain stable --no-modify-path \
    && chmod -R a+rX /opt/rustup /opt/cargo

COPY tracers /opt/dryrun
RUN cd /opt/dryrun/java && javac -g Tracer.java && chmod -R a+rX /opt/dryrun

# pre-warm the Go build cache (debug build of the common std packages); copied to /tmp per run
COPY warm/main.go /tmp/warm/main.go
RUN cd /tmp/warm && GOCACHE=/opt/gocache GO111MODULE=off CGO_ENABLED=0 go build -gcflags='all=-N -l' -o /tmp/warm/p main.go \
    && rm -rf /tmp/warm && chmod -R a+rX /opt/gocache

# precompiled bits/stdc++.h (same flags run.py uses): cuts C++ compile time by ~1s
RUN H=$(echo '#include <bits/stdc++.h>' | g++ -std=gnu++20 -H -fsyntax-only -x c++ - 2>&1 | grep -m1 'bits/stdc++.h' | awk '{print $2}') \
    && mkdir -p /opt/pch/bits && g++ -std=gnu++20 -g -O0 -fno-omit-frame-pointer -x c++-header "$H" -o /opt/pch/bits/stdc++.h.gch \
    && chmod -R a+rX /opt/pch

RUN useradd -m -u 10001 runner
USER runner
WORKDIR /work
ENTRYPOINT ["python3", "/opt/dryrun/entry.py"]
