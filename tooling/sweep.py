from world import *
from OCP.gp import gp_Vec,gp_Trsf,gp_Ax1,gp_Pnt,gp_Dir
import json
def shift(s,dr,r=0):
 t=gp_Trsf();t.SetTranslation(gp_Vec(*dr));s=s.Moved(TopLoc_Location(t))
 if r:
  t.SetRotation(gp_Ax1(gp_Pnt(0,-43.29495,0),gp_Dir(0,0,1)),math.radians(r));s=s.Moved(TopLoc_Location(t))
 return s
def mm(s,t):
 op=BRepAlgoAPI_Common(s,t)
 if not op.IsDone():return None
 return round(props(op.Shape())[0],5)
tests=[(196,49,[0,1,0]),(221,39,[0,1,0]),(95,62,[0,-1,0]),(86,72,[0,-1,0]),(90,76,[0,-1,0]),(62,49,[0,-1,0]),(185,171,[0,1,0]),(187,172,[0,0,-1]),(50,53,[0,-1,0]),(167,161,[0,0,1])]
out=[]
for a1,b1,dr in tests:
 s,t=w(a1),w(b1);v=[]
 for u in range(15,-1,-1):
  x=shift(s,np.array(dr,dtype=float)*u)
  v.append(mm(x,t))
 print(a1,b1,v,flush=True)
 out.append([a1,b1,dr,v]);Path('sweep.json').write_text(json.dumps(out))
