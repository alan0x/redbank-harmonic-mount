from world import *
from inspectparts import *
from csv import writer
from hashlib import sha256
P=Path('.')
print('assembly',sha256(a.read_bytes()).hexdigest())
with (P/'E_stars-CNC-圆柱孔段.csv').open('w',encoding='utf-8-sig') as file:
 out=writer(file);out.writerow(['加工单','STEP 文件','孔轴','直径 mm','垂直于孔轴的坐标轴','中心坐标 1 mm','中心坐标 2 mm','起点 mm（局部坐标小值）','终点 mm（局部坐标大值）','直壁长度 mm','备注'])
 for num,k in enumerate(order,1):
  s=read(files[k])
  for j,d,xy,z,inv,u in cylinders(s):
   if inv and u>359:
    out.writerow([num,files[k].name,'XYZ'[j],round(d,5),['YZ','XZ','XY'][j],*map(float,np.round(xy,5)),*map(float,np.round(z,5)),round(z[1]-z[0],5),'环槽外壁' if k==40 and abs(d-39.1)<.01 else '相交凸键，长度为最大跨度' if k==82 and abs(d-8)<.001 and z[1]-z[0]>6 else ''])
with (P/'E_stars-STEP-核对表.csv').open('w',encoding='utf-8-sig') as file:
 out=writer(file);out.writerow(['加工单','STEP 文件','原装配引用数','原实体数','拆分实体数','原面数','拆分面数','原体积 mm³','拆分体积 mm³','最大包围盒坐标差 mm','BRep 检查','STEP SHA256'])
 for k in order+[84,86,87,89,90]:
  s=get('s%d'%k);t=read(files[k])
  vs,vt=next(l.split()[1:] for l in Path('volume').read_text().splitlines() if l.split()[0]==str(k))
  out.writerow([order.index(k)+1 if k in order else '未列入CNC',files[k].name,sum(l.split()[1]==str(k) for l in Path('tree').read_text().split('\n') if len(l.split())>1),*[len(list(faces(x,kind))) for kind in (TopAbs_SOLID,TopAbs_FACE) for x in (s,t)],round(float(vs),6),round(float(vt),6),'%.3e'%np.max(abs(box(s)-box(t))),'通过' if BRepCheck_Analyzer(t).IsValid() else '需检查',sha256(files[k].read_bytes()).hexdigest()])
