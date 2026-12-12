/* ================= 3D 世界 ================= */
const mats={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o)))};
const G={cyl:(a,b,h,s=18)=>new THREE.CylinderGeometry(a,b,h,s),sph:(r,w=22,h=16)=>new THREE.SphereGeometry(r,w,h),cone:(r,h,s=16)=>new THREE.ConeGeometry(r,h,s),box:(x,y,z)=>new THREE.BoxGeometry(x,y,z),tor:(r,t,arc)=>new THREE.TorusGeometry(r,t,8,28,arc)};
function P(g,geo,color,x=0,y=0,z=0,o={}){const m=new THREE.Mesh(geo,mat(color,o.m||{}));m.position.set(x,y,z);if(o.s)m.scale.set(...o.s);if(o.r)m.rotation.set(...o.r);g.add(m);return m}
const SK='#ffe0c2',IR='#4a3320';
function face(g,y,z,sp=.12,r=.045){P(g,G.sph(r,6,6),IR,-sp,y,z);P(g,G.sph(r,6,6),IR,sp,y,z)}
function bDorothy(){const g=new THREE.Group();
 P(g,G.cone(.62,1.3,14),'#6aa7ff',0,.85,0);P(g,G.cyl(.4,.4,.05,12),'#fff',0,1.1,0,{s:[1,1,1]});
 P(g,G.cyl(.08,.08,.3),SK,-.17,.15,0);P(g,G.cyl(.08,.08,.3),SK,.17,.15,0);P(g,G.sph(.14,8,6),'#dfe6ea',-.17,.04,.07,{s:[1,.6,1.3]});P(g,G.sph(.14,8,6),'#dfe6ea',.17,.04,.07,{s:[1,.6,1.3]});
 P(g,G.cyl(.07,.07,.7),SK,-.5,1.2,0,{r:[0,0,.5]});P(g,G.cyl(.07,.07,.7),SK,.5,1.2,.05,{r:[0,0,-.7]});P(g,G.box(.32,.24,.26),'#c48a45',.78,.95,.1);
 P(g,G.sph(.4,14,10),SK,0,1.88,0);P(g,G.sph(.43,14,8),'#7a4a2a',0,2.0,-.04,{s:[1,.75,1]});P(g,G.sph(.15,8,6),'#7a4a2a',-.46,1.68,0);P(g,G.sph(.15,8,6),'#7a4a2a',.46,1.68,0);P(g,G.sph(.07,6,6),'#e64a5a',-.4,1.82,.1);P(g,G.sph(.07,6,6),'#e64a5a',.4,1.82,.1);
 face(g,1.9,.36);g.scale.setScalar(1);return g}
function bToto(){const g=new THREE.Group();P(g,G.sph(.3,10,8),'#2d2833',0,.32,0,{s:[1.3,.8,.8]});P(g,G.sph(.2,10,8),'#2d2833',.38,.48,0);P(g,G.cone(.07,.2,4),'#2d2833',.36,.7,.1);P(g,G.cone(.07,.2,4),'#2d2833',.36,.7,-.1);P(g,G.cyl(.04,.04,.3),'#2d2833',-.38,.5,0,{r:[0,0,.8]});
 [[-.2,.1],[.2,.1],[-.2,-.1],[.2,-.1]].forEach(([x,z])=>P(g,G.cyl(.05,.05,.2),'#2d2833',x,.08,z));return g}
function bScarecrow(){const g=new THREE.Group();
 P(g,G.cyl(.07,.07,3.6),'#8a5a2b',0,1.8,-.25);P(g,G.cyl(.18,.18,1.2),'#8a5a2b',-.28,.6,0);P(g,G.cyl(.18,.18,1.2),'#8a5a2b',.28,.6,0);
 P(g,G.box(1.1,1.3,.6),'#5f7fd6',0,1.75,0);P(g,G.box(.35,.35,.05),'#f0c04a',-.25,1.9,.32);P(g,G.box(.3,.3,.05),'#e8809a',.25,1.5,.32);
 P(g,G.cyl(.12,.12,1.6),'#5f7fd6',-1.15,2.2,0,{r:[0,0,1.2]});P(g,G.cyl(.12,.12,1.6),'#5f7fd6',1.15,2.2,0,{r:[0,0,-1.2]});
 [-1.95,1.95].forEach(x=>{for(let i=-1;i<=1;i++)P(g,G.cyl(.02,.02,.5),'#e6b83a',x+(x<0?-.12:.12),2.65+i*.12,0,{r:[0,0,1.2+i*.3]})});
 P(g,G.sph(.52,14,10),'#ecd29c',0,2.85,0);face(g,2.9,.46,.17,.06);P(g,G.cone(.07,.18,4),'#c47a3c',0,2.78,.52,{r:[1.6,0,0]});P(g,G.box(.4,.04,.04),IR,0,2.6,.5);
 P(g,G.cyl(.66,.66,.08,14),'#b08a4a',0,3.3,0);P(g,G.cyl(.38,.46,.5,12),'#9a7a3e',0,3.55,0);for(let i=0;i<4;i++)P(g,G.cyl(.02,.02,.5),'#e6b83a',-.5+i*.33,3.2,.3,{r:[.4,0,0]});return g}
function bTin(){const g=new THREE.Group();const S1='#dfe7ea';
 P(g,G.cyl(.18,.18,1.2),'#c9d3d8',-.3,.6,0);P(g,G.cyl(.18,.18,1.2),'#c9d3d8',.3,.6,0);P(g,G.box(.4,.2,.6),'#aab6bc',-.3,.1,.08);P(g,G.box(.4,.2,.6),'#aab6bc',.3,.1,.08);
 P(g,G.cyl(.62,.58,1.5,16),S1,0,1.95,0);P(g,G.sph(.2,10,8),'#e64a5a',0,2.1,.56,{s:[1,1,.5]});P(g,G.sph(.06,6,6),'#8a979d',-.3,2.55,.52);P(g,G.sph(.06,6,6),'#8a979d',.3,2.55,.52);
 P(g,G.cyl(.14,.14,1.2),S1,-.8,2.2,0,{r:[0,0,.5]});P(g,G.cyl(.14,.14,1.2),S1,.8,2.2,.1,{r:[0,0,-.5]});P(g,G.cyl(.05,.05,1.9),'#8a5a2b',1.2,2.0,.3,{r:[0,0,-.15]});P(g,G.box(.65,.4,.06),'#cfd8dc',1.45,2.9,.3);
 P(g,G.cyl(.4,.4,.6,14),S1,0,3.2,0);face(g,3.25,.38,.14,.05);P(g,G.cone(.36,1.0,12),'#cfd8dc',0,4.0,0);P(g,G.cyl(.08,.08,.2),'#cfd8dc',0,4.55,0);return g}
