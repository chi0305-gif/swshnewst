const INK='#4a3320',S=`stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const A={
dorothy:(s=1)=>`<g transform="scale(${s})"><ellipse cx="0" cy="3" rx="22" ry="5" fill="#0003"/>
 <path d="M-8 -6v10M8 -6v10" ${S} stroke-width="5"/><ellipse cx="-9" cy="5" rx="8" ry="4" fill="#d9e2e8" ${S}/><ellipse cx="9" cy="5" rx="8" ry="4" fill="#d9e2e8" ${S}/>
 <path d="M-16 -46 L16 -46 L24 -4 L-24 -4Z" fill="#6aa7ff" ${S}/><path d="M-6 -46L-10 -4M6 -46L10 -4M-17 -26H17" stroke="#fff" stroke-width="3" opacity=".7"/>
 <path d="M-15 -44L-30 -26M15 -44L30 -30" ${S} stroke-width="6" stroke="#ffe0c2"/><rect x="24" y="-34" width="18" height="13" rx="3" fill="#c48a45" ${S}/><path d="M27 -34q6-12 12 0" fill="none" ${S}/>
 <circle cy="-62" r="17" fill="#ffe0c2" ${S}/><path d="M-17 -64Q0 -90 17 -64Q9 -74 0 -74Q-9 -74 -17 -64Z" fill="#7a4a2a" ${S}/>
 <circle cx="-23" cy="-52" r="7" fill="#7a4a2a" ${S}/><circle cx="23" cy="-52" r="7" fill="#7a4a2a" ${S}/><path d="M-20 -62l-6 4M20 -62l6 4" stroke="#e64a5a" stroke-width="4" stroke-linecap="round"/>
 <circle cx="-6" cy="-62" r="1.8" fill="${INK}"/><circle cx="6" cy="-62" r="1.8" fill="${INK}"/><path d="M-4 -55q4 4 8 0" fill="none" ${S} stroke-width="1.6"/></g>`,
toto:(s=1)=>`<g transform="scale(${s})"><path d="M-22 -14q-10-6-8-16" fill="none" ${S} stroke-width="3"/><ellipse cy="-14" rx="20" ry="12" fill="#3a3340" ${S}/><circle cx="18" cy="-24" r="10" fill="#3a3340" ${S}/><path d="M12 -32l-2 -10 8 6M24 -32l6 -8 -2 10" fill="#3a3340" ${S}/><circle cx="22" cy="-25" r="1.8" fill="#fff"/><circle cx="27" cy="-22" r="2.4" fill="#111"/><path d="M-10 -4v6M8 -4v6M-2 -4v6M16 -4v6" ${S} stroke-width="3.5"/></g>`,
scarecrow:()=>`<g><rect x="-3" y="-128" width="6" height="130" fill="#8a5a2b" ${S}/>
 <path d="M-10 -40L-14 2M10 -40L14 2" ${S} stroke-width="9" stroke="#8a5a2b"/><path d="M-26 -92L26 -92L20 -34L-20 -34Z" fill="#5f7fd6" ${S}/><rect x="-12" y="-78" width="12" height="12" fill="#f0c04a" ${S}/><rect x="4" y="-60" width="10" height="10" fill="#e8809a" ${S}/>
 <path d="M-26 -86L-62 -104M26 -86L62 -104" ${S} stroke-width="9" stroke="#5f7fd6"/><path d="M-62 -104l-10-8M-62 -104l-12 2M-62 -104l-8 10M62 -104l10-8M62 -104l12 2M62 -104l8 10" stroke="#e6b83a" stroke-width="3" stroke-linecap="round"/>
 <circle cy="-112" r="18" fill="#ecd29c" ${S}/><circle cx="-7" cy="-115" r="2.5" fill="${INK}"/><circle cx="7" cy="-115" r="2.5" fill="${INK}"/><path d="M-2 -110l2 5 2-5" fill="#c47a3c" ${S} stroke-width="1.4"/><path d="M-8 -102q8 5 16 0M-6 -102v3M0 -101v3M6 -102v3" fill="none" ${S} stroke-width="1.4"/>
 <path d="M-26 -122Q0 -134 26 -122L18 -126Q0 -156 -18 -126Z" fill="#9a7a3e" ${S}/><ellipse cy="-124" rx="30" ry="6" fill="#b08a4a" ${S}/><path d="M-30 -122l-8 6M30 -122l8 6" stroke="#e6b83a" stroke-width="3"/></g>`,
tin:()=>`<g><path d="M-9 -38v36M9 -38v36" ${S} stroke-width="11" stroke="#c9d3d8"/><rect x="-14" y="-6" width="12" height="8" rx="2" fill="#aab6bc" ${S}/><rect x="2" y="-6" width="12" height="8" rx="2" fill="#aab6bc" ${S}/>
 <rect x="-22" y="-92" width="44" height="58" rx="7" fill="#dfe7ea" ${S}/><path d="M0 -62c-9-8-14 2-6 8l6 6 6-6c8-6 3-16-6-8z" fill="#e64a5a" ${S} stroke-width="1.6"/>
 <circle cx="-15" cy="-86" r="1.8" fill="#8a979d"/><circle cx="15" cy="-86" r="1.8" fill="#8a979d"/><circle cx="-15" cy="-40" r="1.8" fill="#8a979d"/><circle cx="15" cy="-40" r="1.8" fill="#8a979d"/>
 <path d="M-22 -84L-40 -62M22 -84L36 -66" ${S} stroke-width="9" stroke="#dfe7ea"/><path d="M36 -66L52 -20" ${S} stroke-width="4" stroke="#8a5a2b"/><path d="M44 -56q18-6 14-24l-12 4z" fill="#cfd8dc" ${S}/>
 <rect x="-15" y="-118" width="30" height="26" rx="7" fill="#dfe7ea" ${S}/><circle cx="-6" cy="-108" r="2.2" fill="${INK}"/><circle cx="6" cy="-108" r="2.2" fill="${INK}"/><path d="M-5 -100q5 3 10 0" fill="none" ${S} stroke-width="1.6"/>
 <path d="M-12 -118L0 -154L12 -118Z" fill="#cfd8dc" ${S}/><rect x="-3" y="-160" width="6" height="8" rx="2" fill="#cfd8dc" ${S}/></g>`,
lion:()=>`<g><path d="M30 -22q22 -4 22 -26" fill="none" ${S} stroke-width="5" stroke="#d99a3e"/><circle cx="52" cy="-52" r="7" fill="#b2661f" ${S}/>
 <ellipse cy="-30" rx="38" ry="24" fill="#e8b45a" ${S}/><path d="M-24 -12v14M-8 -12v14M10 -12v14M26 -12v14" ${S} stroke-width="10" stroke="#e8b45a"/>
 <g fill="#c9772a" ${S}>${[0,40,80,120,160,200,240,280,320].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*32}" cy="${-76+Math.sin(a*Math.PI/180)*32}" r="14"/>`).join('')}<circle cy="-76" r="32"/></g>
 <circle cy="-74" r="23" fill="#f4cc82" ${S}/><circle cx="-18" cy="-98" r="8" fill="#e8b45a" ${S}/><circle cx="18" cy="-98" r="8" fill="#e8b45a" ${S}/>
 <circle cx="-8" cy="-80" r="2.6" fill="${INK}"/><circle cx="8" cy="-80" r="2.6" fill="${INK}"/><path d="M-5 -72h10l-5 6z" fill="#e0707a" ${S} stroke-width="1.6"/><path d="M0 -66v4M0 -62q-6 6 -11 0M0 -62q6 6 11 0" fill="none" ${S} stroke-width="1.6"/>
 <path d="M-12 -52L0 -42L12 -52L12 -38L0 -32L-12 -38Z" fill="#17a584" ${S}/></g>`,
chef:()=>`<g><path d="M-10 -38v38M10 -38v38" ${S} stroke-width="9" stroke="#444a6a"/><path d="M-22 -90L22 -90L18 -34L-18 -34Z" fill="#fff" ${S}/><path d="M-6 -90v56M6 -90v56" stroke="#d6dde6" stroke-width="2"/><circle cx="-8" cy="-76" r="2" fill="${INK}"/><circle cx="-8" cy="-64" r="2" fill="${INK}"/>
 <path d="M-22 -84L-38 -62M22 -84L40 -64" ${S} stroke-width="8" stroke="#fff"/><circle cx="-38" cy="-60" r="5" fill="#ffd9b8" ${S}/><circle cx="40" cy="-62" r="5" fill="#ffd9b8" ${S}/>
 <circle cy="-104" r="16" fill="#ffd9b8" ${S}/><circle cx="-5" cy="-104" r="1.8" fill="${INK}"/><circle cx="5" cy="-104" r="1.8" fill="${INK}"/><path d="M-4 -97q4 3 8 0" fill="none" ${S} stroke-width="1.5"/><path d="M-14 -108v-8q-10-4-4-14 8-4 12 2 6-10 14-2 8 -2 12 6 4 8-4 14v-4z" fill="#fff" ${S}/></g>`,
monkey:()=>`<g><path d="M-14 -30q-40 -30 -56 -6q30 -6 48 22zM14 -30q40 -30 56 -6q-30 -6 -48 22z" fill="#6b4a8a" ${S}/><ellipse cy="-28" rx="17" ry="22" fill="#8a5a3a" ${S}/><rect x="-14" y="-38" width="28" height="22" rx="4" fill="#2f6fd0" ${S}/><circle cy="-58" r="16" fill="#8a5a3a" ${S}/><ellipse cy="-54" rx="10" ry="8" fill="#f1c9a0" ${S}/><circle cx="-5" cy="-60" r="2" fill="${INK}"/><circle cx="5" cy="-60" r="2" fill="${INK}"/><path d="M-4 -52q4 3 8 0" fill="none" ${S} stroke-width="1.5"/><circle cx="-17" cy="-58" r="5" fill="#f1c9a0" ${S}/><circle cx="17" cy="-58" r="5" fill="#f1c9a0" ${S}/>
 <path d="M-10 -72h20l-4-8h-12z" fill="#2f6fd0" ${S}/><rect x="14" y="-26" width="22" height="18" rx="3" fill="#e8b64c" ${S}/><path d="M14 -17h22M25 -26v18" stroke="${INK}" stroke-width="1.5"/></g>`,
girl:()=>`<g><path d="M-9 -30v30M9 -30v30" ${S} stroke-width="8" stroke="#ffd9b8"/><path d="M-22 -92L22 -92L28 -10L-28 -10Z" fill="#ff8fb0" ${S}/><path d="M-20 -66H20" stroke="#fff" stroke-width="3" opacity=".7"/><rect x="-24" y="-60" width="48" height="12" fill="#6b3fa0" ${S}/><path d="M-6 -60l12 12" stroke="#f6dc8e" stroke-width="3"/>
 <path d="M-22 -88L-34 -62M22 -88L34 -62" ${S} stroke-width="7" stroke="#ff8fb0"/><circle cy="-106" r="16" fill="#ffe3cc" ${S}/><path d="M-17 -108Q0 -128 17 -108Q10 -118 0 -118Q-10 -118 -17 -108Z" fill="#2c2438" ${S}/><circle cy="-124" r="8" fill="#2c2438" ${S}/><path d="M-8 -128l16 0" stroke="#f6dc8e" stroke-width="3"/>
 <circle cx="-5" cy="-106" r="1.8" fill="${INK}"/><circle cx="5" cy="-106" r="1.8" fill="${INK}"/><path d="M-4 -99q4 3 8 0" fill="none" ${S} stroke-width="1.5"/></g>`,
wizard:()=>`<g><path d="M-22 -4L-12 -78L12 -78L22 -4Z" fill="#3a8f6a" ${S}/><path d="M-20 -10L20 -10" stroke="#f6dc8e" stroke-width="3"/><path d="M-10 -78L-34 -60M10 -78L34 -58" ${S} stroke-width="8" stroke="#3a8f6a"/><path d="M34 -58L40 -100" ${S} stroke-width="3" stroke="#8a5a2b"/><circle cx="40" cy="-104" r="7" fill="#f6dc8e" ${S}/>
 <circle cy="-92" r="15" fill="#ffe0c2" ${S}/><path d="M-12 -88q12 24 24 0z" fill="#f2f2f2" ${S}/><circle cx="-5" cy="-95" r="1.8" fill="${INK}"/><circle cx="5" cy="-95" r="1.8" fill="${INK}"/><path d="M-22 -100H22L0 -140Z" fill="#17806a" ${S}/><path d="M-3 -118l3-5 3 5-3 5z" fill="#f6dc8e"/></g>`,
corn:()=>`<g stroke="#4f9a3a" stroke-width="4" stroke-linecap="round" fill="none"><path d="M0 0V-70M0 -20q-16-6-22-22M0 -34q16-6 22-24"/></g><ellipse cx="4" cy="-48" rx="5" ry="11" fill="#f2c94c" stroke="${INK}" stroke-width="1.5"/>`,
poppy:()=>`<g><path d="M0 0v-26" stroke="#3f8f3a" stroke-width="3"/><circle cy="-30" r="9" fill="#ff4d5e" ${S} stroke-width="1.5"/><circle cy="-30" r="3" fill="#2a1a12"/></g>`,
pine:(s=1)=>`<g transform="scale(${s})"><rect x="-4" y="-14" width="8" height="16" fill="#7a4a2a"/><path d="M0 -90L-26 -36L26 -36Z" fill="#2f8f6a" ${S}/><path d="M0 -64L-32 -12L32 -12Z" fill="#37a37a" ${S}/></g>`,
tree:(s=1)=>`<g transform="scale(${s})"><rect x="-5" y="-30" width="10" height="32" fill="#7a4a2a" ${S}/><circle cy="-48" r="26" fill="#52b573" ${S}/><circle cx="-14" cy="-38" r="14" fill="#6ac48a" ${S}/></g>`,
balloon:()=>`<g><path d="M0 -150c-48 0-64 44-40 80 12 16 28 24 40 26 12-2 28-10 40-26 24-36 8-80-40-80z" fill="#17806a" ${S}/><path d="M0 -150c-22 14-24 70 0 106M0 -150c22 14 24 70 0 106" fill="none" stroke="#f6dc8e" stroke-width="10" opacity=".9"/><path d="M-16 -50L-12 -22M16 -50L12 -22" ${S} stroke-width="2"/><rect x="-16" y="-22" width="32" height="20" rx="4" fill="#c48a45" ${S}/><circle cy="-30" r="8" fill="#ffe0c2" ${S}/><path d="M-9 -34h18l-4-8h-10z" fill="#17806a" ${S}/></g>`,
chest:()=>`<g><rect x="-26" y="-32" width="52" height="32" rx="4" fill="#9a5a2a" ${S}/><path d="M-26 -32q26-28 52 0z" fill="#b8692e" ${S}/><rect x="-5" y="-30" width="10" height="12" rx="2" fill="#f6dc8e" ${S}/><path d="M-26 -16h52" stroke="#f6dc8e" stroke-width="3"/><path d="M-20 -38l4 -10 4 10zM6 -40l5 -8 5 8z" fill="#7ff0c8" ${S} stroke-width="1.4"/><circle cx="-6" cy="-42" r="5" fill="#f6dc8e" ${S} stroke-width="1.4"/></g>`,
torii:()=>`<g><rect x="-34" y="-62" width="8" height="62" fill="#e64a5a" ${S}/><rect x="26" y="-62" width="8" height="62" fill="#e64a5a" ${S}/><path d="M-46 -62Q0 -78 46 -62L42 -72Q0 -88 -42 -72Z" fill="#e64a5a" ${S}/><rect x="-36" y="-52" width="72" height="7" fill="#e64a5a" ${S}/></g>`,
cart:()=>`<g><rect x="-34" y="-40" width="68" height="34" rx="4" fill="#fff3d6" ${S}/><path d="M-40 -40L-34 -62H34L40 -40Z" fill="#ff7a5a" ${S}/><path d="M-26 -40L-22 -62M-10 -40L-8 -62M8 -40L8 -62M24 -40L22 -62" stroke="#fff" stroke-width="5" opacity=".9"/><circle cx="-20" cy="-4" r="9" fill="#5a3a2a" ${S}/><circle cx="20" cy="-4" r="9" fill="#5a3a2a" ${S}/><circle cx="-20" cy="-4" r="3" fill="#cfa86a"/><circle cx="20" cy="-4" r="3" fill="#cfa86a"/></g>`,
ball:()=>`<g><circle r="9" fill="#fff" ${S}/><path d="M0 -4l4 3-1.5 5h-5l-1.5-5z" fill="${INK}"/></g>`,
};
const ROAD='M-30 480 C 110 515, 210 440, 330 462 S 520 518, 640 458 S 800 396, 905 410 S 1010 372, 1062 330';
const rb=(r,c)=>`<path d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${c}" stroke-width="7" opacity=".85" transform="translate(0 -6)"/>`;
const STN=[
 {id:'it',kind:'prog',p:'it',f:.11,nm:'稻草人',sub:'尋找一顆腦',lm:()=>[-72,-46,46,72].map(x=>`<g transform="translate(${x} 0)">${A.corn()}</g>`).join('')+'<g transform="scale(.82)">'+A.scarecrow()+'</g>'},
 {id:'elec',kind:'prog',p:'elec',f:.235,nm:'鐵皮人',sub:'尋找一顆心',lm:()=>'<g transform="translate(-62 -4)">'+A.pine(.9)+'</g><g transform="translate(66 -4)">'+A.pine(1)+'</g><g transform="scale(.9)">'+A.tin()+'</g>'},
 {id:'lion',kind:'club',f:.36,nm:'獅子',sub:'尋找一份勇氣',lm:()=>'<g transform="translate(-70 -6)">'+A.tree(.9)+'</g><g transform="translate(72 -6)">'+A.tree(.8)+'</g><g transform="scale(.95)">'+A.lion()+'</g><g transform="translate(56 -8)">'+A.ball()+'</g>'},
 {id:'food',kind:'prog',p:'food',f:.49,nm:'翡翠城御廚',sub:'用香味留住旅人',lm:()=>[-70,-48,-26,26,50,72].map((x,i)=>`<g transform="translate(${x} ${(i%2)*5})">${A.poppy()}</g>`).join('')+'<g transform="translate(-34 -6)">'+A.cart()+'</g><g transform="translate(36 0) scale(.88)">'+A.chef()+'</g>'},
 {id:'ec',kind:'prog',p:'ec',f:.61,nm:'飛天猴信差',sub:'把願望送到遠方',lm:()=>'<g transform="translate(-52 -4)">'+A.tree(.8)+'</g><g transform="translate(60 -4)">'+A.tree(.9)+'</g><g class="fly"><g transform="translate(0 -44) scale(.9)">'+A.monkey()+'</g></g>'},
 {id:'jp',kind:'prog',p:'jp',f:.735,nm:'彩虹信使',sub:'跨越海洋的旅人',lm:()=>rb(90,'#ff6b6b')+rb(80,'#ffc83d')+rb(70,'#4fd1c5')+rb(60,'#7b8cff')+'<g transform="translate(-26 0) scale(.9)">'+A.torii()+'</g><g transform="translate(34 0) scale(.82)">'+A.girl()+'</g>'},
 {id:'data',kind:'prog',p:'data',x:985,y:372,nm:'翡翠城魔法師',sub:'施展影像魔法',lm:()=>'<g transform="scale(.9)">'+A.wizard()+'</g>'},
 {id:'vault',kind:'vault',x:1112,y:352,nm:'翡翠寶庫',sub:'入學獎學金',lm:()=>'<g transform="scale(1.05)">'+A.chest()+'</g>'},
 {id:'end',kind:'end',x:860,y:215,nm:'奧茲巫師',sub:'抵達翡翠城',air:1,lm:()=>'<g class="bob"><g transform="scale(.8)">'+A.balloon()+'</g></g>'}
];
function buildScene(){
 const NS='http://www.w3.org/2000/svg',tmp=document.createElementNS(NS,'svg'),road=document.createElementNS(NS,'path');road.setAttribute('d',ROAD);tmp.appendChild(road);tmp.style.cssText='position:absolute;width:0;height:0';document.body.appendChild(tmp);
 const len=road.getTotalLength();STN.forEach(s=>{if(s.f!==undefined){const pt=road.getPointAtLength(s.f*len);s.x=pt.x;s.y=pt.y+14}});tmp.remove();
 const city=`<g transform="translate(1060 340)"><ellipse cx="0" cy="6" rx="150" ry="14" fill="#0b3d3355"/>
  <g ${S} stroke-width="2.2"><rect x="-120" y="-80" width="30" height="86" fill="#3fc99a"/><path d="M-120 -80L-105 -128L-90 -80Z" fill="#24a07a"/>
  <rect x="-80" y="-130" width="36" height="136" fill="#4fd8a8"/><path d="M-80 -130L-62 -190L-44 -130Z" fill="#2cb386"/>
  <rect x="-34" y="-104" width="64" height="110" fill="#3fc99a"/><path d="M-34 -104Q-2 -170 30 -104Z" fill="#24a07a"/>
  <rect x="38" y="-146" width="36" height="152" fill="#4fd8a8"/><path d="M38 -146L56 -206L74 -146Z" fill="#2cb386"/>
  <rect x="82" y="-86" width="32" height="92" fill="#3fc99a"/><path d="M82 -86L98 -134L114 -86Z" fill="#24a07a"/><rect x="118" y="-60" width="26" height="66" fill="#4fd8a8"/><path d="M118 -60L131 -96L144 -60Z" fill="#2cb386"/></g>
  <g fill="#fff3b0">${[[-108,-60],[-108,-36],[-66,-100],[-66,-70],[-66,-40],[-14,-70],[10,-70],[-14,-40],[10,-40],[52,-120],[52,-90],[52,-60],[92,-60],[92,-34],[125,-36]].map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="12" rx="3"/>`).join('')}</g>
  <g fill="#f6dc8e"><circle cx="-62" cy="-194" r="4"/><circle cx="56" cy="-210" r="4"/><circle cx="-105" cy="-132" r="3.5"/><circle cx="98" cy="-138" r="3.5"/></g>
  <path d="M-16 6v-36q16-18 32 0v36z" fill="#0f5242" ${S}/></g>`;
 const clouds=[[140,120,1],[420,80,.8],[700,150,1.1]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".85"><ellipse rx="46" ry="14"/><ellipse cx="-24" cy="-8" rx="24" ry="14"/><ellipse cx="14" cy="-12" rx="28" ry="16"/></g>`).join('');
 const lab=(s,dy)=>{const w=Math.max(s.nm.length*15,s.sub.length*11)+26;return `<g class="lab" transform="translate(0 ${dy})"><rect x="${-w/2}" y="-15" width="${w}" height="38" rx="10" fill="#fff6da" stroke="${INK}" stroke-width="2"/><text text-anchor="middle" y="1">${s.nm}</text><text class="sub" text-anchor="middle" y="16">${s.sub}</text></g>`};
 const nodes=STN.map((s,i)=>`<g class="st" data-s="${s.id}" transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})">
   <ellipse class="glow" cx="0" cy="-60" rx="74" ry="86" fill="#fff6a8"/>
   <g class="lm">${s.lm()}</g>
   <g class="pin" transform="translate(0 ${s.air?34:14})"><circle class="c" r="14" fill="#f6dc8e" stroke="#0b3d33" stroke-width="2.5"/><text text-anchor="middle" y="5" font-size="14" font-weight="900" font-family="Noto Serif TC,serif" fill="#0b3d33">${i+1}</text></g>
   ${lab(s,s.air?70:44)}</g>`).join('');
 $('svg').innerHTML=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd8c4"/><stop offset=".55" stop-color="#d8f3dc"/><stop offset="1" stop-color="#fff3cf"/></linearGradient>
  <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b8"/><stop offset="1" stop-color="#fff6b800"/></radialGradient>
  <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc98a"/><stop offset="1" stop-color="#4fa56c"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#sky)"/><circle cx="1080" cy="170" r="190" fill="url(#sun)"/>${clouds}
  <path d="M0 300Q150 230 300 290T600 280T900 300T1200 270V630H0Z" fill="#a9dcb4"/>
  <path d="M0 360Q200 300 400 350T800 340T1200 330V630H0Z" fill="#8fd09e"/>${city}
  <path d="M0 410Q200 370 420 400T820 392T1200 380V630H0Z" fill="url(#gr)"/>
  <g fill="none" stroke-linecap="round"><path d="${ROAD}" stroke="#a87a22" stroke-width="40" opacity=".55" transform="translate(0 5)"/><path d="${ROAD}" stroke="#e8b64c" stroke-width="34"/><path d="${ROAD}" stroke="#b98b2e" stroke-width="34" stroke-dasharray="2 22" stroke-linecap="butt"/><path d="${ROAD}" stroke="#fbe9a8" stroke-width="3" opacity=".6" transform="translate(0 -11)"/></g>
  ${nodes}
  <g id="dot" style="transform:translate(60px,500px)"><g class="bob" style="animation-duration:1.6s"><g>${A.dorothy(1.05)}</g><g transform="translate(-40 0)">${A.toto(.9)}</g></g></g>
  <path d="M0 600Q150 575 300 598T600 592T900 602T1200 590V630H0Z" fill="#3f9a62"/>`;
}
