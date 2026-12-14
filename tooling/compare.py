import json,collections
ops=json.load(open('data.json'))['ops']
unexpected=[];seen=set();cl=collections.Counter()
for s in open('allcontacts'):
 i,a,b,x=s.split();i,a,b,x=int(i),int(a),int(b),float(x);tag=i//1000;n=i%1000
 o=ops[n-1]
 hits=o['hits'] if tag==0 else sum(o['tools'][3*(tag-1):3*tag],[])
 if not any(a==h[0] and b==h[1] for h in hits) and x>.001:
  unexpected.append((i,a,b,round(x,4)))
 seen.add((i,a,b));cl[tag]+=1
print('new',len(unexpected),unexpected[:65])
print('hits no surf',[(o['id'],a,b) for o in ops for a,b,*_ in o['hits'] if (o['id'],a,b) not in seen][:20],cl)
