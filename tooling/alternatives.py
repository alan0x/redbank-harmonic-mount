def before(num):return ops[num-1]['f'].copy()
plate=[62]
for j in [79,81]:op(10,[j],plate,2,'先穿 RA 电机螺钉',True);plate.append(j)
op(10,plate,before(5),-2,'带两颗预穿钉装传动板',True)
for j in (79,81):
 op(10,[j],before(47 if j==79 else 49),2,'预穿后只测拧紧工具',True)
op(21,[213],before(105),-2,'先放 GPS 支架',True)
op(21,[212],before(105)+[213],-2,'再放 GPS 天线',True)
op(23,[211],[210],2,'在外部从相反方向拼提手',True)
op(23,[210,211],before(118),-2,'整组提手后装',True)
op(22,[209,206,212,213],before(104),-2,'外罩带板与 GPS · Y−',True)
op(22,[209,206,212,213],before(104),3,'外罩带板与 GPS · Z+',True)
for i,d in [(79,2),(81,2),(80,2),(83,2),(84,2),(85,2),(168,-3),(169,-3),(170,-3)]:
 ref=before(56)+[201] if i<100 else before(95)
 op(10 if i<100 else 17,[i],[a for a in ref if a!=i],d,'延后到外壳板装上',True)
for i in [91,93,163,165]:
 ref=before(104)
 op(6 if i<100 else 16,[i],[a for a in ref if a!=i],dirs[i],'延后到两轴合装后',True)
for i,j,d in [(61,71,-2),(151,159,3)]:
 ref=before(12 if i==61 else 67)
 op(5 if i==61 else 15,[i,j],ref,d,'皮带先挂在大轮上再一起移入',True)
op(7,[86],[72],2,'反向压入大轴承',True)
op(6,[90],[76],2,'反向放入传动轴承',True)
op(16,[167],[161],-3,'反向放入传动轴承',True)
op(4,[95],[62],2,'反向放入小轴承',True)
for d in [1,-1,3,-3]:op(23,[211],[210],d,'提手分件 · 另试方向',True)
for idx,m in enumerate([206,212,213]):
 for d in [2,-3,3,-2,1,-1]:
  op(21,[m],[209]+[206,212,213][:idx],d,'外罩内预装',True)
for d in [2,-3,3,-2,1,-1]:
 op(21,[212,213],[209,206],d,'支架与 GPS 同入外罩',True)
for d in [2,-3,3,-2,1,-1]:
 op(21,[213],[209,206],d,'先放支架入罩',True)
for d in [2,-3,3,-2,1,-1]:
 op(21,[212],[209,206,213],d,'后放天线入罩',True)
for i in [79,81]:
 idx=46 if i==79 else 48
 ref=ops[idx]['f']
 op(10,[i],[j for j in ref if j not in set(range(49))|{49}],2,'电机与板先装（离体）',True)
op(10,[62,51,54,63,65,67,79,80,81],before(5),-2,'电机与板合入法兰',True)
op(10,[51,54,63,65,67],before(46)+[79,81],-2,'带两颗预穿钉时装电机',True)
for j in [177,178,179,202,203]:
 op(3,[j],next(o['f'] for o in ops if o['m']==[j])+[51,54,63,65,67,79,80,81],-2,'先装电机再打传动板螺钉',True)
for i in [179,181]:op(3 if i==179 else 14,[i],[60] if i==179 else [152],-2 if i==179 else 3,'单独检查局部间隙',True)
