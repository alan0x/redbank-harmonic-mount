"""Offline integrity checks. Run from the repository root with Python 3."""
import csv
import gzip
import hashlib
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
def table(name):
    with (root / "data" / name).open(encoding="utf-8-sig", newline="") as fh:
        header, *rows = csv.reader(fh)
    assert all(len(row) == len(header) for row in rows), name
    return rows

def digest(data):
    return hashlib.sha256(data).hexdigest()

for md in root.rglob("*.md"):
    for link in re.findall(r'\]\(([^)]+)\)', md.read_text(encoding="utf-8")):
        if not link.startswith(("https://", "http://", "#")):
            assert (md.parent / link.split("#")[0]).exists(), (md, link)
for path in (root / "data").glob("*.csv"):
    table(path.name)
parts = table("E_stars-STEP-核对表.csv")
assert len(parts) == len(list((root / "cad/parts").glob("*.step"))) == 14
for row in parts:
    assert digest((root / "cad/parts" / row[1]).read_bytes()) == row[-1], row[1]
assert len(table("E_stars-CNC-圆柱孔段.csv")) == 109
assert digest(gzip.decompress((root / 'cad/upstream/E_start_assembly_v0.12.stp.gz').read_bytes())) == 'a51ad9110c2896429038e4cc5d660997a4a15e83bf550f5f70247a05cdf9cea7'
assert digest((root / 'cad/upstream/analysis-mesh.gz').read_bytes()) == '5462067e3cc9c6e7da62e47b00ba51560e4700c6522c962eac734c4501569cc7'
data = json.loads((root / 'tooling/data.json').read_text(encoding='utf-8'))
ops = data["ops"]
assert len(data['all']) == len(set(data['all'])) == 217
assert [o['id'] for o in ops] == list(range(1,224))
assert all(set(o['m']).isdisjoint(o['f']) for o in ops)
assert [o['id'] for o in ops[:125] if o['state']=='途中受阻'] == [47,49,106,107,119]
assert [o['id'] for o in ops[:125] if o['state']=='到位冲突'] == [5,37,63,96,101,103,123,124]
assert len(table("E_stars-连续接触.csv")) == 2318
paths = table("E_stars-路径明细.csv")
assert len(paths)==1600 and {int(r[0]) for r in paths}==set(range(1,224))
assert all(ops[int(r[0])-1]['state']==r[8] for r in paths)
screws = [o for o in ops[:125] if o['t']]
assert len(screws)==len(table('E_stars-螺钉工具.csv'))==61
assert [sum(bool(o['tools'][k]) for o in screws) for k in range(6)] == [0,0,12,31,31,41]
assert sum(bool(o['deadline']) for o in screws)==31
with tempfile.TemporaryDirectory() as directory:
    out = Path(directory)/'test.html'
    subprocess.run([sys.executable,'build.py',str(out)],cwd=root/'tooling',check=True)
    assert out.read_bytes()==(root/'docs/index.html').read_bytes()
print('PASS | 14 STEP parts | 223 operations | 61 screws | offline viewer | Markdown links')
