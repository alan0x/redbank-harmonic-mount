from world import *
from inspectparts import *
def sel(i,D,inward=True):
 return [(xy,z) for j,d,xy,z,inv,u in cylinders(w(i)) if abs(d-D)<.001 and inv==inward and u>340]
def near(xy,L):
 return min([(np.linalg.norm(p-xy),t.tolist()) for p,t in L])
for h,fl,g,first in [(171,49,0,196),(172,145,96,190)]:
 for i in range(first,first+6):
  xy,z=sel(i,4,False)[0]
  op=BRepAlgoAPI_Common(w(i),w(fl))
  print(i,fmt(xy),fmt(z),*[round(near(xy,sel(j,D))[0],6) for j,D in [(h,4.3),(g,4.5),(fl,3.7)]],round(props(op.Shape())[0],5))
for i in [182,183,184,185,186,187,188,189]:
 xy,z=sel(i,4,False)[0];print(i,fmt(xy),near(xy,sel(171 if i<186 else 172,4.3)))
for i in [74,75,160,162,204]:
 p=box(w(i)).mean(0);j=2 if i in (160,162) else 1;print(i,fmt(p),near(np.delete(p,j),sel(49 if j==1 else 145,3.3)))
for i in [208,142,207,46]:
 D={208:4.3,142:4,207:2.5,46:4}[i]
 for p,z in sel(i,D):
  a1,b1=p-([0,-43.29496] if i in (208,142) else [0,5])
  print(i,round(math.hypot(a1,b1),4),round(math.degrees(math.atan2(b1,a1))%360,4))
for k in [81,82,74,40]:
 print(k)
 for f in faces(read(files[k])):
  ad=BRepAdaptor_Surface(f,True)
  if ad.GetType()==GeomAbs_Plane and props(f,True)[0]>10:
   print(fmt(ad.Plane().Axis().Direction().Coord()),fmt(box(f).flatten()),round(props(f,True)[0],2))
  if ad.GetType()==GeomAbs_Cone and k==81:print('cone',fmt(box(f).flatten()))
