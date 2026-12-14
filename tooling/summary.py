from inspectparts import *
import csv
def vp(s):
 g=GProp_GProps();BRepGProp.VolumeProperties_s(s,g,1.e-9,True,False);return g.Mass()
for k in order+[86,87,89,90,84]:
 s=get('s%d'%k);t=read(files[k]); print(k,vp(s),vp(t),flush=True)
