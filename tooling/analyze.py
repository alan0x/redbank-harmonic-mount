from pathlib import Path
import json,sys
ops=json.loads(Path('ops.json').read_text())
allp=json.loads(Path('end.json').read_text())
def load(file):
 out={}
 for line in open(file):
  a,b,d,*rest=line.split()
  out[(int(a),int(b),int(d))]=tuple(map(float,rest[:13]))
 return out
out=load(sys.argv[1] if len(sys.argv)>1 else 'out')
def fails(op,k=-1,end=False,threshold=.02):
 arr,f,d=op['m'],op['f'],op['d']
 if end:f=[j for j in allp if j!=arr[0]]
 if k>=0:arr=[1000+300*k+arr[0]]
 return sorted([(a,b,out[a,b,d]) for a in arr for b in f if (a,b,d) in out and out[a,b,d][3]>threshold],key=lambda x:-x[2][3])
def summary(h):
 return ' '.join('%s/%s:%.2f@%.2f=%.2f'%(i,j,v[3],v[2],v[4]) for i,j,v in h[:10])
if __name__=='__main__':
 for n,o in enumerate(ops):
  res=fails(o)
  tool='';later=''
  if o['t']:
   for k in range(5):
    for e in (False,True):
     items=fails(o,k,e)
     col=str(k)+':'+','.join(str(j) for a,j,v in items)+' ' if items else ''
     if e:later+=col
     else:tool+=col
  if res or tool or later or o['alt']:print(n+1,o['s'],o['title'] or o['m'][0],o['d'],summary(res),'T '+tool if tool else '','F '+later if later!=tool else '')