function bLion(){const g=new THREE.Group();
 P(g,G.sph(.8,12,10),'#e8b45a',0,.95,-.3,{s:[1,.9,1.5]});[[-.4,.5],[.4,.5],[-.4,-.8],[.4,-.8]].forEach(([x,z])=>P(g,G.cyl(.18,.16,.8),'#e8b45a',x,.4,z));
 P(g,G.cyl(.07,.07,1.3),'#d99a3e',0,1.2,-1.55,{r:[.7,0,0]});P(g,G.sph(.2,8,6),'#b2661f',0,1.7,-1.95);
 P(g,G.sph(.95,14,10),'#c9772a',0,1.9,.55);P(g,G.sph(.62,14,10),'#f4cc82',0,1.85,1.05);P(g,G.sph(.2,8,6),'#e8b45a',-.5,2.55,.9);P(g,G.sph(.2,8,6),'#e8b45a',.5,2.55,.9);
 face(g,2.0,1.6,.25,.07);P(g,G.sph(.12,8,6),'#e0707a',0,1.78,1.65,{s:[1.3,.8,.8]});P(g,G.box(.5,.25,.1),'#17a584',0,1.15,1.1,{r:[.3,0,0]});
 P(g,G.sph(.3,12,10),'#fff',1.6,.3,1.2);return g}
function bChef(){const g=new THREE.Group();
 P(g,G.cyl(.18,.18,1.1),'#444a6a',-.25,.55,0);P(g,G.cyl(.18,.18,1.1),'#444a6a',.25,.55,0);P(g,G.cyl(.55,.62,1.4,14),'#fff',0,1.75,0);P(g,G.sph(.08,6,6),IR,-.15,2.0,.55);P(g,G.sph(.08,6,6),IR,-.15,1.6,.58);
 P(g,G.cyl(.14,.14,.9),'#fff',-.75,1.95,.2,{r:[.6,0,.6]});P(g,G.cyl(.14,.14,.9),'#fff',.75,1.95,.2,{r:[.6,0,-.6]});
 P(g,G.sph(.42,14,10),'#ffd9b8',0,2.8,0);face(g,2.82,.38,.14,.05);P(g,G.cyl(.4,.34,.5,14),'#fff',0,3.4,0);P(g,G.sph(.5,12,8),'#fff',0,3.8,0,{s:[1,.8,1]});return g}
function bCart(){const g=new THREE.Group();
 P(g,G.box(2.4,1.0,1.4),'#fff3d6',0,.9,0);for(let i=0;i<6;i++)P(g,G.box(.4,.12,1.9),i%2?'#fff':'#ff7a5a',-1+i*.4,1.8+Math.abs(i-2.5)*0,0,{r:[0,0,0]});
 P(g,G.box(2.6,.12,1.9),'#ff7a5a',0,1.85,0,{r:[.0,0,0]});P(g,G.cyl(.4,.4,.14,14),'#5a3a2a',-.9,.4,.78,{r:[Math.PI/2,0,0]});P(g,G.cyl(.4,.4,.14,14),'#5a3a2a',.9,.4,.78,{r:[Math.PI/2,0,0]});
 P(g,G.sph(.25,8,6),'#e8a24a',-.5,1.5,.2);P(g,G.sph(.22,8,6),'#c9772a',.2,1.5,-.1);return g}
function bMonkey(){const g=new THREE.Group();
 const wing=(s)=>{const w=P(g,G.cone(.9,2.2,3),'#6b4a8a',s*1.5,.2,-.2,{r:[0,0,-s*1.35]});w.scale.set(1,1,.2);return w};g.userData.w=[wing(-1),wing(1)];
 P(g,G.sph(.6,12,10),'#8a5a3a',0,0,0,{s:[1,1.2,1]});P(g,G.box(.9,.9,.7),'#2f6fd0',0,-.05,.05);P(g,G.sph(.5,12,10),'#8a5a3a',0,.95,.05);P(g,G.sph(.3,10,8),'#f1c9a0',0,.88,.38,{s:[1,.8,.7]});face(g,1.02,.42,.17,.06);
 P(g,G.sph(.18,8,6),'#f1c9a0',-.5,.98,.05);P(g,G.sph(.18,8,6),'#f1c9a0',.5,.98,.05);P(g,G.cyl(.3,.38,.25,10),'#2f6fd0',0,1.5,.05);P(g,G.box(.75,.6,.6),'#e8b64c',.9,-.5,.35);P(g,G.cyl(.04,.04,1),'#8a5a3a',-.3,-.9,-.3,{r:[0,0,.6]});return g}
function bGirl(){const g=new THREE.Group();
 P(g,G.cyl(.14,.14,.6),'#ffd9b8',-.2,.3,0);P(g,G.cyl(.14,.14,.6),'#ffd9b8',.2,.3,0);P(g,G.cone(.8,1.9,14),'#ff8fb0',0,1.4,0);P(g,G.cyl(.5,.56,.32,14),'#6b3fa0',0,1.55,0);P(g,G.box(.34,.5,.1),'#f6dc8e',0,1.35,.52);
 P(g,G.cyl(.1,.1,.9),'#ff8fb0',-.55,1.8,.1,{r:[0,0,.4]});P(g,G.cyl(.1,.1,.9),'#ff8fb0',.55,1.8,.1,{r:[0,0,-.4]});
 P(g,G.sph(.4,14,10),'#ffe3cc',0,2.55,0);P(g,G.sph(.43,14,8),'#2c2438',0,2.68,-.05,{s:[1,.8,1]});P(g,G.sph(.2,8,6),'#2c2438',0,3.15,0);P(g,G.sph(.06,6,6),'#f6dc8e',.22,3.1,.05);face(g,2.57,.36);return g}
function bTorii(){const g=new THREE.Group();const R='#e64a5a';
 P(g,G.cyl(.18,.2,3.4),R,-1.5,1.7,0);P(g,G.cyl(.18,.2,3.4),R,1.5,1.7,0);P(g,G.box(4.4,.3,.4),R,0,3.1,0);P(g,G.box(5.2,.28,.5),'#c43a4a',0,3.5,0);P(g,G.box(3.4,.22,.26),R,0,2.55,0);return g}
