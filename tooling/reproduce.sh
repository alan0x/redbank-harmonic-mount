#!/bin/sh
set -eu
if [ "${1:-}" = "--from-step" ]; then
  python3 base.py > tree
  python3 fine.py
else
  python3 - <<'PYTHON'
from pathlib import Path
import hashlib
mesh=Path('../cad/upstream/analysis-mesh.gz').read_bytes()
if hashlib.sha256(mesh).hexdigest()!='5462067e3cc9c6e7da62e47b00ba51560e4700c6522c962eac734c4501569cc7':
    raise SystemExit('Unexpected reference mesh')
Path('fine.gz').write_bytes(mesh)
PYTHON
fi
c++ -O3 -std=c++17 scan.cpp -o scan
c++ -O3 -std=c++17 wrench.cpp -o wrench
c++ -O3 -std=c++17 ccd.cpp -o ccd
python3 plan.py
./scan .075 <jobs >result
./scan .048 offset <jobs >fine.out
python3 arc.py >arcs
./wrench .13 <arcs >access
python3 diag.py .052 10 15 20
python3 pcb.py
python3 compiledata.py
python3 ccdjobs.py >alljobs
./ccd <alljobs >allcontacts
python3 compare.py
python3 annotate.py
python3 build.py
python3 retained.py >retainedjobs
./ccd <retainedjobs >retained.out
