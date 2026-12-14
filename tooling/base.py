from pathlib import Path
import math,sys,numpy as np
from OCP.STEPCAFControl import STEPCAFControl_Reader
from OCP.STEPControl import STEPControl_Reader
from OCP.TDocStd import TDocStd_Document
from OCP.TCollection import TCollection_ExtendedString
from OCP.XCAFDoc import XCAFDoc_DocumentTool
from OCP.TDF import TDF_Label
try:from OCP.TDF import TDF_LabelSequence
except ImportError:from OCP.collections import Sequence_TDF_Label as TDF_LabelSequence
from OCP.TDataStd import TDataStd_Name
from OCP.TopLoc import TopLoc_Location
from OCP.TopAbs import TopAbs_FACE,TopAbs_SOLID,TopAbs_EDGE,TopAbs_REVERSED
from OCP.TopoDS import TopoDS
from OCP.TopExp import TopExp_Explorer
from OCP.BRepGProp import BRepGProp
from OCP.BRepBndLib import BRepBndLib
from OCP.Bnd import Bnd_Box
from OCP.GProp import GProp_GProps
from OCP.BRepAdaptor import BRepAdaptor_Surface
from OCP.GeomAbs import GeomAbs_Cylinder,GeomAbs_Plane,GeomAbs_Cone
from OCP.BRepCheck import BRepCheck_Analyzer
from OCP.BRepAlgoAPI import BRepAlgoAPI_Cut,BRepAlgoAPI_Common
from OCP.BRep import BRep_Tool
from OCP.BRepTools import BRepTools
a=Path('E_start_assembly_v0.12.stp')
def read(p):
 r=STEPControl_Reader();r.ReadFile(str(p));r.TransferRoots();return r.OneShape()
def faces(s,k=TopAbs_FACE):
 e=TopExp_Explorer(s,k)
 while e.More():
  yield (TopoDS.Face_s if hasattr(TopoDS,"Face_s") else TopoDS.Face)(e.Current()) if k==TopAbs_FACE else e.Current()
  e.Next()
def props(s,area=False):
 g=GProp_GProps()
 (BRepGProp.SurfaceProperties_s if area else BRepGProp.VolumeProperties_s)(s,g)
 return g.Mass(),np.array(g.CentreOfMass().Coord())
def box(s):
 bb=Bnd_Box();BRepBndLib.AddOptimal_s(s,bb,False,False)
 return np.array([bb.CornerMin().Coord(),bb.CornerMax().Coord()])
def fmt(v):return ','.join('%g'%x for x in np.round(v,5))
def tag(l):
 n=TDataStd_Name();return n.Get().ToExtString() if l.FindAttribute(TDataStd_Name.GetID_s(),n) else '?'
def assembly():
 doc=TDocStd_Document(TCollection_ExtendedString("MDTV-XCAF")); r=STEPCAFControl_Reader();r.SetNameMode(True);r.ReadFile(str(a));r.Transfer(doc)
 st=XCAFDoc_DocumentTool.ShapeTool_s(doc.Main())
 def visit(l,loc):
  loc=loc.Multiplied(st.GetLocation_s(l))
  if st.IsReference_s(l):
   ref=TDF_Label();st.GetReferredShape_s(l,ref);l=ref
  if st.IsAssembly_s(l):
   c=TDF_LabelSequence();st.GetComponents_s(l,c)
   for j in range(1,c.Length()+1):yield from visit(c.Value(j),loc)
  else:
   s=st.GetShape_s(l)
   yield (l.Tag(),tag(l),s,s.Moved(loc))
 roots=TDF_LabelSequence();st.GetFreeShapes(roots)
 for j in range(1,roots.Length()+1):yield from visit(roots.Value(j),TopLoc_Location())
if __name__=='__main__':
 import gzip, hashlib
 if not a.exists():
  archive = Path(__file__).resolve().parents[1]/'cad'/'upstream'/(a.name+'.gz')
  a.write_bytes(gzip.decompress(archive.read_bytes()))
 assert hashlib.sha256(a.read_bytes()).hexdigest()=='a51ad9110c2896429038e4cc5d660997a4a15e83bf550f5f70247a05cdf9cea7', 'Expected the exact v0.12 assembly'
 for i,(k,n,s,w) in enumerate(assembly()):
  print(i,k,n)
  if k in (40,54,59,61,71,73,74,81,82,84,86,87,89,90):
   BRepTools.Write_s(s,'s%d.brep'%k)
  BRepTools.Write_s(w,'w%d.brep'%i)
 assert i==230
