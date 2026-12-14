import json,csv
from pathlib import Path
data=json.loads(Path('data.json').read_text())
ops=data['ops']
def save():
 with open('连续接触.csv','w',encoding='utf-8-sig',newline='') as f:
  w=csv.writer(f)
  w.writerow(['工序','类别','移动零件或对应螺钉编号','工具段','参照件编号','首次表面接触距原位约 mm','同件对有体积重合记录','解释'])
  for line in open('allcontacts'):
   r,a,b,x=line.split();n=int(r)%1000;t=int(r)//1000;a=int(a);b=int(b);x=float(x)
   o=ops[n-1];seg=(a-1000)//300 if t else None
   hits=o['hits'] if not t else sum(o['tools'][(t-1)*3:t*3],[])
   matched=any(a==h[0] and b==h[1] for h in hits)
   extra=not matched and x>.001
   w.writerow([n,['零件','当步工具','完工工具'][t],a if not t else o['m'][0],'' if not t else ['A 细杆','A 加粗段','A 手柄','B 长杆','B 手柄','C 短粗杆','C 手柄'][seg],b,round(x,5),'是' if matched else '否','单独核表面接触' if extra else '终点附近' if x<=.001 else '参考体积明细'])
   if extra and t==0:o.setdefault('touch',[]).append([a,b,round(x,3)])
 Path('data.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
save()

