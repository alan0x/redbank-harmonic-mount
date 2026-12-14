from world import *
from OCP.BRepMesh import BRepMesh_IncrementalMesh
import struct,gzip,json,os
from collections import Counter
def geom(s):
 BRepMesh_IncrementalMesh(s,0.095,False,0.40,True)
 if any(BRep_Tool.Triangulation_s(f,TopLoc_Location()) is None for f in faces(s)):
  BRepTools.Clean_s(s)
  BRepMesh_IncrementalMesh(s,0.010,False,0.11,False)
 vs=[];tris=[]
 for f in faces(s):
  loc=TopLoc_Location();tr=BRep_Tool.Triangulation_s(f,loc)
  if tr is None:raise ValueError('unmeshed face')
  t=loc.Transformation()
  offset=len(vs)-1
  for q in range(1,tr.NbNodes()+1):vs.append(tr.Node(q).Transformed(t).Coord())
  rev=f.Orientation()==TopAbs_REVERSED
  for q in range(1,tr.NbTriangles()+1):
   x,y,z=tr.Triangle(q).Get();tris.append((x+offset,(z if rev else y)+offset,(y if rev else z)+offset))
 V=np.array(vs);F=np.array(tris)
 assert abs(V).max()<163.8
 return V,F
omit={52,64,66,68,92,94,148,154,156,158,164,166,204,205}
def pack():
 with gzip.open('assembly.gz','wb',compresslevel=5) as out:
  for i in range(231):
   if i in omit:continue
   s=w(i)
   if i==209:s=max(faces(s,TopAbs_SOLID),key=lambda f:props(f)[0])
   V,F=geom(s)
   print(i,len(V),len(F),flush=True)
   out.write(struct.pack('<III',i,len(V),len(F)))
   out.write(np.round(V*200).astype('<i2').tobytes())
   out.write(F.astype('<u2' if len(V)<65536 else '<u4').tobytes())
if __name__=='__main__':pack()
