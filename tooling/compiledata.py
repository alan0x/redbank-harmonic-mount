import sys,json,csv,math
sys.argv.append('fine.out')
from analyze import *
from collections import Counter
labels=json.loads(Path('labels.json').read_text())
def name(i):return labels['labels'][str(i)]+' #'+str(i)
def direction(d):return 'XYZ'[abs(d)-1]+('+' if d>0 else '−')
arms={int(i):s for i,s in map(str.split,open('access'))}
variants=[[0,1,2],[3,4],[5,6]]
def series(file):
 return {tuple(map(int,row[:3])):{int(x.split(':')[0]):float(x.split(':')[1]) for x in row[16:]} for row in map(str.split,open(file))}
lines=series('fine.out')
def segment(a,b,d,v):
 # compress contact profile to sparse strips for slider
 z=lines.get((a,b,d),{})
 spans=[]
 for k,x in z.items():
  if x<.002:continue
  if not spans or k/4>spans[-1][1]+.251:spans.append([k/4,k/4])
  else:spans[-1][1]=k/4
 return [a,b,round(v[0],3),round(v[1],3),v[2],round(v[3],4),round(v[4],4),spans]
def tooth(i,j):
 return ((i in [177,178,179,202,203] and j==0) or (i in [180,181,216,217,218] and j==96) or (i in range(190,202) and j in [49,145]) or (i in [91,93,163,165] and j in [74,75,160,162]) or (i in [63,65,67,153,155,157] and j in [51,147]) or (i in [*range(182,190),219,220] and j in range(173,177)) or (i in range(223,231) and j==209) or (i in [221,222] and j==46))
def kind(i,j,v):
 if i in [61,151,50,146] or j in [61,151,50,146]:return '柔性件'
 if tooth(i,j):return '查螺纹'
 if (i,j) in [(53,10),(49,0),(71,53),(90,53),(59,86),(56,59),(60,59),(54,51),(150,106),(145,96),(159,150),(167,150),(149,147),(167,161),(59,95)]:return '查公差'
 if v[3]>.1 and v[4]<.05:return '途中受阻'
 if v[4]>.4:return '到位冲突'
 return '局部复核'
rank=['途中受阻','到位冲突','柔性件','局部复核','查螺纹','查公差','未见阻挡','独立起件']
def writer(file,headers):
 f=open(file,'w',encoding='utf-8-sig',newline='');wr=csv.writer(f);wr.writerow(headers);return wr,f
wp,fp=writer('路径明细.csv',['工序','分组','装配步','工序名','移动件','已装参照数量','从哪侧进','行程 mm','综合标记','移动件编号','参照件编号','参照件','分类','最早重合距终点 mm','最后重合距终点 mm','峰值位置 mm','估算峰值 mm³','估算终点 mm³','说明'])
wt,ft=writer('螺钉工具.csv',['工序','步骤','螺钉','头中心 X','头中心 Y','头中心 Z','进工具侧','当步细杆 A','当步长杆 B','当步短粗 C','整机细杆 A','整机长杆 B','整机短粗 C','L 形工具最长连续可用角窗约 °','最早影响 A 的后续工序','说明','L 形角窗起点 °','L 形角窗终点 °','角度从哪根正轴朝哪根正轴量取'])
for angle in [10,15,20]:
 ops.append(dict(s=22,m=[209,206,212,213],f=ops[103]['f'],d=-2,l=205,title=f'外罩带板与 GPS · 斜移 {angle}°',t=None,alt=True,angle=angle))
assert Path('pcb.ok').read_text()=='verified'
ops.append(dict(s=21,m=[206],f=[209],d=2,l=135,t=None,title='主板入罩 · 三段平移',alt=True,bend=True))
for angle in [10,15,20]:
 ops.append(dict(s=22,m=[209],f=ops[103]['f'],d=-2,l=205,title=f'空罩与裸机芯 · 斜移 {angle}°',t=None,alt=True,angle=angle))
hits_by_step=Counter();counts=Counter()
for n,o in enumerate(ops,1):
 i=o['m'][0];d=o['d'];o['id']=n;ref=o['f']
 if 'angle' in o:
  result=load('d/angle%d.0'%o['angle'])
  tests=[(a,b,v) for (a,b,_),v in result.items() if a in o['m'] and b in ref and v[3]>.001]
 elif o.get('bend'):tests=[]
 else:tests=fails(o,threshold=.001)
 o['hits']=sorted([segment(a,b,d,v)+[kind(a,b,v)] for a,b,v in tests],key=lambda h:(rank.index(h[-1]),-h[5]))
 o['state']=o['hits'][0][-1] if tests else '未见阻挡' if ref else '独立起件'
 o['side']=direction(d) if 'angle' not in o else '从 Y− 向 Z+ 偏 %d°'%o['angle']
 if o.get('bend'):o['side']='Y+ 偏 X− 5 mm，余 5 mm 回正'
 o['title']=o['title'] or name(i)
 if n in [139,140]:o['title']='原路径对照 · 预穿后只看工具'
 if n in [206,207]:o['title']='离体检查 · 仅排除减速器与法兰'
 if n<=125:counts[o['state']]+=1
 note='相对原图位 (-5,130,0) → (-5,5,0) → (0,5,0) → (0,0,0)' if o.get('bend') else ''
 if o['t']:
  def path(k,later=False):
   tt=[segment(a,b,d,v) for h in variants[k] for a,b,v in fails(o,h,later,.001)]
   return sorted(tt,key=lambda x:-x[2])
  o['tools']=[path(k) for k in range(3)]+[path(k,True) for k in range(3)]
  if n<=125:
   s=arms[i];o['arc']=s
   o['arcLen']=min(360,max(map(len,(s+s).split('1'))))
   blocks=set(x[1] for x in o['tools'][3])
   after=next((p+1 for p,r in enumerate(ops[n:125],n) if i in r['f']+r['m'] and (set(r['m']+r['f'])&blocks)),None)
   o['deadline']=after
   def txt(h):return '、'.join(dict.fromkeys(name(x[1]) for x in h)) or '未见阻挡'
   note='先处理螺钉本身的进路，再讨论工具' if n in (47,49) else '未核槽型与有效牙深'
   start=0 if o['arcLen']==360 else next(k for k in range(360) if (s+s)[k:k+o['arcLen']]=='0'*o['arcLen'])
   ax=abs(d)-1
   wt.writerow([n,o['s'],name(i),*[round(x,4) for x in o['t'][0]],o['side'],*[txt(h) for h in o['tools']],o['arcLen'],after or '—',note,start,(start+o['arcLen']-1)%360,'XYZ'[(ax+1)%3]+'+ → '+'XYZ'[(ax+2)%3]+'+'])
 for h in o['hits'] or [None]:
  row=[n,'基准顺序' if n<=125 else '对照',o['s'],o['title'],' '.join(map(str,o['m'])),len(ref),o['side'] if ref else '—',o['l'] if ref else 0,o['state']]
  row+=[h[0],h[1],name(h[1]),h[-1],*h[2:7]] if h else ['']*9
  wp.writerow(row+[note])
print(counts)
for k in range(6):print(k, sum(bool(o['tools'][k]) for o in ops[:125] if o['t']))
print([(i+1,o.get('deadline')) for i,o in enumerate(ops[:125]) if o.get('deadline')])
Path('data.json').write_text(json.dumps(dict(ops=ops,all=allp),ensure_ascii=False,separators=(',',':')))
fp.close();ft.close()
