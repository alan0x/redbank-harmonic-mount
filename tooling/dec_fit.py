"""Generate one unmodified, millimetre-scale DEC fit set. Run with the CAD dependencies."""
from pathlib import Path
import struct
import numpy as np
from collections import Counter
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from inspectparts import files, read, faces, TopLoc_Location, BRep_Tool, TopAbs_REVERSED, props, box, BRepCheck_Analyzer, TopAbs_SOLID

out = Path(__file__).resolve().parents[1] / 'cad' / 'dec-fit'
out.mkdir(exist_ok=True)
for name, key in [('03-plate',71), ('04-bearing',61), ('06-base',74), ('07-flange',40)]:
    solid = read(files[key])
    assert len(list(faces(solid,TopAbs_SOLID))) == 1 and BRepCheck_Analyzer(solid).IsValid()
    BRepMesh_IncrementalMesh(solid, 0.012, False, 0.14, False)
    triangles = []
    for face in faces(solid):
        loc = TopLoc_Location()
        mesh = BRep_Tool.Triangulation_s(face,loc)
        tr = loc.Transformation()
        pts = [mesh.Node(i).Transformed(tr).Coord() for i in range(1,mesh.NbNodes()+1)]
        for i in range(1,mesh.NbTriangles()+1):
            a,b,c = mesh.Triangle(i).Get()
            if face.Orientation()==TopAbs_REVERSED:
                b,c = c,b
            triangles.append([pts[n-1] for n in (a,b,c)])
    xyz = np.array(triangles)
    if key == 40:  # +Y mating face toward the bed
        xyz = xyz[:,:,[0,2,1]] * [1,1,-1]
    xyz -= xyz.min(axis=(0,1))
    xyz = xyz.round(5).astype('<f4')
    vertices, idx = np.unique(xyz.reshape(-1,3),axis=0,return_inverse=True)
    edges = Counter((a,b) for t in idx.reshape(-1,3) for a,b in zip(t,np.roll(t,-1)))
    assert all(a != b and count==edges[b,a]==1 for (a,b),count in edges.items()), name
    a,b,c = xyz.astype(float).transpose(1,0,2)
    normal = np.cross(b-a,c-a)
    volume = (a*normal).sum()/6
    assert abs(volume/props(solid)[0]-1)<0.0015, name
    normal /= np.linalg.norm(normal,axis=1)[:,None]
    path = out / (name+'-fit-only.stl')
    with path.open('wb') as fp:
        fp.write(('E_stars v0.12 DEC / fit only / mm / '+name).encode().ljust(80))
        fp.write(struct.pack('<I',len(normal)))
        for n,t in zip(normal,xyz):
            fp.write(struct.pack('<12fH',*n,*t.flatten(),0))
    print(name,len(xyz),'triangles',vertices.max(0),'mm',round(volume,3),'mm3')
