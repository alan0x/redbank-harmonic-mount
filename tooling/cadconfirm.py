from world import *
from OCP.gp import gp_Trsf,gp_Vec
def check(i,j,d,axis):
 tr=gp_Trsf();tr.SetTranslation(gp_Vec(*[q*d for q in axis]))
 a=w(i);b=w(j)
 if i==209:a=max(faces(a,TopAbs_SOLID),key=lambda f:props(f)[0])
 a=a.Moved(TopLoc_Location(tr));r=BRepAlgoAPI_Common(a,b)
 print(i,j,d,props(r.Shape())[0] if r.IsDone() else None,flush=True)
for i,j,x,t in [(79,0,13.4,2),(81,0,13.05,2),(79,49,3.8,2),(81,49,3.45,2),(60,179,0,-2),(179,60,0,-2),(181,152,0,3),(213,212,3.1,-2),(211,210,6.25,-2),(91,159,19.25,-2),(169,172,22,-3),(90,76,1.2,2),(62,49,0,-2),(209,147,68.5,3),(209,58,51.35,-2)]:
 v=[0,0,0];v[abs(t)-1]=1 if t>0 else -1;check(i,j,x,v)
