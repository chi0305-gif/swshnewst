#!/bin/bash
# 打包成單一 HTML（內嵌 CSS/JS/資料），並輸出同內容 .txt
cd "$(dirname "$0")"; mkdir -p dist
python3 -I - <<'P'
import re,os
h=open('index.html',encoding='utf8').read()
css=open('styles.css',encoding='utf8').read()
h=h.replace('<link rel="stylesheet" href="styles.css">','<style>\n'+css+'</style>')
for f in ('data.js','app.js'):
    js=open(f,encoding='utf8').read() if os.path.exists(f) else ''
    h=h.replace('<script src="%s"></script>'%f,'<script>\n'+js.replace('</script>','<\\/script>')+'</script>')
open('dist/swsh-interview-guide.html','w',encoding='utf8').write(h)
open('dist/swsh-interview-guide.txt','w',encoding='utf8').write(h)
P
ls -l dist
