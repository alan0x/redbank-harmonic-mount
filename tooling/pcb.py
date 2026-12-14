import numpy as np,struct,subprocess
from pathlib import Path
def check(pitch,side=False):
 # Coordinates of each segment's end, with d measured outwards to its beginning
 rows=[((-5,5,0),2,125),((0,5,0),-1,5),((0,0,0),2,5)]
 dst=bytearray()
 with open('fine.bin','rb') as f:
  while b:=f.read(12):
   i,n,k=struct.unpack('<III',b);a=f.read(12*n);t=f.read(k*3*(2 if n<65536 else 4))
   if i==209:dst+=b+a+t
   if i==206:
    for j,(offset,d,length) in enumerate(rows):
     v=np.frombuffer(a,'<f4').reshape(-1,3)+np.array(offset,np.float32)
     dst+=struct.pack('<I',j)+b[4:]+v.tobytes()+t
 Path('d').mkdir(exist_ok=True);Path('d/fine.bin').write_bytes(dst)
 proc=subprocess.run(['../scan',str(pitch)]+(['offset'] if side else []),cwd='d',input=''.join(f'{j} 209 {d}\n' for j,(_,d,_) in enumerate(rows)),text=True,capture_output=True,check=True)
 print(pitch,proc.stderr,flush=True)
 for line in proc.stdout.splitlines():
  x=line.split();j=int(x[0]);print(j,'start',x[3],'end',x[4],'peak',x[6],flush=True)
  assert float(x[4])>rows[j][2], 'Path crosses the cover'
for pitch,k in [(.075,False),(.048,True)]:check(pitch,k)
Path('pcb.ok').write_text('verified')

