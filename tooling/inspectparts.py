from base import *
parts=Path(__file__).resolve().parents[1]/'cad'/'parts'
files={int(p.stem.split('-')[-1]):p for p in parts.glob('*.step')}
order=[59,54,71,61,73,74,40,81,82]
from OCP.TopoDS import TopoDS_Shape
from OCP.BRep import BRep_Builder
def get(f):
 s=TopoDS_Shape();BRepTools.Read_s(s,f+'.brep',BRep_Builder());return s
def cylinders(s):
 for f in faces(s):
  surf=BRepAdaptor_Surface(f,True)
  if surf.GetType()==GeomAbs_Cylinder:
   c=surf.Cylinder();ax=np.array(c.Axis().Direction().Coord());j=np.argmax(abs(ax))
   if abs(ax[j])<0.9999:continue
   bb=box(f);xy=np.delete(c.Location().Coord(),j)
   yield j, 2*c.Radius(),xy,bb[:,j],f.Orientation()==TopAbs_REVERSED,(surf.LastUParameter()-surf.FirstUParameter())/math.pi*180
if __name__=='__main__':
 for k in order:
  s=read(files[k]);print('PART',k,files[k].name,fmt(box(s).flatten()),'weight',props(s)[0]*.0027)
  for j,d,xy,z,inv,u in cylinders(s):
   print('xyz'[j],round(d,5),fmt(xy),fmt(z),'in' if inv else 'out',round(u,2))
