# DSA practice problems

One judged problem per DSA topic. `p1.py`–`p8.py` hold the problems: statement, signature, a reference solution and the tests (each test has a checklist label; `h=True` means hidden until Submit).

Rebuild after editing:

    cd tools/dsa-judge && python3 build.py

This runs every reference solution to compute the expected outputs and writes `assets/dsa-problems.json`. Big inputs are stored as seeded recipes (`G(...)`) that the Java and Python harnesses in `assets/judge.js` rebuild identically; big outputs are stored as a hash.
