"""After base.py, compare screw #181's two poses. This does not modify the baseline."""
from world import w, faces, props, box, BRepAdaptor_Surface, GeomAbs_Plane, BRepAlgoAPI_Common, TopLoc_Location
from OCP.gp import gp_Trsf, gp_Vec

def seat(shape, z, min_area):
    planes = [box(f)[:, 2] for f in faces(shape)
              if BRepAdaptor_Surface(f,True).GetType() == GeomAbs_Plane
              and props(f,True)[0] > min_area]
    hits = [lo for lo,hi in planes if abs(hi-lo)<1e-5 and abs(lo-z)<0.001]
    assert hits and max(hits)-min(hits)<1e-5
    return hits[0]

def overlap(a,b):
    op = BRepAlgoAPI_Common(a,b)
    assert op.IsDone()
    return abs(props(op.Shape())[0])

plate, screw, flange = map(w, (152,181,145))
dz = seat(plate,-20.500,35) - seat(screw,-20.569,25)
pose = gp_Trsf()
pose.SetTranslation(gp_Vec(0,0,dz))
aligned = screw.Moved(TopLoc_Location(pose))
before, after = overlap(screw,plate), overlap(aligned,plate)
print('dZ (mm)',dz,'plate before/after (mm³)',before,after,
      'flange after (mm³)',overlap(aligned,flange),
      'head protrusion (mm)',box(aligned)[1,2]-box(plate)[1,2])
assert 0.069 < dz < 0.070 and 1.64 < before < 1.66 and after < 1e-5
