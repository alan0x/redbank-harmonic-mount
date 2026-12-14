import numpy as np,json,struct,math,os,sys,gzip,shutil
from pathlib import Path
from collections import defaultdict
names={}; bounds={};dirs={};tools={};ops=[];jobs=set()
def screws(d,*ids):
 for i in ids:dirs[i]=d
screws(-2,77,78,82,91,93,177,178,179,202,203)
screws(2,79,80,81,83,84,85,87,88,89,*range(182,186),*range(196,202),221,222,224,226,227,228)
screws(-3,168,169,170,*range(186,196),223,225,229,230)
screws(3,163,165,180,181,216,217,218)
screws(1,219);screws(-1,220)
def dim(d):return abs(d)-1
def sign(d):return 1 if d>0 else -1
def tool(id,v,d,rad,h,z,file):
 # closed 128-gon revolved envelope
 a=dim(d);n=128;t=np.arange(n)*math.pi*2/n
 r=sign(d);x=v[(a+1)%3]+rad*np.cos(t);y=v[(a+2)%3]+rad*np.sin(t)
 corners=np.array([[v[a]+r*l,xx,yy] for l in (z,z+h) for xx,yy in zip(x,y)])
 corners=np.roll(corners,a,axis=1)
 tri=[]
 for j in range(n):
  k=(j+1)%n;tri.extend([[j,k,n+j],[n+j,k,n+k]])
  if 0<j<n-1:tri.extend([[0,j,k],[n,n+j,n+k]])
 bounds[id]=np.array([corners.min(0),corners.max(0)])
 file.write(struct.pack('<III',id,len(corners),len(tri))+corners.astype('<f4').tobytes()+np.array(tri,dtype='<u2').tobytes())
def prepare():
 with gzip.open('fine.gz','rb') as src,open('fine.bin','wb') as dst:shutil.copyfileobj(src,dst)
 with open('fine.bin','rb') as f:
  while b:=f.read(12):
   i,n,k=struct.unpack('<III',b);p=np.frombuffer(f.read(12*n),'<f4').reshape(-1,3);bounds[i]=np.array([p.min(0),p.max(0)],float);f.seek(k*3*(2 if n<65536 else 4),1)
 with open('fine.bin','ab') as f:
  for i,d in dirs.items():
   a=dim(d);bb=bounds[i];v=bb.mean(0);v[a]=bb[int(d>0),a];r=1.5 if i<90 or i in (168,169,170) else 2
   tools[i]=[list(v),r]
   for k,(rad,z,h) in enumerate([(r,0,20),(3.175,20,50),(12,70,90),(r,0,90),(12,90,80),(3.175,0,25),(12,25,85)]):
    tool(1000+k*300+i,v,d,rad,h,z,f)
def job(mov,sta,d):
 a=dim(d);r=sign(d);b,c=(a+1)%3,(a+2)%3;need=0
 for i in mov:
  for j in sta:
   assert i!=j
   p,q=bounds[i],bounds[j]
   diff=r*(q[int(r>0),a]-p[int(r<0),a]);need=max(need,diff)
   if diff>0 and min(p[1,b],q[1,b])>max(p[0,b],q[0,b]) and min(p[1,c],q[1,c])>max(p[0,c],q[0,c]):jobs.add((i,j,d))
 return math.ceil(need+6)
def op(step,arr,ref,d,name='',alt=False):
 arr=list(arr)
 start=job(arr,ref,d)
 screw=len(arr)==1 and arr[0] in dirs
 if screw:
  i=arr[0];assert d==dirs[i]
  for k in range(7):job([1000+k*300+i],ref,d)
 ops.append(dict(s=step,m=arr,f=list(ref),d=d,l=max(15,start),title=name,t=tools[arr[0]] if screw else None,alt=alt))
 if not alt:ref.extend(arr)
def push(step,ref,d,*ids):
 for i in ids:op(step,[i],ref,d if d else dirs[i])
def seq():
 ra=[];dec=[];br=[];ma=[];md=[]
 op(1,range(49),ra,2,'RA 减速器总成')
 push(2,ra,-2,53,49,50)
 push(3,ra,-2,62,177,178,179,202,203)
 push(4,ra,-2,95)
 push(5,ra,-2,71,61)
 push(6,ra,-2,74,75,76,90,91,93)
 push(7,br,-2,72,86);push(7,br,2,69,70,73);push(7,br,-2,77,78,82)
 push(8,br,-2,59,56,55,57,58);push(8,br,2,87,88,89,60)
 op(9,br,ra,-2,'制动模块合入 RA');push(9,ra,2,83,84,85)
 push(10,ma,2,51,54,63,65,67);op(10,ma,ra,-2,'RA 电机组件合入');push(10,ra,2,79,80,81)
 push(11,ra,2,171,*range(196,202))
 op(12,range(96,145),dec,-3,'DEC 减速器总成')
 push(13,dec,3,150,145,146)
 push(14,dec,3,152,180,181,216,217,218)
 push(15,dec,3,159,151)
 push(16,dec,3,160,162,161,167,163,165)
 push(17,md,-3,147,149,153,155,157);op(17,md,dec,3,'DEC 电机组件合入');push(17,dec,-3,168,169,170)
 push(18,dec,-3,172,*range(190,196))
 push(19,dec,3,173,174,175,176);push(19,dec,-3,186,187,188,189)
 allp=ra.copy()
 op(20,dec,allp,-2,'DEC 模块合入 RA');push(20,allp,2,*range(182,186))
 push(21,allp,-2,206,212,213)
 push(22,allp,3,209);push(22,allp,0,224,226,227,228,223,225,229,230,219,220)
 push(23,allp,-2,210,211);push(23,allp,-1,214);push(23,allp,1,215)
 push(24,allp,2,207,221,222)
 push(25,allp,-3,208)
 assert sorted(allp)==sorted(j for j in bounds if j<1000)
 # Retest driver access after all components have been added.
 for i,d in dirs.items():
  for k in range(7):job([1000+k*300+i],[j for j in allp if j!=i],d)
 for n,parts,prior in [(20,dec,ra),(22,[209],next(o['f'] for o in ops if 209 in o['m']))]:
  for d in [1,-1,2,-2,3,-3]:
   if d==(-2 if n==20 else 3):continue
   op(n,parts,prior,d,'换向 · '+('DEC 合入' if n==20 else '外罩'),True)
 return allp
def run():
 prepare();allp=seq()
 if Path('alternatives.py').exists():exec(Path('alternatives.py').read_text(),globals(),globals())
 Path('ops.json').write_text(json.dumps(ops,ensure_ascii=False));Path('end.json').write_text(json.dumps(allp));Path('jobs').write_text(''.join('%d %d %d\n'%j for j in sorted(jobs)))
 print(len(ops),len(jobs),len(dirs))
if __name__=='__main__':run()
