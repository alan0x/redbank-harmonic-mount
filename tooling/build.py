from pathlib import Path
import json,base64
def uri(f):return 'data:text/javascript;base64,'+base64.b64encode(Path(f).read_bytes()).decode()
lib={'three':uri('three.module.min.js'),'three/addons/OrbitControls.js':uri('OrbitControls.js')}

s=Path('ui.html').read_text().replace('%%LIB%%',json.dumps({'imports':lib})).replace('%%DATA%%',base64.b64encode(Path('assembly.gz').read_bytes()).decode()).replace('%%SWEEP%%',Path('sweep.json').read_text()).replace('%%APP%%',Path('app.js').read_text()).replace('%%PATHDATA%%',Path('data.json').read_text()).replace('// INCLUDE_ROUTE',Path('route.js').read_text()).replace('%%LIC%%',(Path('../LICENSE').read_text()+'\n'+Path('THREE-LICENSE.txt').read_text()))
import sys
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path('E_stars.html')
out.write_text(s, encoding='utf-8')
