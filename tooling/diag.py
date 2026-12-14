import subprocess,struct,sys,json,math,numpy as np
from pathlib import Path
A=json.loads(Path('ops.json').read_text());fixed=A[103]['f']; full=A[106]['f']
print(len(fixed),len(full))
parts=[209,206,212,213]
pool=set(fixed+parts)
B=bytearray();views=[]
with open('fine.bin','rb') as f:
 while b:=f.read(12):
  i,n,k=struct.unpack('<III',b)
  a=f.read(12*n);t=f.read(k*3*(2 if n<65536 else 4))
  if i in pool:
   offset=len(B)+12;B+=b+a+t;views.append((offset,n,np.frombuffer(a,'<f4').reshape(-1,3)))
pairs=''.join(f'{m} {j} -2\n' for m in parts for j in (full if m==209 else fixed))
Path('d').mkdir(exist_ok=True)
def attempt(theta,pitch):
 # orthogonal rotation such that -Y' corresponds to -Y cos(theta) + Z sin(theta)
 c,s=np.cos(np.deg2rad(theta)),np.sin(np.deg2rad(theta))
 for off,n,v in views:
  t=np.frombuffer(B,'<f4',n*3,off).reshape(-1,3)
  t[:,1]=c*v[:,1]-s*v[:,2];t[:,2]=s*v[:,1]+c*v[:,2]
 Path('d/fine.bin').write_bytes(B)
 run=subprocess.run(['../scan',str(pitch)],cwd='d',input=pairs,text=True,capture_output=True,check=True)
 Path(f'd/angle{theta}').write_text(run.stdout)
 hits=[(int(x[0]),int(x[1]),float(x[6]),float(x[5])) for x in map(str.split,run.stdout.splitlines()) if float(x[6])>.02]
 hits.sort(key=lambda x:-x[2])
 print(theta, 'shell',[(j,round(v,2)) for i,j,v,at in hits if i==209][:4],'pre',[(i,j,round(v,2)) for i,j,v,at in hits if j in fixed][:4],flush=True)
for theta in map(float,sys.argv[2:]):attempt(theta,float(sys.argv[1]))
