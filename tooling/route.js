let route=47,profile=0,pair=0,wideRoute=false,contextRoute=false;
const opNow=()=>PD.ops[route-1], contacts=()=>profile?opNow().tools[profile-1]:opNow().hits;
const toolGroup=new T.Group();scene.add(toolGroup);
const routesName=['零件移入','当步 A','当步 B','当步 C','完工 A','完工 B','完工 C'];
const namesFor=i=>labels[i]+' #'+i;
function outward(o){
 const a=(o.angle||0)*Math.PI/180;
 if(a)return V(0,-Math.cos(a),Math.sin(a));
 return V().setComponent(Math.abs(o.d)-1,Math.sign(o.d))
}
function travel(){
 const o=opNow();
 if(!o.f.length)return 0;
 if(!profile)return o.l;
 const ax=Math.abs(o.d)-1,s=Math.sign(o.d);
 return Math.ceil(Math.max(9,...(profile>3?PD.all:o.f).map(i=>s*(meshes[i].userData.b[s>0?'max':'min'].getComponent(ax)-o.t[0][ax])))+6)
}
function driver(){
 const o=opNow();
 while(toolGroup.children.length){let c=toolGroup.children[0];toolGroup.remove(c);c.geometry.dispose();c.material.dispose()}
 if(!profile)return;
 let r=o.t[1],axis=outward(o),off=0;
 for(let [rad,len] of [[[r,20],[3.175,50],[12,90]],[[r,90],[12,80]],[[3.175,25],[12,85]]][(profile-1)%3]){
  let b=new T.Mesh(new T.CylinderGeometry(rad,rad,len,64),new T.MeshStandardMaterial({color:rad>8?0x186c79:0xffa626,roughness:.38,metalness:.28,side:T.DoubleSide}));
  b.quaternion.setFromUnitVectors(V(0,1,0),axis);b.position.set(...o.t[0]).addScaledVector(axis,off+len/2);off+=len;toolGroup.add(b)
 }
}
function routeShift(o,d){
 if(!o.bend)return outward(o).multiplyScalar(d);
 if(d>=10)return V(-5,d-5,0);
 return d>=5?V(5-d,5,0):V(0,d,0)
}
function routeArrange(){
 const o=opNow(),h=contacts()[pair],shift=routeShift(o,travel()*(1-phase)),refs=new Set(profile>3?PD.all:o.f),others=new Set(contacts().map(x=>x[1]));
 toolGroup.visible=!!profile&&!solo;toolGroup.position.copy(shift);for(let b of toolGroup.children)b.material.clippingPlanes=clip?cut:none;
 meshes.forEach(m=>{
  const i=m.userData.id,active=o.m.includes(i),chosen=selected===i,hit=h&&i===h[1],main=active&&(!h||i===h[0]||profile);
  m.visible=solo?chosen:(!hide||!cover.includes(i))&&(active||hit||refs.has(i)&&(!h||contextRoute));
  if(!m.visible)return;
  m.position.copy(active&&!profile?shift:V());m.rotation.z=0;
  const shellPass=i===209&&active&&!ghost&&!solo;const pcbPass=o.bend&&i===209&&!ghost&&!solo;const dim=!chosen&&(shellPass||pcbPass||!main&&!hit&&(ghost||h||profile)||hit&&!ghost||active&&!main&&!ghost);
  const mat=m.material;mat.transparent=!!dim;mat.opacity=(shellPass||pcbPass) ? .25 : dim ? (hit ? .52 : .15) : 1;mat.depthWrite=!dim;mat.clippingPlanes=clip?cut:none;
  mat.color.set(chosen?0x50b2ff:main?0xffad21:hit?0xd33934:others.has(i)&&contextRoute?0xb8776a:active?0xd5a257:color(i));
  m.renderOrder=dim?(hit?3:2):1;m.castShadow=!dim&&!clip
 });
 render()
}
function routeBox(){
 const o=opNow(),h=contacts()[pair],axis=outward(o),b=new T.Box3();
 if(solo)return meshes[selected].userData.b.clone().translate(meshes[selected].position);
 if(wideRoute||!h&&!profile){
  for(let i of (profile>3?PD.all:o.f))b.union(meshes[i].userData.b);
  for(let i of o.m){let c=meshes[i].userData.b;b.union(c);if(!profile&&wideRoute)b.union(c.clone().translate(routeShift(o,travel())))}
  if(profile)b.expandByPoint(V(...o.t[0]).addScaledVector(axis,travel()+175))
 }else{
  const c=meshes[profile?o.m[0]:h[0]].userData.b;
  b.copy(c);if(!profile)b.union(c.clone().translate(axis.clone().multiplyScalar(h[4])));
  else b.expandByPoint(V(...o.t[0]).addScaledVector(axis,(h?h[4]:0)+33));
  b.expandByScalar(Math.max(5,b.getSize(V()).length()*.12))
 }
 return b
}
function gotoRoute(id,k=0,index=0){
 stop();mode=4;route=Math.min(PD.ops.length,Math.max(1,id));profile=opNow().t?k:0;pair=index;
 let h=contacts()[pair];contextRoute=false;
 wideRoute=!h&&!profile;phase=h?Math.max(0,1-h[4]/travel()):1;driver();page()
}
const routeBtn=n=>btn('工序 '+n,'r'+n);
const cases=[
 [[17,163],[17,163],'工序 17 从 Y− 侧放入，轴承与座在最后 5 mm 有表面接触。反方向工序 163 会撞台肩。核实孔径及公差。'],
 [[130],[99,130],'沿 Z− 侧装入时，方螺母与侧板在余 17 mm 已贴面。优先试工序 99 的 Y− 侧。'],
 [[220,176,182],[220,176,182,218],'先将主板沿 X− 错开 5 mm，从 Y+ 侧推进 125 mm，再沿 X+ 回正 5 mm，沿 Y− 推完 5 mm。天线和支架随后从 Y+ 入罩。天线末段 6 mm 贴面，支架终点与罩重合约 0.062 mm³。'],
 [[47,49,136,137,138,139,140,209,210,211],[47,49,136,137,138,209,210],'先在裸板上预穿 #79、#81，再带板就位。#81 浮起 0.5 mm 时距法兰仅约 0.11 mm。仍须处理法兰肩部，实测留钉和起牙。整台电机先装会挡住 #177、#178。'],
 [[5,6,7,8,37,215],[5,37,215,136],'制动小轮 #60 与 #179 到位仍重合。先核对螺钉头高、沉孔及带轮轴向位置。换序无法消除此处重合。'],
 [[63,216],[63,216],'原图 #181 头部陷入台阶约 0.069 mm。模拟贴座后重合消失，实测头部突出量及带轮余隙。'],
 [[105,106,141,142],[106,141,142,176,182],'在机芯上可先放支架，再放天线。若先装进外罩，障碍物和装入方向会变化。'],
 [[107,145,146,217,218,219,170,171,172,173,174,175,221,222,223],[107,134,145,220,176,182,218,222],'单独套罩沿六个轴向均受阻。工序 218 带电子件，222 只装空罩。主板入罩看 220，GPS 支架终点仍有微量重合。斜的是轨迹，外罩姿态不变。FYSETC E4 与线束未加入。'],
 [[118,119,143,144,166,167,168,169],[119,143,144,169],'手把与提手分件沿六向均受阻。整组移入只说明外部空间，内部连接与装法仍待确认。'],
 [[123,124],[123,124],'原图内圈轴向重叠约 5.4 mm。候选装法对 Ø23 外圈，两钉各外移 3 mm。仍需核 9.1 mm 旋入量。'],
 [[125],[],'快装座可贴合，六个紧固件缺模。用 Ø4 检查棒沿输出孔轴线测试，原姿态六孔均干涉。绕 +Z 转 2.5° 后均可通过座板，仍须核对旋入深度。'],
 [[96,101,103],[96,101,103],'检查四方螺母及螺钉偏心。先校正装配定位，再决定是否需要改孔。'],
 [[99],[99,126,127,128,129,130],'按 Y− 侧合入未检出重合，注意先完成三角座紧固，合拢后部分螺钉不可达。']
];
function routeSide(){
 let o=opNow(),hits=contacts(),h=hits[pair],tip=cases.find(a=>a[0].includes(route)),state=profile?(h?'工具受阻':'工具未见阻挡'):o.state;
 const danger=['途中受阻','到位冲突','工具受阻'].includes(state);
 const jump=(a)=>a.map(routeBtn).join('');
 const tag=(x)=>x.id+'　'+x.title+(x.alt&&x.m.length===1&&!x.title.includes('#')?' #'+x.m[0]:'')+'　'+(x.f.length?x.side+' · ':'')+x.state;
 $p.innerHTML='<div class="eyebrow">'+(o.alt?'对照方案':'基准顺序')+'　/　第 '+o.s+' 步　·　工序 '+route+'</div><h1>'+o.title+'</h1>'+
 '<select class="wide" id="opsel" aria-label="逐项检查">'+PD.ops.map(x=>'<option value="'+x.id+'" '+(x.id===route?'selected':'')+'>'+tag(x)+'</option>').join('')+'</select>'+
 '<div class="row jumps">'+btn('从头看','r1')+btn('两轴合装','r99')+btn('外罩','r107')+btn('斜移','r218')+btn('主板','r220')+btn('提手','r119')+'</div>'+
 (o.t?'<div class="row jumps">'+routesName.map((s,i)=>btn(s+(i&&o.tools[i-1].length?' ×':''),'w'+i,profile===i?'on':'')).join('')+'</div>':'')+
 '<div class="'+(danger?'warn':'neutral')+'"><b>'+state+'</b>　'+(o.f.length?o.side+(o.angle||o.bend?' · ':' 侧进入 · ')+travel()+' mm':'独立工位')+
 '<br><span id="status"></span>'+(h?'<br>所选重合峰值约 '+h[5].toFixed(3)+' mm³ · 终点 '+h[6].toFixed(3)+' mm³':'')+'</div>'+
 (!profile&&o.touch?'<div class="neutral">连续检查还发现表面接触，需核公差。'+o.touch.map(([a,b,x])=>' #'+a+' 与 #'+b+' 约从余 '+x.toFixed(2)+' mm 开始').join('，')+'</div>':'')+
 (h?'<select class="wide" id="pairs" aria-label="选择重合对象">'+hits.map((x,j)=>'<option value="'+j+'" '+(pair===j?'selected':'')+'>'+(j+1)+'/'+hits.length+'　'+(profile?['前杆','加粗段','手柄','长杆','手柄','粗杆','手柄'][Math.floor((x[0]-1000)/300)]:'#'+x[0])+' → '+namesFor(x[1])+'</option>').join('')+'</select><small>所选件对首次至末次重合约 '+h[2].toFixed(2)+' → '+h[3].toFixed(2)+' mm，期间可能断开。</small>':'')+
 (o.t?'<div class="card"><b>工具通道</b>　'+(o.deadline?'用 A 须在工序 '+o.deadline+' 前拧完':'见上方各工具结果')+'<small>× 表示挡住工具。A 细杆，B 长细杆，C 短粗杆。均假定螺钉已就位。</small>'+
 (o.arc?'<div id="arc"></div><small>当步 L 形扳手估算最长连续可摆角约 '+o.arcLen+'°，红色为受限角度。</small>':'')+
 '<details><summary>查看工具尺寸</summary><small>单位 mm。A 前端 Ø'+(o.t[1]*2)+' × 20，转 Ø6.35 × 50，再接 Ø24 × 90 手柄。B 细杆长 90，手柄 Ø24 × 80。C 前端 Ø6.35 × 25，手柄 Ø24 × 85。L 形短臂 20、长臂 70。未计手指、啮合与扭矩。</small></details></div>':'')+
 (tip?'<p>'+tip[2]+'</p><div class="row jumps">'+jump(tip[1])+'</div>':'')+
 btn('第 '+o.s+' 步 · '+list[o.s-1].title+' ↗','s'+(o.s-1),'wide')+
 '<h2>基准顺序中的 13 项重点</h2><div class="list">'+PD.ops.slice(0,125).filter(x=>['途中受阻','到位冲突'].includes(x.state)).map(x=>btn('<i>'+x.id+'</i><span>'+x.title+'</span><strong>'+x.state+'</strong>','r'+x.id,x.id===route?'on':'')).join('')+'</div><small>125 项基准工序，98 个对照。未见阻挡仅针对给定方向和现有模型。螺纹、公差和柔性件另核。遇到阻挡仍可播放到原图位，供排错。</small>';
 $('opsel').onchange=e=>gotoRoute(+e.target.value);
 if(h)$('pairs').onchange=e=>gotoRoute(route,profile,+e.target.value);
 if(!o.f.length)for(const e of $d.querySelectorAll('button'))e.disabled=true;
 if($('arc'))$('arc').style.background='linear-gradient(to right,'+Array.from(o.arc,(s,j)=>(s==='1'?'#cc574b':'#238c80')+' '+j/3.6+'% '+(j+1)/3.6+'%').join(',')+')';
 $f.innerHTML=btn('← 上一项','prev')+btn(route===125?'对照方案 →':'下一项 →','next','main');$f.firstChild.disabled=route===1;$f.lastChild.disabled=route===PD.ops.length;$p.scrollTop=0
}
function routeControls(){
 const h=contacts()[pair];
 $d.innerHTML='<div class="controls">'+btn(playing?'Ⅱ 暂停':'▶ 播放','play','main')+btn('重放','replay')+(opNow().bend?btn('转弯 1','bend1')+btn('转弯 2','bend2'):'')+(h?btn('看峰值','peak')+btn('周边件','context',contextRoute?'on':''):'')+btn(wideRoute?'近看':'全程','scale')+'<span class="grow"></span><span class="legend"><span><i class="dot" style="background:#f1a42c"></i>'+(profile?'工具 / 螺钉':'移动件')+'</span>'+(h?'<span><i class="dot" style="background:#d33934"></i>所选障碍</span>':'')+'</span></div>'+
 '<div class="bar"><small>起点</small><input type="range" id="slide" aria-label="距原图位" min="0" max="10000"><small>到位</small><b id="num"></b></div>'+(clip?'<div class="bar"><small>剖切深度</small><input id="plane" type="range" aria-label="剖切深度" value="'+clipAt*100+'"></div>':'');
 $('slide').oninput=e=>{stop();phase=e.target.value/10000;progress()};
 if($('plane'))$('plane').oninput=e=>{clipAt=e.target.value/100;render()};
 if(h){let len=travel(),stops=h[7].map(([a,b])=>'#cb594b '+Math.max(0,100-100*(b+.125)/len)+'% '+Math.min(100,100-100*(a-.125)/len)+'%').reverse();
 if(stops.length)$('slide').style.background='linear-gradient(to right,transparent 0%, '+h[7].slice().reverse().map(([a,b],i)=>'transparent '+Math.max(0,100-100*(b+.125)/len)+'%,'+stops[i]+',transparent '+Math.min(100,100-100*(a-.125)/len)+'%').join(',')+', transparent 100%) bottom / 100% 4px no-repeat'}
 updateBar()
}
function routeStatus(){
 let d=(1-phase)*travel(),h=contacts()[pair];
 $('num').textContent='余 '+d.toFixed(2)+' mm';
 $('status').textContent=opNow().bend?'相对原图位 (mm)　'+routeShift(opNow(),d).toArray().map(v=>v.toFixed(1)).join(' / '):h?(Math.abs(d-h[4])<.00001?'所选件对在峰值位置':h[7].some(([a,b])=>d>=a-.125&&d<=b+.125)?'附近采样检出重合':'当前附近未标记重合'):(opNow().f.length?'本轨迹未检出超阈值重合':'作为子组件基准，无移入测试');
 if(!opNow().f.length){$('slide').disabled=true;for(let e of $d.querySelectorAll('button'))e.disabled=true}
 $('shell').disabled=true;$('ghost').textContent=(opNow().m.includes(209)||opNow().bend)?(ghost?'半透明罩':'实心罩'):h?(ghost?'半透明障碍':'实心障碍'):'透视'
}