function bRainbow(){const g=new THREE.Group();['#ff6b6b','#ffc83d','#7fe08a','#4fd1c5','#7b8cff'].forEach((c,i)=>P(g,G.tor(4.2-i*.5,.24,Math.PI),c,0,0,0,{m:{transparent:true,opacity:.9}}));return g}
function bWizard(){const g=new THREE.Group();
 P(g,G.cone(.9,2.4,14),'#3a8f6a',0,1.2,0);P(g,G.cyl(.7,.7,.08,14),'#f6dc8e',0,.5,0);P(g,G.cyl(.12,.12,1.1),'#3a8f6a',-.9,1.9,.2,{r:[0,0,.7]});P(g,G.cyl(.12,.12,1.0),'#3a8f6a',.9,1.9,.2,{r:[0,0,-.7]});
 P(g,G.cyl(.05,.05,3.3),'#8a5a2b',1.3,1.6,.4);const orb=P(g,G.sph(.28,10,8),'#a8ffe0',1.3,3.35,.4,{m:{emissive:'#3fe0b0',emissiveIntensity:.9}});g.userData.orb=orb;
 P(g,G.sph(.42,14,10),'#ffe0c2',0,2.75,0);P(g,G.cone(.3,.7,8),'#f2f2f2',0,2.4,.28,{r:[3.3,0,0]});face(g,2.82,.38,.14,.05);P(g,G.cone(.5,1.3,12),'#17806a',0,3.55,0);P(g,G.cyl(.6,.6,.08,14),'#17806a',0,3.0,0);return g}
function bChest(){const g=new THREE.Group();
 P(g,G.box(2,1.1,1.2),'#9a5a2a',0,.55,0);const lid=P(g,G.cyl(.6,.6,2,12,1),'#b8692e',0,1.15,0,{r:[0,0,Math.PI/2],s:[1,1,1]});lid.scale.set(1,1,1);P(g,G.box(.3,.4,.1),'#f6dc8e',0,1.0,.62);P(g,G.box(2.05,.12,1.25),'#f6dc8e',0,.6,0);
 [[-.5,1.9,'#7ff0c8'],[.2,2.2,'#f6dc8e'],[.7,1.8,'#ff9ec4']].forEach(([x,y,c])=>P(g,G.sph(.2,8,6),c,x,y,0,{m:{emissive:c,emissiveIntensity:.6}}));return g}
