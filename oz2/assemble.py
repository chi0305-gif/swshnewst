t=open('../oz/template.html',encoding='utf-8').read()
cs=t.index('<style>')+7;ce=t.index('</style>')
css=t[cs:ce]+open('extra.css',encoding='utf-8').read()
js=t[t.index('<script>')+8:t.index('</script>')]
facts=js[js.index('const ICO='):js.index('function renderDetail()')]
hlb=js[js.index('function hl(s,k)'):js.index('function search()')]
body='''<body>
<div class="hero"><div class="bar">
 <div class="brand serif"><span class="gem"></span>四維・翡翠之路<small>THE EMERALD ROAD · 招生速查 114 學年</small></div>
 <div class="search"><input id="q" type="search" placeholder="想找什麼？證照、住宿、日語、棒球、5A…（按 / 搜尋）" autocomplete="off"></div>
 <a class="tel" href="tel:038561455">📞 03-8561455 #314、336</a></div></div>
<div class="scene"><div class="scene-in">
 <div class="say-over"><div class="av" id="sayAv">🎒</div><div class="bub" id="say"></div></div>
 <div class="scroll" id="scroll"><svg id="svg" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg"></svg></div></div>
 <div class="scene-tools"><p id="tip" style="font-size:.85rem;color:#9fd8c6">沿著黃磚路，點任何一站（或按鍵盤 1～9），這一站的資料立刻攤開</p><div><button class="tog" id="cmpTog" type="button">⚔ 兩站對照</button> <button class="tog" id="printBtn" type="button">🖨 列印</button></div></div></div>
<div class="gems" style="margin-top:6px">
 <div><b>6 大學程</b><span>6 位夥伴各有專長</span></div><div><b>最高 20 萬</b><span>會考 5A++ 入學獎學金</span></div>
 <div><b>13,000 元</b><span>完全免試早鳥方案</span></div><div><b>N1・N2</b><span>日語學程平均畢業取得兩張語言證照</span></div></div>
<div id="hits"></div>
<main><div id="detail"></div></main>
<footer>課程、設備、升學與獎學金資料來源：四維高中 114 學年簡介；故事旁白與夥伴台詞為創意設計，靈感來自《綠野仙蹤》。普通科、電機科內容整理中，請以學校當年度簡章為準。</footer>
<div id="toast"></div>
<script>
__DATA__
'''
script=open('main.js',encoding='utf-8').read()+facts+hlb+open('scene.js',encoding='utf-8').read()+open('detail.js',encoding='utf-8').read()
head=t[:t.index('<style>')]+'<style>'+css+'</style>\n</head>\n'
html=head+body+script+'\n</script>\n</body>\n</html>\n'
d=open('/tmp/data_part.js',encoding='utf-8').read()
open('index.html','w',encoding='utf-8').write(html.replace('__DATA__',d))
print(len(html))
