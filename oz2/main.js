const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>n.toLocaleString('en-US');
const PM=Object.fromEntries(PROGS.map(p=>[p.id,p]));
const BOSS={
 elec:{n:'鐵皮人',e:'⚙',sub:'尋找一顆心',say:'我是鐵皮人，電路是我的心跳。跟我走，畢業前把國家技術士證照一張張帶回家；花蓮區唯一輔導考取視聽電子乙級的，就是這條路。'},
 it:{n:'稻草人',e:'🌾',sub:'尋找一顆腦',say:'我曾以為自己沒有腦袋，直到學會程式和機器人。這裡的創客教室，年年送學生考上台科大、北科大等頂尖科大。'},
 data:{n:'翡翠城魔法師',e:'🎩',sub:'施展影像魔法',say:'歡迎來到魔法工坊！花蓮地方高中職首建的虛擬數位攝影棚，就是我們的水晶球，動畫、攝影、會計資訊都在這裡。'},
 ec:{n:'飛天猴信差',e:'🐒',sub:'把願望送到遠方',say:'我專門把好東西送到每個人手上。學網路商店、行銷與個性化商品，再開一間屬於自己的實習商店。'},
 jp:{n:'彩虹信使',e:'🌈',sub:'跨越海洋的旅人',say:'いらっしゃいませ！花蓮縣唯一的日語學程，畢業前平均能取得兩張語言證照，還有日本姊妹校的交流之旅。'},
 food:{n:'翡翠城御廚',e:'🍽',sub:'用香味留住旅人',say:'旅人，先吃點東西吧！中餐、烘焙、飲調與餐服，全國技藝競賽金手獎的味道，就從這間廚房端出。'}
};
const OPEN='龍捲風把新生<b>小維</b>和小狗托托帶到陌生的國度。只要沿著黃磚路走到翡翠城，奧茲巫師也許能幫上忙。<small>路上每位夥伴都在尋找失落的東西。點任何一站，資料立刻攤開</small>';
let cur='it',cmpMode=false,cmpSel=[];
const say=(h,e)=>{$('say').innerHTML=h;$('sayAv').textContent=e||'🎒'};
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),1800)}
