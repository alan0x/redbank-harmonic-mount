from world import *
from inspectparts import *
from OCP.BRepExtrema import BRepExtrema_DistShapeShape
from OCP.BRepBuilderAPI import BRepBuilderAPI_MakeVertex
from OCP.BRepAdaptor import BRepAdaptor_Curve
from OCP.BRepClass import BRepClass_FaceClassifier
from OCP.TopAbs import TopAbs_IN
from OCP.gp import gp_Pnt2d
def points(f):
 for ed in faces(f,TopAbs_EDGE):
  c=BRepAdaptor_Curve(TopoDS.Edge_s(ed) if hasattr(TopoDS, 'Edge_s') else TopoDS.Edge(ed))
  for q in (0,0.25,0.5,0.75,1):yield c.Value(c.FirstParameter()*(1-q)+c.LastParameter()*q)
 s=BRepAdaptor_Surface(f,True)
 for u in (.1,.3,.5,.7,.9):
  for v in (.1,.3,.5,.7,.9):
   x=s.FirstUParameter()*(1-u)+s.LastUParameter()*u
   y=s.FirstVParameter()*(1-v)+s.LastVParameter()*v
   if BRepClass_FaceClassifier(f,gp_Pnt2d(x,y),1e-7).State()==TopAbs_IN:yield s.Value(x,y)
def test(S,T):
 F=list(faces(S));G=list(faces(T));b=np.array([box(g).flatten() for g in G])
 count=0;maxerr=0
 for f in F:
  g=G[np.argmin(abs(b-box(f).flatten()).max(1))]
  calc=BRepExtrema_DistShapeShape();calc.LoadS2(g)
  for p in points(f):
   calc.LoadS1(BRepBuilderAPI_MakeVertex(p).Vertex());calc.Perform()
   if not calc.IsDone():raise RuntimeError
   count+=1;maxerr=max(maxerr,calc.Value())
 return count,maxerr
for k in order:
 s=get('s%d'%k);t=read(files[k]);print(k,*test(s,t),*test(t,s),flush=True)
