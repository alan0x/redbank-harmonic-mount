from base import *
from OCP.TopoDS import TopoDS_Shape
from OCP.BRep import BRep_Builder
def w(i):
 s=TopoDS_Shape()
 BRepTools.Read_s(s,'w%d.brep'%i,BRep_Builder())
 return s
