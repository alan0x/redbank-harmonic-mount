import json,math
jsonData=json.load(open('data.json'))
ops=json.load(open('data.json'))['ops']
print(220,206,209,-5,5,0,0,1,0,125)
print(220,206,209,0,5,0,-1,0,0,5)
print(220,206,209,0,0,0,0,1,0,5)
for o in ops:
 n=o['id'];d=[0,0,0];d[abs(o['d'])-1]=1 if o['d']>0 else -1
 if 'angle' in o:
  a=math.radians(o['angle']);d=[0,-math.cos(a),math.sin(a)]
 if n!=220:
  for i in o['m']:
   for j in o['f']:print(n,i,j,0,0,0,*d,o['l'])
 if n<=125 and o['t']:
  for k in range(7):
   for j in o['f']:print(n+1000,1000+k*300+o['m'][0],j,0,0,0,*d,320)

   for j in jsonData['all']:
    if j!=o['m'][0]:print(n+2000,1000+k*300+o['m'][0],j,0,0,0,*d,320)