function bBalloon(){const g=new THREE.Group();
 {const geo=new THREE.SphereGeometry(2.3,24,16).toNonIndexed(),p=geo.attributes.position,cs=[];const pal=[new THREE.Color('#ff5a4a'),new THREE.Color('#fff2d2'),new THREE.Color('#ffc83d'),new THREE.Color('#fff2d2')];
  for(let i=0;i<p.count;i+=3){const a=Math.atan2((p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3);const k=Math.floor(((a+Math.PI)/(Math.PI*2))*12)%4;const c=pal[k];for(let q=0;q<3;q++)cs.push(c.r,c.g,c.b)}
  geo.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.y=3.8;m.scale.set(1,1.2,1);g.add(m)}
 P(g,G.tor(1.0,.14,Math.PI*2),'#c9772a',0,1.2,0,{r:[Math.PI/2,0,0]});
 P(g,G.cyl(.03,.03,2),IR,-.6,.5,0,{r:[0,0,.25]});P(g,G.cyl(.03,.03,2),IR,.6,.5,0,{r:[0,0,-.25]});P(g,G.box(1.2,.8,1),'#c48a45',0,-.4,0);P(g,G.sph(.28,10,8),'#ffe0c2',0,.35,0);P(g,G.cone(.22,.35,8),'#ff5a4a',0,.7,0);return g}
function bCity(){const g=new THREE.Group();
 const W='#fff6e4',W2='#ffe9c6',RF=['#2fbf8f','#e8607a','#f2b93b'],GD='#f6c648',em=(c,k=.25)=>({m:{emissive:c,emissiveIntensity:k}});
 /* 小山丘與草坪底座 */
 P(g,G.cyl(15,17,1.6,20),'#a8d878',0,.8,0);P(g,G.cyl(12,13,.5,20),'#f2e3b8',0,1.7,0);
 /* 圓胖塔：[x,z,半徑,高,屋頂色] */
 const tw=[[0,-1,3.6,8.5,0],[-6.5,0,2.4,6.5,1],[6.5,0,2.4,6.5,1],[-10.5,2.5,1.7,4.2,2],[10.5,2.5,1.7,4.2,2],[-3.2,-4.5,1.6,10.5,2],[3.2,-4.5,1.6,10.5,2],[0,-5.5,1.9,13.5,0]];
 tw.forEach(([x,z,r,h,c])=>{const y0=1.9;P(g,G.cyl(r,r*1.08,h,16),W,x,y0+h/2,z);P(g,G.cyl(r*1.18,r*1.18,.35,16),GD,x,y0+h,z);
  P(g,G.cone(r*1.3,r*1.9,16),RF[c],x,y0+h+r*.95,z);P(g,G.sph(r*.16,8,6),GD,x,y0+h+r*1.95,z,em(GD,.6));
  P(g,G.cyl(.04,.04,1.3),IR,x,y0+h+r*1.95+.75,z);const fl=P(g,G.box(.9,.5,.04),c===1?'#ffd23a':'#ff5a6e',x+.45,y0+h+r*1.95+1.1,z);
  for(let k=0;k<3;k++){const a=k*2.1+x;P(g,G.box(.5,.75,.1),'#ffd978',x+Math.sin(a)*r*.98,y0+h*(.45+k*.18),z+Math.cos(a)*r*.98,{r:[0,a,0],m:{emissive:'#ffcf5a',emissiveIntensity:.7}})}});
 /* 城牆與垛口 */
 P(g,G.box(18,3.4,1.6),W2,0,1.9+1.7,1.6);for(let i=-8;i<=8;i++)P(g,G.box(.7,.7,.8),W2,i*1.05,1.9+3.75,1.6);
 /* 拱門大門 */
 P(g,G.box(4,4.4,2.2),W,0,1.9+2.2,2.6);P(g,G.cyl(1.4,1.4,2.3,14,1,false),'#7a4a2a',0,1.9+1.6,2.7,{r:[Math.PI/2,0,0]});P(g,G.box(2.8,1.6,2.3),'#7a4a2a',0,1.9+.8,2.7);
 P(g,G.box(1.0,2.2,.1),'#4a2a18',-.0,1.9+1.1,3.8);P(g,G.sph(.2,8,6),GD,.35,1.9+1.1,3.9);
 P(g,G.cone(2.9,2.2,4),RF[2],0,1.9+5.6,2.6,{r:[0,Math.PI/4,0]});
 /* 吊橋與彩旗 */
 P(g,G.box(2.6,.25,5),'#c9915a',0,1.7,6.4);for(let k=-1;k<=1;k+=2)P(g,G.cyl(.06,.06,4),IR,k*1.25,2.9,5.6,{r:[.5,0,0]});
 /* 愛心與星星裝飾 */
 [[-9,3.6,'#ff6f8f'],[9,3.6,'#ff6f8f']].forEach(([x,y,c])=>P(g,G.sph(.55,8,6),c,x,y,5.2));
 return g}
const PINES=['#4f8f74','#5b9c78','#559080','#4a8068'],ROUNDS=['#9fcf86','#b5d98f','#93c586','#a9d38a','#f1d28e','#b5d98f','#9fcf86','#a9d38a','#93c586','#f1d28e','#b5d98f','#a9d38a','#9fcf86','#93c586','#b5d98f','#f0c6d0'];
let SUN,R,SC,CAM,curve,TOKEN,STG={},clock=new THREE.Clock(),RAY=new THREE.Raycaster(),MOUSE=new THREE.Vector2(),yaw=0,pitch=0,lift=0,liftT=0,zoom=1,ovw=true,camPos=new THREE.Vector3(),camTgt=new THREE.Vector3(),want={off:new THREE.Vector3(),tgt:new THREE.Vector3()},tokT=0,tokGoal=0,GL=false,clouds=[],anim=[];
const H=(x,z)=>1.3*Math.sin(x*.06+1)*Math.cos(z*.05)+.7*Math.sin(x*.13+z*.09)+.3*Math.sin(z*.21);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const STN=[
 {id:'it',kind:'prog',p:'it',t:.10,nm:'稻草人',sub:'尋找一顆腦',b:bScarecrow},
 {id:'elec',kind:'prog',p:'elec',t:.225,nm:'鐵皮人',sub:'尋找一顆心',b:bTin},
 {id:'lion',kind:'club',t:.345,nm:'獅子',sub:'尋找一份勇氣',b:bLion},
 {id:'food',kind:'prog',p:'food',t:.465,nm:'翡翠城御廚',sub:'用香味留住旅人',b:bChef,extra:g=>{const c=bCart();c.position.set(-3.4,0,.4);c.rotation.y=.5;g.add(c)}},
 {id:'ec',kind:'prog',p:'ec',t:.585,nm:'飛天猴信差',sub:'把願望送到遠方',b:bMonkey,fly:1},
 {id:'jp',kind:'prog',p:'jp',t:.705,nm:'彩虹信使',sub:'跨越海洋的旅人',b:bGirl,extra:g=>{const t=bTorii();t.position.set(-2.8,0,-1.2);g.add(t);const r=bRainbow();r.position.set(-1,0,-6);g.add(r)}},
 {id:'data',kind:'prog',p:'data',t:.82,nm:'翡翠城魔法師',sub:'施展影像魔法',b:bWizard},
 {id:'vault',kind:'vault',t:.915,nm:'翡翠寶庫',sub:'入學獎學金',b:bChest,glow:1},
 {id:'end',kind:'end',nm:'奧茲巫師',sub:'抵達翡翠城',b:bBalloon,air:1}
];
function mkLabel(s,i,on){const c=document.createElement('canvas');c.width=1040;c.height=380;const x=c.getContext('2d');x.scale(2,2);
 x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.shadowOffsetY=6;
 x.fillStyle=on?'#0f5242':'#fffaf0';x.strokeStyle=on?'#f6dc8e':'#8a5a2b';x.lineWidth=8;const r=40;x.beginPath();x.moveTo(16+r,12);x.arcTo(504,12,504,170,r);x.arcTo(504,170,16,170,r);x.arcTo(16,170,16,12,r);x.arcTo(16,12,504,12,r);x.fill();x.shadowColor='transparent';x.stroke();
 x.fillStyle='#f6c648';x.strokeStyle='#8a5a2b';x.lineWidth=6;x.beginPath();x.arc(86,92,50,0,7);x.fill();x.stroke();x.fillStyle='#3a2410';x.font='900 56px "Noto Serif TC",serif';x.textAlign='center';x.fillText(i+1,86,112);
 x.textAlign='left';x.fillStyle=on?'#f6dc8e':'#1b3a2a';x.font='900 66px "Noto Serif TC","Noto Sans TC",serif';x.fillText(s.nm,156,92);x.fillStyle=on?'#cdeee2':'#7a5a30';x.font='700 38px "Noto Sans TC",sans-serif';x.fillText(s.sub,158,144);
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;return t}
function init3D(){
 const host=$('stage');
 try{R=new THREE.WebGLRenderer({antialias:true,alpha:false});}catch(e){return false}
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;host.prepend(R.domElement);R.domElement.id='cv';
 SC=new THREE.Scene();SC.fog=new THREE.Fog(0xcfe6f4,150,380);
 CAM=new THREE.PerspectiveCamera(48,1,.5,700);
 SC.add(new THREE.HemisphereLight(0xf2f0ea,0xb9a98a,.78));const sun=new THREE.DirectionalLight(0xfff3df,.55);sun.position.set(40,70,50);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);{const c=sun.shadow.camera;c.left=-62;c.right=62;c.top=62;c.bottom=-62;c.near=10;c.far=220}sun.shadow.bias=-.0008;sun.shadow.normalBias=.35;SC.add(sun);SC.add(sun.target);SUN=sun;
 /* 天空 */
 {const g=new THREE.SphereGeometry(400,24,16),cols=[],p=g.attributes.position,top=new THREE.Color('#4f9fe6'),hor=new THREE.Color('#cfe8f7');
  for(let i=0;i<p.count;i++){const k=Math.max(0,Math.min(1,p.getY(i)/170));const c=hor.clone().lerp(top,Math.pow(k,.55));cols.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));SC.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false})))}
 /* 地形：四周環狀丘陵，360 度都沒有空白邊 */
 const RIM=(x,z)=>{const r=Math.hypot(x-20,z+20);return Math.pow(Math.max(0,r-125)/45,1.7)*13};
 {const g=new THREE.PlaneGeometry(560,560,170,170);g.rotateX(-Math.PI/2);const p=g.attributes.position,cols=[];const c1=new THREE.Color('#b3cf8e'),c2=new THREE.Color('#c4d9a0'),c3=new THREE.Color('#a2c283'),c4=new THREE.Color('#8fb27a');
  for(let i=0;i<p.count;i++){const x=p.getX(i)+20,z=p.getZ(i)-20;p.setY(i,H(x,z)+RIM(x,z));const k=(Math.sin(x*.2)+Math.cos(z*.17)+2)/4;let c=c1.clone().lerp(k>.5?c2:c3,Math.abs(k-.5)*1.4);const r=Math.hypot(x-20,z+20);if(r>125)c.lerp(c4,Math.min(1,(r-125)/60));cols.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.set(20,0,-20);SC.add(m)}
 /* 路 */
 const pts=[[-34,46],[-20,32],[-8,34],[4,20],[14,14],[22,0],[32,-6],[40,-20],[48,-28],[56,-42]].map(([x,z])=>new THREE.Vector3(x,H(x,z)+.1,z));
 curve=new THREE.CatmullRomCurve3(pts,false,'catmullrom',.5);
 {const N=360,pos=[],uv=[],idx=[],pos2=[];const len=curve.getLength();for(let i=0;i<=N;i++){const t=i/N,p=curve.getPointAt(t),tg=curve.getTangentAt(t),nx=-tg.z,nz=tg.x;const l=Math.hypot(nx,nz);const ax=nx/l,az=nz/l;
   [[-1,0],[1,1]].forEach(([s,u])=>{const x=p.x+ax*s*1.9,z=p.z+az*s*1.9;pos.push(x,H(x,z)+.09,z);uv.push(u,t*len/3.8);const x2=p.x+ax*s*2.35,z2=p.z+az*s*2.35;pos2.push(x2,H(x2,z2)+.05,z2)});
   if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const mk=(pp,m,uvs)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));if(uvs)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const me=new THREE.Mesh(g,m);SC.add(me);return me};
  const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');x.fillStyle='#e6c068';x.fillRect(0,0,128,128);x.strokeStyle='#c9a24e';x.lineWidth=4;for(let r=0;r<4;r++){const y=r*32;x.beginPath();x.moveTo(0,y);x.lineTo(128,y);x.stroke();for(let c=0;c<3;c++){const xx=(c*42.7+(r%2)*21)%128;x.beginPath();x.moveTo(xx,y);x.lineTo(xx,y+32);x.stroke()}}
  x.fillStyle='#ffffff18';for(let i=0;i<30;i++)x.fillRect(Math.random()*128,Math.random()*128,10,4);
  const tx=new THREE.CanvasTexture(cv);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.anisotropy=8;
  mk(pos2,new THREE.MeshLambertMaterial({color:0x9a6f1c}),false);mk(pos,new THREE.MeshLambertMaterial({map:tx}),true)}
 /* 站點位置 */
 const stPos=[];
 STN.forEach(s=>{if(s.t!==undefined){const p=curve.getPointAt(s.t),tg=curve.getTangentAt(s.t);const n=new THREE.Vector3(-tg.z,0,tg.x).normalize();s.pt=p;s.tg=tg;s.n=n;s.pos=p.clone().addScaledVector(n,-3.6);s.pos.y=H(s.pos.x,s.pos.z);stPos.push(s.pos)}});
 const E=curve.getPointAt(1),eT=curve.getTangentAt(1),eN=new THREE.Vector3(-eT.z,0,eT.x).normalize();
 const cityP=E.clone().addScaledVector(eT,12).addScaledVector(eN,-3);cityP.y=H(cityP.x,cityP.z);
 const city=bCity();city.position.copy(cityP);city.scale.setScalar(1.25);city.rotation.y=Math.atan2(-eT.x,-eT.z)+Math.PI;SC.add(city);
 const endS=STN[8];endS.pos=cityP.clone().add(new THREE.Vector3(-14,17,10));endS.pt=E;endS.tg=eT;endS.n=eN;
 /* 森林與田 */
 buildFoliage(stPos);
 [[.3,-1,31],[.5,1,29],[.66,-1,33],[.78,1,27],[.92,-1,30],[.05,1,34]].forEach(([t,sd,d],k)=>{const p=curve.getPointAt(t),tg=curve.getTangentAt(t),n=new THREE.Vector3(-tg.z,0,tg.x).normalize(),h=new THREE.Group(),col=['#7fb3e6','#e6a8c0','#f2c86a','#9fd0b0'][k%4];
  P(h,G.cyl(2.2,2.4,2.6,20),'#fff3dc',0,1.3,0);P(h,G.cone(2.9,2.4,20),col,0,3.8,0);P(h,G.sph(.3,10,8),'#f6c648',0,5.1,0);P(h,G.box(.9,1.5,.2),'#7a4a2a',0,.75,2.3);for(let a=0;a<3;a++)P(h,G.box(.6,.6,.1),'#ffe9a8',Math.sin(1+a*2)*2.2,1.6,Math.cos(1+a*2)*2.2,{r:[0,1+a*2,0]});
  const q=p.clone().addScaledVector(n,sd*d);h.position.set(q.x,H(q.x,q.z),q.z);h.rotation.y=Math.atan2(-sd*n.x,-sd*n.z);SC.add(h)});
 /* 站點物件 */
 STN.forEach((s,i)=>{const g=new THREE.Group();const body=s.b();g.add(body);if(s.extra)s.extra(g);
  if(!s.air){g.position.copy(s.pos);g.rotation.y=Math.atan2(s.n.x,s.n.z);const sh=new THREE.Mesh(new THREE.CircleGeometry(1.6,16),new THREE.MeshBasicMaterial({color:0x1a3a22,transparent:true,opacity:.25,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.06;g.add(sh)}
  else{g.position.copy(s.pos);}
  if(s.fly){body.position.y=3;anim.push(t=>{body.position.y=3+Math.sin(t*2)*.5;const w=body.userData.w;if(w){w[0].rotation.z=1.35+Math.sin(t*9)*.4;w[1].rotation.z=-1.35-Math.sin(t*9)*.4}})}
  if(s.air)anim.push(t=>{body.position.y=Math.sin(t*1.2)*.8});
  if(body.userData.orb)anim.push(t=>{body.userData.orb.scale.setScalar(1+Math.sin(t*3)*.2)});
  if(s.glow){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffe28a,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));sp.scale.set(8,8,1);sp.position.y=1.6;g.add(sp);anim.push(t=>{sp.material.opacity=.55+Math.sin(t*3)*.25})}
  s.lbY=s.air?10:(s.id==='it'?6.8:s.id==='elec'?7:s.id==='ec'?7.6:6.2)+(i%2)*1.2;const el=document.createElement('div');el.className='lb3';el.innerHTML='<b>'+(i+1)+'</b><span><i>'+s.nm+'</i><em>'+s.sub+'</em></span>';el.addEventListener('click',()=>pick(s.id));$('stage').appendChild(el);s.el=el;
  g.userData.sid=s.id;SC.add(g);s.g=g;STG[s.id]=g});
 /* 小維 */
 TOKEN=new THREE.Group();const d=bDorothy();TOKEN.add(d);const t=bToto();t.position.set(-1.1,0,.2);TOKEN.add(t);TOKEN.userData={d,t};SC.add(TOKEN);placeToken(0);
 /* 雲 */
 for(let i=0;i<16;i++){const c=new THREE.Group();for(let k=0;k<5;k++)P(c,G.sph(3+rnd()*3,14,10),'#ffffff',k*3.4-6,rnd()*1.6,rnd()*2,{m:{transparent:true,opacity:.92,fog:false}});{const an=rnd()*6.28,rd=90+rnd()*120;c.position.set(20+Math.cos(an)*rd,52+rnd()*28,-20+Math.sin(an)*rd)};SC.add(c);clouds.push(c)}
 resize();camTgt.copy(want.tgt);camPos.copy(want.tgt).add(want.off);addEventListener('resize',resize);bindInput();SC.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&!o.material.isMeshBasicMaterial&&!(o.material.transparent&&o.material.fog===false)){o.castShadow=true;o.receiveShadow=true}});GL=true;liftT=0;lift=70;playStorm();frame();return true}
