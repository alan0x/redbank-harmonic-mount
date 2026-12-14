from world import *
from OCP.gp import gp_Trsf,gp_Vec,gp_Ax1,gp_Ax2,gp_Pnt,gp_Dir
from OCP.BRepPrimAPI import BRepPrimAPI_MakeCylinder
from OCP.BRepExtrema import BRepExtrema_DistShapeShape
def shift(s,xyz):
 t=gp_Trsf();t.SetTranslation(gp_Vec(*xyz));return s.Moved(TopLoc_Location(t))
def report(a,b,tag):
 q=BRepAlgoAPI_Common(a,b); dist=BRepExtrema_DistShapeShape(a,b)
 print(tag,round(props(q.Shape())[0],6) if q.IsDone() else 'ERR',round(dist.Value(),6) if dist.IsDone() else 'ERR',flush=True)
cover=max(faces(w(209),TopAbs_SOLID),key=lambda f:props(f)[0])
report(w(213),cover,'GPS bracket')
for i in (79,81):
 for y in (0,.3,.5):
  report(shift(w(i),(0,y,0)),w(49),f'{i}+{y}mm flange')
for p in [(-5,5,0),(0,5,0),(0,0,0),(-5,16,0),(-5,69,0)]:
 report(shift(w(206),p),cover,f'PCB{p}')
def cylinder(xyz,d,r,h):return BRepPrimAPI_MakeCylinder(gp_Ax2(gp_Pnt(*xyz),gp_Dir(*d)),r,h).Shape()
for x in (-20,20):
 for j in (210,211):
  for r in [2,3.5]:
   report(cylinder((x,-110.6,5),(0,-1,0),r,100),w(j),f'handle {x} R{r} vs {j}')
# virtual coaxial straight gauge, restricted to the machined seat
center=(0,-43.29495,-68)
for ang in (0,2.5):
 tr=gp_Trsf();tr.SetRotation(gp_Ax1(gp_Pnt(*center),gp_Dir(0,0,1)),math.radians(ang))
 part=w(208).Moved(TopLoc_Location(tr))
 for i in range(6):
  a=math.radians(-12.5+60*i);x,y=11.5*math.cos(a),center[1]+11.5*math.sin(a)
  for r,z in ((2,-68),(3.5,-70.4)):
   report(cylinder((x,y,z),(0,0,-1),r,100),part,f'DEC {ang} hole {i+1} R{r}')

