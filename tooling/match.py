from inspectparts import *
def signature(s):
 vv=[]
 for f in faces(s):
  A,C=props(f,True)
  vv.append([A,*C,*box(f).flatten(),len(list(faces(f,TopAbs_EDGE)))])
 return np.array(vv)
def check(x,y):
 X=signature(x);Y=signature(y)
 def find(X,Y):
  out=[]
  for row in X:
   delta=np.abs(Y-row);j=np.argmin(delta.max(1));out.append((j,delta[j]))
  return len(set(j for j,_ in out)),np.max([d for _,d in out],0)
 n,d=find(X,Y);m,e=find(Y,X)
 return len(X),len(Y),n,m,d[0],max(d[1:-1]),d[-1]
for k in order+[86,87,89,90,84]:
 s=get('s%d'%k);t=read(files[k]);print(k,check(s,t),flush=True)