function glowTex(){if(glowTex.t)return glowTex.t;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return glowTex.t=new THREE.CanvasTexture(c)}
function buildFoliage(clear){
 const corn=[],pine=[],round=[],poppy=[],flower=[],bush=[],rock=[];
 const nearClear=(x,z,r)=>clear.some(c=>(c.x-x)**2+(c.z-z)**2<r*r);
 const N=420;
 for(let i=0;i<=N;i++){const t=i/N,p=curve.getPointAt(t),tg=curve.getTangentAt(t),nx=-tg.z,nz=tg.x;const l=Math.hypot(nx,nz);const ax=nx/l,az=nz/l;
  for(const side of[-1,1]){
   const put=(arr,lo,hi,k,clr)=>{const n=k;for(let j=0;j<n;j++){const d=side*(lo+rnd()*(hi-lo));const x=p.x+ax*d+(rnd()-.5)*1.4,z=p.z+az*d+(rnd()-.5)*1.4;if(clr&&nearClear(x,z,clr))continue;arr.push([x,z,rnd()])}};
   if(t<.21)put(corn,2.9,18,9,0);
   if(t>.17&&t<.34)put(pine,7,20,.25+rnd()*.4,9);
   if(t>.32&&t<.47)put(round,7,20,.25+rnd()*.4,9);
   if(t>.43&&t<.57)put(poppy,2.7,11,4,0);
   if(t>.55)put(rnd()<.55?round:pine,9,22,.12+rnd()*.25,9);
   put(rnd()<.5?round:pine,24,48,.1,0);
   if(t>.1&&t<.9)put(flower,2.6,9,.6,0)}}
 {const rp=curve.getSpacedPoints(260);const far=(x,z)=>{for(const q of rp){if((q.x-x)**2+(q.z-z)**2<576)return false}return true};
  for(let k=0;k<5200;k++){const an=rnd()*6.283,rd=Math.sqrt(rnd())*185,x=20+Math.cos(an)*rd,z=-20+Math.sin(an)*rd;if(!far(x,z))continue;const r=rnd();(rd>120?(rnd()<.6?pine:round):(r<.5?round:pine)).push([x,z,rnd()])}
  for(let k=0;k<900;k++){const an=rnd()*6.283,rd=Math.sqrt(rnd())*150,x=20+Math.cos(an)*rd,z=-20+Math.sin(an)*rd;if(far(x,z))flower.push([x,z,rnd()])}
  for(let k=0;k<420;k++){const an=rnd()*6.283,rd=Math.sqrt(rnd())*160,x=20+Math.cos(an)*rd,z=-20+Math.sin(an)*rd;if(far(x,z))bush.push([x,z,rnd()]);else if(rnd()<.5)bush.push([x+(rnd()-.5)*3,z+(rnd()-.5)*3,rnd()])}
  for(let k=0;k<160;k++){const an=rnd()*6.283,rd=Math.sqrt(rnd())*150,x=20+Math.cos(an)*rd,z=-20+Math.sin(an)*rd;if(far(x,z))rock.push([x,z,rnd()])}}
 const D=new THREE.Object3D(),inst=(geo,color,list,fn,count)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}),list.length);list.forEach((a,i)=>{fn(D,a);D.updateMatrix();m.setMatrixAt(i,D.matrix);m.setColorAt(i,new THREE.Color(typeof color==='function'?color(a):color))});m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;SC.add(m);return m};
 const set=(o,x,y,z,sx=1,sy=1,sz=1,ry=0)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(0,ry,0)};
 inst(G.cyl(.06,.08,2.2,5),'#86b26a',corn,(o,a)=>set(o,a[0],H(a[0],a[1])+1.1,a[1],1,.8+a[2]*.4,1));
 inst(G.cone(.55,2.2,5),a=>['#7fae62','#8cb96d','#76a45c'][Math.floor(a[2]*3)],corn,(o,a)=>set(o,a[0],H(a[0],a[1])+1.3,a[1],1,.8+a[2]*.4,1,a[2]*6));
 inst(G.cyl(.12,.09,.7,6),'#f2c94c',corn,(o,a)=>set(o,a[0]+.14,H(a[0],a[1])+1.4+a[2]*.25,a[1],1,1,1));
 const sp=a=>.55+a[2]*.55,sr=a=>.5+a[2]*.5;
 inst(G.cyl(.2,.3,1.4,6),'#7a4a2a',pine,(o,a)=>{const k=sp(a);set(o,a[0],H(a[0],a[1])+.7*k,a[1],k,k,k)});
 [[1.7,3.2,2.2],[1.3,2.6,3.9],[.9,2.0,5.2]].forEach(([r,h,y])=>inst(G.cone(r,h,7),a=>PINES[Math.floor(a[2]*4)],pine,(o,a)=>{const k=sp(a);set(o,a[0],H(a[0],a[1])+y*k*.9,a[1],k,k,k,a[2]*6)}));
 inst(G.cyl(.25,.35,2.2,6),'#7a4a2a',round,(o,a)=>{const k=sr(a);set(o,a[0],H(a[0],a[1])+1.1*k,a[1],k,k,k)});
 [[2.4,3.8,0,1],[1.7,5.2,.5,.8]].forEach(([r,y,dx,kk])=>inst(new THREE.IcosahedronGeometry(r,0),a=>ROUNDS[Math.floor(a[2]*ROUNDS.length)],round,(o,a)=>{const k=sr(a)*kk;set(o,a[0]+dx*.4,H(a[0],a[1])+y*sr(a),a[1],k,k*.9,k,a[2]*6)}));
 inst(G.cyl(.03,.03,.7,4),'#3f8f3a',poppy,(o,a)=>set(o,a[0],H(a[0],a[1])+.35,a[1]));
 inst(G.sph(.2,7,6),'#ee7380',poppy,(o,a)=>set(o,a[0],H(a[0],a[1])+.78,a[1],1,.8,1));
 inst(new THREE.IcosahedronGeometry(1,1),a=>['#8dbb78','#9cc684','#7fae6c'][Math.floor(a[2]*3)],bush,(o,a)=>{const k=.6+a[2]*.9;set(o,a[0],H(a[0],a[1])+.45*k,a[1],k*1.3,k*.8,k*1.1,a[2]*6)});
 inst(new THREE.DodecahedronGeometry(1,0),a=>['#b9b2a4','#a8a193','#c8c1b3'][Math.floor(a[2]*3)],rock,(o,a)=>{const k=.5+a[2]*.9;set(o,a[0],H(a[0],a[1])+.2*k,a[1],k*1.2,k*.7,k,a[2]*6)});
 inst(G.sph(.13,8,6),a=>['#ffffff','#ffd1e0','#fff29a','#cfe1ff'][Math.floor(a[2]*4)],flower,(o,a)=>set(o,a[0],H(a[0],a[1])+.2,a[1]))}
