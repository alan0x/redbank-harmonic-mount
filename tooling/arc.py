import json
from pathlib import Path
ops=json.loads(Path('ops.json').read_text())[:125]
for o in sorted((e for e in ops if e['t']),key=lambda o:abs(o['d'])):
 print(o['m'][0],o['d'],o['t'][1],len(o['f']),*o['f'])
