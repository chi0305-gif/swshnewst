const STM=Object.fromEntries(STN.map(s=>[s.id,s]));
function renderDetail(){
  if(cmpMode){
    if(cmpSel.length<2){$('detail').innerHTML='<div class="empty">再選 '+(2-cmpSel.length)+' 位夥伴（學程站），兩頁書並排給你看</div>';return}
    const [a,b]=cmpSel.map(x=>PM[x]);const row=(t,f)=>`<tr><th>${t}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`;
    $('detail').innerHTML=`<table class="cmp-t"><thead><tr><th></th><th>${a.icon} ${esc(a.name)}</th><th>${b.icon} ${esc(b.name)}</th></tr></thead><tbody>${row('特色',p=>esc(p.tag))}${row('課程',p=>esc(p.courses.join('、')))}${row('設備',p=>li(p.equip))}${row('升學',p=>li(p.up))}${row('戰績',p=>li(p.skill))}</tbody></table>`;return}
  const s=STM[cur],n=STN.indexOf(s)+1;
  if(s.kind==='prog'){
    const p=PM[s.p],b=BOSS[p.id],F=FACTS[p.id];
    $('detail').innerHTML=`<div class="page pgx" style="--c:${p.c}">
     <aside class="side"><div class="no">STATION ${String(n).padStart(2,'0')}</div><div class="crest">${p.icon}</div><h2>${esc(p.name)}</h2><div class="tag">${esc(p.tag)}</div>
      ${F.hero.map(h=>`<div class="hm"><b>${esc(h[0])}</b><span>${esc(h[1])}</span></div>`).join('')}
      <button class="btn" data-copy="${p.id}" type="button">複製重點給家長</button></aside>
     <div class="body">
      <div class="quote"><div class="av">${b.e}</div><div><small>${esc(b.n)}・${esc(b.sub)}</small><p>${esc(b.say)}</p></div></div>
      <div class="blk"><div class="bh">${ic('book')}<h4>特色課程</h4></div><div class="cs">${p.courses.map((x,i)=>`<span><i>${i+1}</i>${esc(x)}</span>`).join('')}</div></div>
      <div class="blk"><div class="bh">${ic('cert')}<h4>可考證照</h4></div><div class="cs cert">${F.certs.map(x=>`<span><i>證</i>${esc(x)}</span>`).join('')}</div></div>
      <div class="blk"><div class="bh">${ic('build')}<h4>專業設備與教室</h4></div><div class="fac">${p.equip.map(x=>`<div>${ic('build')}<span>${esc(x)}</span></div>`).join('')}</div></div>
      <div class="blk"><div class="bh">${ic('cap')}<h4>升學出路</h4></div>${F.upn?`<p class="upn">${esc(F.upn)}</p>`:''}${F.schools.length?`<div class="sch-t">${F.schools.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${(!F.upn&&!F.schools.length)?li(p.up):''}</div>
      <div class="blk"><div class="bh">${ic('medal')}<h4>榮譽榜</h4></div><ul class="honor">${p.skill.map(x=>`<li>${ic('medal')}<span>${hlKW(x)}</span></li>`).join('')}</ul></div>
     </div></div>`;
    say(`小維走到第 ${n} 站，遇見了<b>${esc(b.n)}</b>，一位${esc(b.sub)}的夥伴。`,b.e);
  }else if(s.kind==='club'){
    $('detail').innerHTML=`<div class="page pgx" style="--c:#e0a13a"><aside class="side"><div class="no">STATION ${String(n).padStart(2,'0')}</div><div class="crest">🦁</div><h2>獅子的勇氣場</h2><div class="tag">社團與運動隊伍</div>
      <div class="hm"><b>全國第一</b><span>棒球隊（高中棒球聯賽軟式組）、女子籃球隊（HBL）</span></div><div class="hm"><b>7 金 4 銀</b><span>游泳隊全中運</span></div><div class="hm"><b>10 支</b><span>社團與運動隊伍戰績</span></div></aside>
      <div class="body"><div class="quote"><div class="av">🦁</div><div><small>獅子・尋找一份勇氣</small><p>我一直以為自己沒有勇氣，直到站上球場、舞台和泳池。四維的社團成績，就是勇氣長出來的樣子。</p></div></div>
      <div class="clubs" style="margin:0">${CLUBS.map(c=>`<div class="club"><span class="e">${c[0]}</span><div><b>${esc(c[1])}</b><small>${esc(c[2])}</small><br><span class="r">${esc(c[3])}</span></div></div>`).join('')}</div></div></div>`;
    say('路旁傳來吶喊聲，是<b>獅子</b>的勇氣場！棒球、游泳、籃球……四維的社團戰績都在這裡。','🦁');
  }else if(s.kind==='vault'){
    $('detail').innerHTML=`<div class="promo"><div class="page pad"><div class="bh"><svg viewBox="0 0 24 24"><path d="M6 20V10M12 20V4M18 20v-7"/></svg><h4>會考成績獎學金級距</h4></div><div class="ladder" id="ladder"></div><div id="schForm"></div></div>
     <div class="res"><div style="font-size:2.2rem">💎</div><div class="big" id="amt">0 元</div><small id="amtSub"></small><div class="note">依 114 學年簡介與歷年資料整理；會考／運動／技藝科展為「擇優請領」。實際金額以學校當年度簡章為準。</div></div></div>`;
    initScholar();say('小維來到翡翠城的<b>寶庫</b>。選好自己的條件，入學獎學金馬上為你估算。','💎');
  }else{
    $('detail').innerHTML=`<div class="closing"><h2>🎈 奧茲巫師的真相</h2><p>走到盡頭，小維發現奧茲巫師只是個普通人。</p><p>真正的魔法，一直在自己身上，只是需要一條路、一群夥伴，把它慢慢長出來。</p>
     <div class="tri"><div><b>🌾 腦</b><span>專業知識與升學（稻草人）</span></div><div><b>⚙ 心</b><span>熱情與技能證照（鐵皮人）</span></div><div><b>🦁 勇氣</b><span>舞台、球場與自信（獅子）</span></div></div>
     <a class="tel" href="tel:038561455">📞 招生洽詢 03-8561455 分機 314、336</a></div>`;
    say('巫師的氣球緩緩升起：「你要找的答案，<b>一直在你身上</b>。」','🎈');
  }
}
function initScholar(){
  $('ladder').innerHTML=SEL.exam.o.filter(o=>o[1][1]>0).slice().reverse().map(o=>`<div class="row"><span>${esc(o[0])}</span><div class="bar"><i style="width:${Math.max(3,o[1][1]/2000)}%"></i></div><b>${fmt(o[1][1])}</b></div>`).join('');
  $('schForm').innerHTML=Object.entries(SEL).map(([k,v])=>`<div class="fld"><label>${v.t.replace(/^\S+\s/,'')}</label><select id="s_${k}">${v.o.map((o,i)=>`<option value="${i}">${esc(o[0])}</option>`).join('')}</select></div>`).join('')+'<div class="fld chk"><input type="checkbox" id="s_sib"><label for="s_sib" style="margin:0">兄弟姊妹同校就讀（+5,000）</label></div>';
  $('schForm').addEventListener('input',calc);calc()}
function calc(){const g=k=>SEL[k].o[+$('s_'+k).value];const base=g('enter')[1],picks=[g('exam')[1],g('sport')[1],g('skill')[1]];const sib=$('s_sib').checked?5000:0;
 const lo=base[0]+Math.max(...picks.map(x=>x[0]))+sib,hi=base[1]+Math.max(...picks.map(x=>x[1]))+sib;
 $('amt').textContent=hi===0?'0 元':(lo===hi?fmt(hi):fmt(lo)+' ～ '+fmt(hi))+' 元';const d=g('dorm')[1];$('amtSub').innerHTML=(hi?'入學獎學金估算':'請選擇條件')+(d?'<br>🏠 '+esc(d):'')}
const copyText=p=>`【${p.name}】${p.tag}\n▍課程：${p.courses.join('、')}\n▍設備：${p.equip.join('；')}\n▍升學：${p.up.join('；')}\n▍成績：${p.skill.join('；')}\n洽詢：四維高中 03-8561455 分機 314、336`;
function pick(id){
  const s=STM[id];
  if(cmpMode){if(s.kind!=='prog'){cmpMode=false;cmpSel=[];$('cmpTog').classList.remove('on');cur=id}else{const i=cmpSel.indexOf(s.p);if(i>=0)cmpSel.splice(i,1);else{if(cmpSel.length>=2)cmpSel.shift();cmpSel.push(s.p)}}}
  else cur=id;
  if(!cmpMode)ovw=false;markOn();renderDetail();if(cmpMode&&cmpSel.length)say('小維把兩位夥伴的書頁並排攤開，比一比哪條路更合適。')}
$('detail').addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const t=copyText(PM[b.dataset.copy]);
 (navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('已複製，可貼到 LINE'),()=>{prompt('請複製以下文字',t)})});
$('cmpTog').onclick=()=>{cmpMode=!cmpMode;const s=STM[cur];cmpSel=cmpMode&&s.kind==='prog'?[s.p]:[];$('cmpTog').classList.toggle('on',cmpMode);markOn();renderDetail()};
$('printBtn').onclick=()=>window.print();
function search(){const k=$('q').value.trim().toLowerCase(),box=$('hits');if(!k){box.classList.remove('on');box.innerHTML='';return}
 const out=[];
 PROGS.forEach(p=>{[['課程',p.courses],['設備',p.equip],['升學',p.up],['戰績',p.skill],['特色',[p.tag,p.name,p.role]]].forEach(([lab,arr])=>arr.forEach(t=>{if(t.toLowerCase().includes(k))out.push({c:p.c,sid:p.id,h:`<small>${p.icon} ${esc(p.short)} · ${lab}</small><br>${hl(t,k)}`})}))});
 CLUBS.forEach(c=>{if((c[1]+c[2]+c[3]).toLowerCase().includes(k))out.push({c:'#e0a13a',sid:'lion',h:`<small>${c[0]} 勇氣場</small><br>${hl(c[1]+'：'+c[2]+' '+c[3],k)}`})});
 if(['獎學金','免試','早鳥','會考','住宿','兄弟'].some(w=>w.includes(k)||k.includes(w))||Object.values(SEL).some(v=>v.o.some(o=>o[0].toLowerCase().includes(k))))out.push({c:'#e8b64c',sid:'vault',h:'<small>💎 翡翠寶庫</small><br>前往獎學金試算 →'});
 box.classList.add('on');box._o=out;
 box.innerHTML=out.length?`<p style="color:#9fd8c6;margin-bottom:8px">找到 ${out.length} 筆（點一筆直接跳過去）</p>`+out.map((o,i)=>`<div class="hit" style="--c:${o.c}" data-i="${i}">${o.h}</div>`).join(''):'<div class="empty">找不到「'+esc(k)+'」，換個關鍵字吧</div>'}
$('q').addEventListener('input',search);
$('hits').addEventListener('click',e=>{const h=e.target.closest('.hit');if(!h)return;const o=$('hits')._o[+h.dataset.i];
 cmpMode=false;cmpSel=[];$('cmpTog').classList.remove('on');cur=o.sid;ovw=false;markOn();renderDetail();$('q').value='';search();window.scrollTo({top:$('detail').offsetTop-20,behavior:'smooth'})});
document.addEventListener('keydown',e=>{const ty=/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
 if(e.key==='/'&&!ty){e.preventDefault();$('q').focus()}
 else if(!ty&&/^[1-9]$/.test(e.key)){pick(STN[+e.key-1].id)}
 else if(!ty&&e.key==='0'){ovw=true;markOn()}
 else if(e.key==='Escape'){$('q').value='';search();$('q').blur()}});
$('stops').innerHTML=STN.map((s,i)=>`<button class="stop" data-s="${s.id}" type="button"><i>${i+1}</i>${s.nm}</button>`).join('');
$('stops').addEventListener('click',e=>{const b=e.target.closest('.stop');if(b)pick(b.dataset.s)});
$('vbtn').onclick=()=>{ovw=true;yaw=0;pitch=0;zoom=1;markOn()};
const ok=(()=>{try{return init3D()}catch(err){console.error(err);return false}})();
if(!ok){$('stage').classList.add('nogl');$('stage').insertAdjacentHTML('afterbegin','<div class="glmsg">此裝置無法顯示 3D 場景，請直接點下方站點查看資料。</div>')}
markOn();renderDetail();say(OPEN);