function resize(){const h=$('stage');const w=h.clientWidth,hh=h.clientHeight;R.setSize(w,hh);CAM.aspect=w/hh;CAM.updateProjectionMatrix();setView()}
/* 視角 */
function setView(){
 const s=STM[cur];
 if(ovw){want.tgt.set(26,6,0);want.off.set(54,30,66);if(CAM.aspect<1){want.off.multiplyScalar(1.9);want.tgt.set(30,4,-6)}}
 else{const tp=s.air?s.pos.clone().add(new THREE.Vector3(0,-1,0)):s.pos.clone();want.tgt.copy(tp).add(new THREE.Vector3(0,s.air?5:2,0));
  const out=s.air?24:13;want.off.copy(s.n).multiplyScalar(out).addScaledVector(s.tg,-4).add(new THREE.Vector3(0,s.air?3:9,0));if(CAM.aspect<1)want.off.multiplyScalar(1.45)}}
function placeToken(t){const p=curve.getPointAt(t),tg=curve.getTangentAt(t),n=new THREE.Vector3(-tg.z,0,tg.x).normalize();TOKEN.position.copy(p).addScaledVector(n,.5);TOKEN.position.y+=.05;TOKEN.rotation.y=Math.atan2(tg.x,tg.z)}
function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 anim.forEach(f=>f(t));clouds.forEach((c,i)=>{c.position.x+=dt*(1+i%3*.4);if(c.position.x>230)c.position.x=-190});
 if(Math.abs(tokGoal-tokT)>.0008){tokT+=Math.sign(tokGoal-tokT)*Math.min(Math.abs(tokGoal-tokT),dt*.22);placeToken(tokT);TOKEN.userData.d.position.y=Math.abs(Math.sin(t*11))*.18;TOKEN.userData.t.position.y=Math.abs(Math.sin(t*14))*.12}else{TOKEN.userData.d.position.y=0;TOKEN.userData.t.position.y=0}
 {const w=$('stage').clientWidth,h=$('stage').clientHeight,v=new THREE.Vector3();STN.forEach(s=>{if(!s.el)return;v.copy(s.g.position);v.y+=s.lbY;v.project(CAM);const vis=v.z<1&&v.z>-1;s.el.style.display=vis?'':'none';if(vis){s.el.style.left=((v.x*.5+.5)*w)+'px';s.el.style.top=((-v.y*.5+.5)*h-(ovw?(STN.indexOf(s)%3)*38:0))+'px';s.el.classList.toggle('ov',!!ovw);s.el.style.zIndex=s.el.classList.contains('on')?30:10}})}
 STN.forEach(s=>{const k=(s.id===hov)?1.06:1;s.g.scale.x+=(k-s.g.scale.x)*.2;s.g.scale.y=s.g.scale.z=s.g.scale.x});
 if(SUN){SUN.target.position.copy(camTgt);SUN.position.copy(camTgt).add(new THREE.Vector3(40,70,50))}lift+=(liftT-lift)*.025;const o0=want.off.clone().multiplyScalar(zoom),rr=o0.length(),el=Math.max(.1,Math.min(1.4,Math.asin(o0.y/rr)+pitch)),az=Math.atan2(o0.x,o0.z)+yaw;const off=new THREE.Vector3(rr*Math.cos(el)*Math.sin(az),rr*Math.sin(el),rr*Math.cos(el)*Math.cos(az));const dp=want.tgt.clone().add(off);dp.y+=lift;
 camPos.lerp(dp,.045);camTgt.lerp(want.tgt,.06);CAM.position.copy(camPos);CAM.lookAt(camTgt);R.render(SC,CAM)}
