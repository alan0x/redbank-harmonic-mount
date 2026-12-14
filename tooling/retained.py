import json
ops=json.load(open('data.json'))['ops']
for o in ops[4:49]:
 n=o['id']
 if n in (47,49) or n in range(20,37) or n in range(41,46):continue
 d=[0,0,0];d[abs(o['d'])-1]=1 if o['d']>0 else -1
 for j in (79,81):
  if n==5:
   for k in o['f']:print(n,j,k,0,0,0,*d,o['l'])
   continue
  for i in o['m']:print(n,i,j,0,0,0,*d,o['l'])
  if o['t']:
   for k in range(7):print(n+1000,1000+300*k+o['m'][0],j,0,0,0,*d,320)

for k in range(7):print(1047,1000+300*k+79,81,0,0,0,0,1,0,320)