let hov=null,drag=null;
function pickAt(ev){const r=R.domElement.getBoundingClientRect();MOUSE.set(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1);RAY.setFromCamera(MOUSE,CAM);
 const hits=RAY.intersectObjects(STN.map(s=>s.g),true);for(const h of hits){let o=h.object;while(o&&!o.userData.sid)o=o.parent;if(o)return o.userData.sid}return null}
function bindInput(){const cv=R.domElement;
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch,mv:false};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x;if(Math.abs(dx)>5||Math.abs(e.clientY-drag.y)>5)drag.mv=true;if(drag.mv){yaw=drag.yaw-dx*.006;pitch=Math.max(-.45,Math.min(.6,drag.pitch+(e.clientY-drag.y)*.004))}}else{const id=pickAt(e);hov=id;cv.style.cursor=id?'pointer':'grab'}});
 cv.addEventListener('pointerup',e=>{if(drag&&!drag.mv){const id=pickAt(e);if(id)pick(id)}drag=null});
 cv.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zoom=Math.max(.55,Math.min(1.7,zoom*(1+e.deltaY*.001)))},{passive:false});
 cv.style.touchAction='none'}
function markOn(){document.querySelectorAll('.stop').forEach(b=>{const id=b.dataset.s,s=STM[id];b.classList.toggle('on',cmpMode?cmpSel.includes(s.p):cur===id)});
 STN.forEach(s=>{if(s.el)s.el.classList.toggle('on',cmpMode?cmpSel.includes(s.p):cur===s.id)});
 if(GL){setView();const s=STM[cur];tokGoal=s.air?.985:(s.t!==undefined?s.t:0)}
 $('vbtn').classList.toggle('on',ovw)}

function playStorm(){
 const st=$('stage');if(!st||matchMedia('(prefers-reduced-motion:reduce)').matches){lift=0;return}
 const cv=document.createElement('canvas');cv.id='storm';st.appendChild(cv);const sk=document.createElement('button');sk.id='stormSkip';sk.textContent='略過 ▸';st.appendChild(sk);
 const cx=cv.getContext('2d');let W,H,dpr=Math.min(devicePixelRatio||1,2);
 const fit=()=>{W=st.clientWidth;H=st.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(dpr,0,0,dpr,0,0)};fit();
 const T0=performance.now(),DUR=5200;let done=false,seed=7;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const deb=Array.from({length:14},(_,i)=>({u:rn(),a:rn()*6.28,sp:.6+rn()*.8,ch:['🏠','🐄','🪵','🌾','📦','🪑','🍂','🍃'][i%8],sz:20+rn()*18}));
 const finish=()=>{if(done)return;done=true;cv.classList.add('out');sk.remove();setTimeout(()=>cv.remove(),900);liftT=0};
 sk.onclick=finish;
 function fn(now){if(done)return;const t=Math.max(0,(now-T0)/1000),p=Math.min(1,t/(DUR/1000));
  const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b2d49');g.addColorStop(.6,'#5d6180');g.addColorStop(1,'#8d8f9c');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const x=((i*W/6+t*30*(1+i%3*.3))%(W+300))-150,y=H*.08+(i%4)*H*.06;cx.fillStyle='rgba(30,32,52,.55)';cx.beginPath();cx.ellipse(x,y,170,46,0,0,7);cx.fill()}
  cx.fillStyle='#4a5a45';cx.beginPath();cx.moveTo(0,H);cx.lineTo(0,H*.84);cx.quadraticCurveTo(W*.3,H*.78,W*.55,H*.86);cx.quadraticCurveTo(W*.8,H*.8,W,H*.85);cx.lineTo(W,H);cx.fill();
  const bx=W*.5+Math.sin(t*1.2)*W*.04,by=H*.88,ty=H*.1,N=46,pt=[];
  for(let k=0;k<=N;k++){const u=k/N,y=by+(ty-by)*u,w=10+Math.pow(u,1.7)*W*.2,c=bx+Math.sin(u*5-t*5)*W*.04*u+Math.sin(t*.8)*W*.03*u;pt.push([c,y,w]);
   cx.fillStyle='rgba('+(78+k%2*22)+','+(80+k%2*22)+','+(104+k%2*22)+',.62)';cx.beginPath();cx.ellipse(c,y,w,w*.16,0,0,7);cx.fill();cx.strokeStyle='rgba(220,224,240,.28)';cx.lineWidth=1.5;cx.beginPath();cx.ellipse(c,y,w,w*.16,0,.2+t*3+k,2.6+t*3+k);cx.stroke()}
  deb.forEach(d=>{const u=Math.min(.95,(d.u*.9+t*.07*d.sp)%1),q=pt[Math.floor(u*N)],a=d.a+t*5*d.sp,x=q[0]+Math.cos(a)*q[2]*1.15,z=Math.sin(a);cx.globalAlpha=z>0?1:.55;cx.font=d.sz*(.7+.3*z)+'px serif';cx.textAlign='center';cx.fillText(d.ch,x,q[1]);cx.globalAlpha=1});
  /* 小維被捲上去 */
  {const u=.08+Math.min(1,t/3.9)*.72,q=pt[Math.floor(u*N)],a=t*7.5,x=q[0]+Math.cos(a)*q[2]*.7,y=q[1]-8,sc=1.2-u*.5;cx.save();cx.translate(x,y);cx.rotate(Math.sin(a)*.5+t*2);cx.scale(sc,sc);
   cx.fillStyle='#6aa7ff';cx.beginPath();cx.moveTo(0,-4);cx.lineTo(-17,24);cx.lineTo(17,24);cx.closePath();cx.fill();cx.fillStyle='#fff';cx.fillRect(-7,-2,14,6);
   cx.fillStyle='#ffe0c2';cx.beginPath();cx.arc(0,-14,11,0,7);cx.fill();cx.fillStyle='#7a4a2a';cx.beginPath();cx.arc(0,-18,11,3.14,6.28);cx.fill();cx.beginPath();cx.arc(-12,-12,5,0,7);cx.arc(12,-12,5,0,7);cx.fill();
   cx.fillStyle='#2d2833';cx.beginPath();cx.ellipse(24,6,8,5,0,0,7);cx.fill();cx.restore()}
  const fl=[1.1,2.5,3.6].reduce((m,s)=>Math.max(m,t>s&&t<s+.35?1-(t-s)/.35:0),0);if(fl>0){cx.fillStyle='rgba(255,255,255,'+fl*.7+')';cx.fillRect(0,0,W,H)}
  cx.fillStyle='rgba(255,255,255,.95)';cx.font='900 '+Math.max(22,W*.026)+'px "Noto Serif TC",serif';cx.textAlign='center';cx.shadowColor='rgba(0,0,0,.6)';cx.shadowBlur=10;
  cx.fillText(t<2.2?'龍捲風來了！':'小維被吹向奧茲國……',W/2,H*.2);cx.shadowBlur=0;
  if(t>4.2){cx.fillStyle='rgba(255,255,255,'+Math.min(1,(t-4.2)/.9)+')';cx.fillRect(0,0,W,H)}
  if(t>5.2){finish();return}requestAnimationFrame(fn)}
 requestAnimationFrame(fn)}
