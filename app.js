/* 四維高中・暖心招生訪談導航 — 現場速查版 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  if (!window.SWSH_DATA) { $('panelBody').innerHTML = '<p class="empty">尚未載入話術資料（data.js）</p>'; return; }
  const { STAGES, ROLES, WARM_CUES_BY_STAGE, CORE_SCRIPTS } = window.SWSH_DATA;

  // 若要把老師新增／修改的話術同步到 Google 表單，填入表單 formResponse 網址與欄位 id；留空則只存在本機。
  const FORM = { url: '', entry: { teacher: '', role: '', stage: '', tag: '', text: '', action: '' } };
  const KEY = { custom: 'swsh_v3_custom', logs: 'swsh_v3_logs', font: 'swsh_v3_font', teacher: 'swsh_v3_teacher' };

  const mem = {};
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } };
  const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let custom = get(KEY.custom, {});
  let logs = get(KEY.logs, []);
  const FONTS = [['standard', '標準'], ['large', '大'], ['xlarge', '特大']];
  let fontIdx = Math.max(0, FONTS.findIndex(f => f[0] === get(KEY.font, 'standard')));

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const roleOf = id => ROLES.find(r => r.id === id) || ROLES[0];
  const stageOf = id => STAGES.find(s => s.id === id) || STAGES[0];
  const stageShort = s => s.name.replace(/^\d+\.\s*/, '');

  // 重點標色：數字＋單位、「關鍵詞」
  const KEYRE = /(「[^」]{1,26}」|\d+(?:[.,]\d+)?\s?(?:人以下|人|％|%|年|名|分鐘|分|元|萬|個|項|大|科|班|學程|小時|期|學期|次|倍)?|擇一|免試|免費|減免|獎學金|獎助學金|住宿|證照|升學|就業|不限|可同時)/g;
  function hl(text) {
    return String(text == null ? '' : text).split(KEYRE).map((p, i) => i % 2 ? `<mark>${esc(p)}</mark>` : esc(p)).join('');
  }
  function hlq(text, q) {
    if (!q) return hl(text);
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return String(text).split(re).map((p, i) => i % 2 ? `<mark>${esc(p)}</mark>` : esc(p)).join('');
  }

  // ---------- 資料 ----------
  function build(stageId, roleId, i) {
    const it = CORE_SCRIPTS[stageId][i];
    const sNum = STAGES.findIndex(s => s.id === stageId) + 1, rNum = ROLES.findIndex(r => r.id === roleId) + 1;
    return { id: `s${sNum}_${rNum}_${i + 1}`, no: i + 1, role: roleId, stage: stageId, title: it.title, core: it.core, example: it.example, cta: it.cta, teacher: '四維招生中心', builtin: true };
  }
  function all() {
    const out = [];
    STAGES.forEach(s => ROLES.forEach(r => CORE_SCRIPTS[s.id].forEach((_, i) => {
      const b = build(s.id, r.id, i), c = custom[b.id];
      out.push(c && !c.added ? Object.assign(b, { title: c.title, core: c.core, example: c.example, cta: c.cta, teacher: c.teacher, updatedAt: c.updatedAt, edited: true }) : b);
    })));
    Object.values(custom).filter(c => c.added).forEach(c => out.push(Object.assign({}, c, { custom: true, no: '＋' })));
    return out;
  }
  const byId = id => all().find(x => x.id === id);
  const listFor = (role, stage) => all().filter(x => x.role === role && x.stage === stage);
  const copyLine = x => `【${x.title}】${x.core}${x.example ? '\n例：' + x.example : ''}${x.cta ? '\n→ 下一步：' + x.cta : ''}`;
  const fullScript = x => { const r = roleOf(x.role); return [['開場', r.greeting], ['重點', x.core], ['舉例', x.example], ['接住疑問', r.pain], ['我們的做法', r.promise], ['下一步', x.cta], ['收尾', r.ending]].filter(p => p[1]); };

  const st = { role: 'student', stage: 'icebreak', view: 'list', edit: null, q: '', tele: null };

  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ---------- 畫面 ----------
  function renderChrome() {
    $('roleList').innerHTML = ROLES.map(x => `<button class="person" type="button" data-role="${x.id}" title="${esc(x.sub)}" aria-pressed="${x.id === st.role}"><span class="av">${x.icon}</span>${esc(x.name)}</button>`).join('');
    const cur = STAGES.findIndex(s => s.id === st.stage);
    $('stageTabs').innerHTML = STAGES.map((s, i) => `<li class="${st.view === 'map' ? '' : i < cur ? 'done' : i === cur ? 'on' : ''}"><button class="stop" type="button" data-stage="${s.id}"><span class="n">${i + 1}</span>${esc(stageShort(s))}</button></li>`).join('');
    $('logCount').textContent = logs.length;
    $('fontLabel').textContent = FONTS[fontIdx][1];
    $('mapBtn').classList.toggle('on', st.view === 'map');
    $('mapBtn').textContent = st.view === 'map' ? '← 回速查' : '📑 口袋總覽';
    document.body.dataset.font = FONTS[fontIdx][0];
  }

  function render() {
    renderChrome();
    const body = $('panelBody');
    if (st.q.trim()) return renderSearch(body);
    if (st.view === 'editor') return renderEditor(body);
    if (st.view === 'logs') return renderLogs(body);
    if (st.view === 'map') return renderMap(body);
    renderList(body);
  }

  function rowHtml(x, q) {
    return `<article class="row" id="row-${x.id}"><span class="no">${x.no}</span><h3>${q ? hlq(x.title, q) : esc(x.title)}${x.custom ? '<span class="badge">自訂</span>' : x.edited ? '<span class="badge">已改</span>' : ''}</h3>
      <div class="body"><p class="core">${hlq(x.core, q)}</p>
      ${x.example ? `<p class="ex"><b>例</b>${hlq(x.example, q)}</p>` : ''}
      ${x.cta ? `<p class="cta"><b>下一步</b>${hlq(x.cta, q)}</p>` : ''}</div>
      <div class="racts"><button class="mini" type="button" data-act="copy" data-id="${x.id}">複製</button><button class="mini" type="button" data-act="tele" data-id="${x.id}">▶ 完整講稿</button><button class="mini" type="button" data-act="edit" data-id="${x.id}">修改</button></div></article>`;
  }

  function renderList(body) {
    const r = roleOf(st.role), s = stageOf(st.stage), list = listFor(st.role, st.stage);
    const cue = (WARM_CUES_BY_STAGE[st.stage] || '').replace(/^💛\s*溫暖提示：/, '');
    body.innerHTML = `
      <div class="brief">
        <div class="bcell"><h3>① 開場一句</h3>${esc(r.greeting)}</div>
        <div class="bcell"><h3>② ${esc(r.name)}在意的事</h3>${esc(r.pain)}</div>
        <div class="bcell"><h3>③ 我們的回應</h3>${esc(r.promise)}</div>
        <div class="bcell"><h3>④ 收尾約定</h3>${esc(r.ending)}</div>
      </div>
      <p class="cue">💛 ${esc(cue)}</p>
      <div class="listhead"><h2>${r.icon} ${esc(r.name)} ＞ ${esc(s.name)}</h2><span>${list.length} 個要點・重點已標色・👆 面對${esc(r.name)}：${esc(r.tip)}</span></div>
      <div class="rows">${list.map(x => rowHtml(x)).join('')}</div>`;
  }

  function renderSearch(body) {
    const q = st.q.trim(), ql = q.toLowerCase();
    const hits = all().filter(x => (x.title + x.core + x.example + x.cta).toLowerCase().includes(ql));
    // 同一階段的相同題目在各對象間內容相同，預設只顯示目前對象，其餘折疊為對象標籤
    const mine = hits.filter(x => x.role === st.role), others = hits.length - mine.length;
    body.innerHTML = `<div class="listhead"><h2>🔍 「${esc(q)}」</h2><span>${esc(roleOf(st.role).name)}：${mine.length} 則${others ? `（其他對象另有 ${others} 則，切換對象即可查看）` : ''}</span></div>
      ${mine.length ? `<div class="rows">${mine.slice(0, 40).map(x => `<div>${'<p class="ex" style="margin:0 4px 4px"><b>' + esc(stageShort(stageOf(x.stage))) + '</b></p>'}${rowHtml(x, q)}</div>`).join('')}</div>` : '<p class="empty">這個對象下找不到相符的內容，換個關鍵字或切換對象試試</p>'}`;
  }

  function renderMap(body) {
    const r = roleOf(st.role);
    body.innerHTML = `<div class="listhead"><h2>📑 ${r.icon} ${esc(r.name)}・口袋總覽</h2><span>8 個階段的所有要點一頁看完，點任一項可跳到詳細說明　<button class="mini" type="button" data-act="print">🖨 列印／存成 PDF</button></span></div>
      <div class="map">${STAGES.map((s, si) => `<section class="mcard"><h3><span>${si + 1}</span>${esc(stageShort(s))}</h3><ol>${listFor(st.role, s.id).map(x => `<li><button type="button" data-jump="${x.id}"><i>${x.no}</i>${esc(x.title)}</button></li>`).join('')}</ol></section>`).join('')}</div>`;
  }

  function renderEditor(body) {
    const x = st.edit ? byId(st.edit) : null;
    const roleOpts = ROLES.map(r => `<option value="${r.id}" ${(x ? x.role : st.role) === r.id ? 'selected' : ''}>${r.icon} ${esc(r.name)}</option>`).join('');
    const stageOpts = STAGES.map(s => `<option value="${s.id}" ${(x ? x.stage : st.stage) === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
    body.innerHTML = `<div class="sheet"><h2>${x ? '修改要點' : '新增實戰話術'}</h2><p class="sub">儲存後只存在這台裝置，並寫入異動紀錄，可到「紀錄」匯出。</p>
      <form class="form" id="editForm" novalidate><div class="err" id="formErr" hidden></div>
      <div class="row2"><label>老師姓名<input id="fTeacher" value="${esc(get(KEY.teacher, ''))}" placeholder="例如：王老師"></label>
      <label>標題（一句話點出主題）<input id="fTitle" value="${esc(x ? x.title : '')}"></label></div>
      <div class="row2"><label>訪談對象<select id="fRole" ${x && x.builtin ? 'disabled' : ''}>${roleOpts}</select></label>
      <label>訪談階段<select id="fStage" ${x && x.builtin ? 'disabled' : ''}>${stageOpts}</select></label></div>
      <label>重點 <small>最想讓對方記住的那一句</small><textarea id="fCore">${esc(x ? x.core : '')}</textarea></label>
      <label>舉例 <small>具體情境或數字，選填</small><textarea id="fEx">${esc(x ? x.example : '')}</textarea></label>
      <label>下一步 <small>請對方做的一件小事，選填</small><textarea id="fCta">${esc(x ? x.cta : '')}</textarea></label>
      <div class="foot">
        ${x && x.edited ? '<button type="button" class="btn danger" data-act="revert">還原成原版</button>' : ''}
        ${x && x.custom ? '<button type="button" class="btn danger" data-act="del">刪除</button>' : ''}
        <button type="button" class="btn" data-act="cancel">取消</button><button type="submit" class="btn ok">儲存</button></div></form></div>`;
  }

  const logText = x => [x.core, x.example, x.cta].filter(Boolean).join('｜');
  function filteredLogs() {
    const t = ($('logTeacher') || {}).value || '', a = ($('logAction') || {}).value || '', q = (($('logQ') || {}).value || '').toLowerCase();
    return logs.filter(l => (!t || l.teacher === t) && (!a || l.action === a) && (!q || (l.tag + l.text).toLowerCase().includes(q)));
  }
  function renderLogs(body) {
    const teachers = [...new Set(logs.map(l => l.teacher).filter(Boolean))];
    body.innerHTML = `<div class="sheet"><h2>異動紀錄</h2><p class="sub">共 ${logs.length} 筆，可匯出 CSV / JSON。</p>
      <div class="acts"><button class="btn" type="button" data-act="cancel">← 返回</button><button class="btn" type="button" data-act="csv">匯出 CSV</button><button class="btn" type="button" data-act="json">匯出 JSON</button></div>
      <div class="logbar"><select id="logTeacher"><option value="">全部老師</option>${teachers.map(t => `<option>${esc(t)}</option>`).join('')}</select>
      <select id="logAction"><option value="">全部操作</option><option>新增</option><option>修改</option><option>還原</option><option>刪除</option></select>
      <input id="logQ" type="search" placeholder="搜尋標題或內容"></div><div id="logList"></div></div>`;
    ['logTeacher', 'logAction', 'logQ'].forEach(id => $(id).addEventListener('input', drawLogList));
    drawLogList();
  }
  function drawLogList() {
    const l = filteredLogs();
    $('logList').innerHTML = l.length ? l.map(x => `<div class="log"><div class="log-top"><span class="pill t">${esc(x.teacher || '未署名')}</span><span class="pill a">${esc(x.action)}</span><span class="pill">${esc(x.roleName)}・${esc(x.stageName)}</span><span>${esc(x.time)}</span></div><b>${esc(x.tag)}</b><div>${esc(x.text.length > 120 ? x.text.slice(0, 120) + '…' : x.text)}</div></div>`).join('') : '<p class="empty">目前沒有紀錄</p>';
  }

  // ---------- 完整講稿（提詞） ----------
  function openTele(id) { st.tele = { id, i: 0 }; drawTele(); $('tele').hidden = false; document.body.style.overflow = 'hidden'; }
  function closeTele() { st.tele = null; $('tele').hidden = true; document.body.style.overflow = ''; }
  function drawTele() {
    const x = byId(st.tele.id), parts = fullScript(x), p = parts[st.tele.i], n = parts.length;
    $('tele').innerHTML = `<div class="tele-top"><span>${esc(roleOf(x.role).icon)} ${esc(roleOf(x.role).name)}・${esc(x.title)}</span><button class="btn" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)" type="button" data-act="teleclose">✕ 離開（Esc）</button></div>
      <div class="tele-body"><div class="tele-lab">${esc(p[0])}　${st.tele.i + 1} / ${n}</div><div class="tele-txt">${esc(p[1])}</div></div>
      <div class="tele-dots">${parts.map((_, k) => `<i class="${k <= st.tele.i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tele-nav"><button class="btn" type="button" data-act="teleprev" ${st.tele.i === 0 ? 'disabled' : ''}>← 上一句</button><button class="btn go" type="button" data-act="telenext">${st.tele.i === n - 1 ? '完成 ✓' : '下一句 →'}</button></div>`;
  }
  function teleStep(d) {
    const n = fullScript(byId(st.tele.id)).length, i = st.tele.i + d;
    if (i >= n) return closeTele();
    if (i >= 0) { st.tele.i = i; drawTele(); }
  }

  // ---------- 動作 ----------
  function addLog(action, x) {
    logs.unshift({ time: new Date().toLocaleString('zh-TW', { hour12: false }), action, teacher: x.teacher, role: x.role, roleName: roleOf(x.role).name, stage: x.stage, stageName: stageOf(x.stage).name, tag: x.title, text: logText(x) });
    set(KEY.logs, logs);
    if (!FORM.url) return;
    const fd = new URLSearchParams(), e = FORM.entry;
    fd.set(e.teacher, x.teacher); fd.set(e.role, roleOf(x.role).name); fd.set(e.stage, stageOf(x.stage).name); fd.set(e.tag, x.title); fd.set(e.text, logText(x)); fd.set(e.action, action);
    fetch(FORM.url, { method: 'POST', mode: 'no-cors', body: fd }).catch(() => {});
  }
  function download(name, mime, content) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + content], { type: mime }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function copyText(txt) {
    const done = () => toast('已複製');
    const fb = () => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('複製失敗，請手動選取'); } ta.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fb); else fb();
  }
  const clearSearch = () => { st.q = ''; $('searchInput').value = ''; };
  function go(view, extra, scrollTop = true) { Object.assign(st, { view }, extra || {}); render(); if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function jumpTo(id) {
    const x = byId(id); clearSearch();
    go('list', { role: x.role, stage: x.stage }, false);
    const el = $('row-' + id); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash');
  }

  function save(e) {
    e.preventDefault();
    const teacher = $('fTeacher').value.trim(), title = $('fTitle').value.trim(), core = $('fCore').value.trim(), example = $('fEx').value.trim(), cta = $('fCta').value.trim(), err = $('formErr');
    if (!teacher || !title || core.length < 6) { err.hidden = false; err.textContent = !teacher ? '請填寫老師姓名' : !title ? '請填寫標題' : '「重點」至少 6 個字'; return; }
    set(KEY.teacher, teacher);
    const base = st.edit ? byId(st.edit) : null;
    const role = base ? base.role : $('fRole').value, stage = base ? base.stage : $('fStage').value, updatedAt = new Date().toLocaleDateString('zh-TW');
    const id = base ? base.id : 'c' + Date.now();
    custom[id] = { id, role, stage, title, core, example, cta, teacher, updatedAt, added: base ? !!base.custom : true };
    addLog(base ? '修改' : '新增', custom[id]);
    set(KEY.custom, custom); toast(base ? '已儲存修改' : '已新增話術');
    st.edit = null; go('list', { role, stage }, false); setTimeout(() => jumpTo(id), 50);
  }

  // ---------- 事件 ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.role) { clearSearch(); return go('list', { role: t.dataset.role, view: st.view === 'map' ? 'map' : 'list' }, false); }
    if (t.dataset.stage) { clearSearch(); return go('list', { stage: t.dataset.stage }, true); }
    if (t.dataset.jump) return jumpTo(t.dataset.jump);
    const id = t.dataset.id;
    switch (t.dataset.act) {
      case 'copy': return copyText(copyLine(byId(id)));
      case 'tele': return openTele(id);
      case 'edit': return go('editor', { edit: id });
      case 'print': return window.print();
      case 'cancel': return go('list', { edit: null });
      case 'teleclose': return closeTele();
      case 'teleprev': return teleStep(-1);
      case 'telenext': return teleStep(1);
      case 'revert': case 'del': {
        const cur = byId(st.edit), label = t.dataset.act === 'del' ? '刪除' : '還原';
        if (!confirm(`確定要${label}這則話術嗎？`)) return;
        addLog(label, cur); delete custom[cur.id]; set(KEY.custom, custom); toast(`已${label}`);
        return go('list', { edit: null });
      }
      case 'csv': {
        const q = v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
        const rows = [['時間', '老師', '操作', '對象', '階段', '標題', '內容'].map(q).join(',')].concat(filteredLogs().map(l => [l.time, l.teacher, l.action, l.roleName, l.stageName, l.tag, l.text].map(q).join(',')));
        return download('招生話術異動紀錄.csv', 'text/csv;charset=utf-8', rows.join('\r\n'));
      }
      case 'json': return download('招生話術異動紀錄.json', 'application/json', JSON.stringify(filteredLogs(), null, 2));
    }
  });
  document.addEventListener('submit', e => { if (e.target.id === 'editForm') save(e); });
  $('searchInput').addEventListener('input', e => { st.q = e.target.value; if (!st.q.trim() && st.view !== 'list') st.view = 'list'; render(); });
  $('fontBtn').addEventListener('click', () => { fontIdx = (fontIdx + 1) % FONTS.length; set(KEY.font, FONTS[fontIdx][0]); renderChrome(); });
  $('mapBtn').addEventListener('click', () => { clearSearch(); go(st.view === 'map' ? 'list' : 'map'); });
  $('logBtn').addEventListener('click', () => { clearSearch(); go(st.view === 'logs' ? 'list' : 'logs'); });
  $('addBtn').addEventListener('click', () => { clearSearch(); go('editor', { edit: null }); });
  document.addEventListener('keydown', e => {
    if (!st.tele) return;
    if (e.key === 'Escape') closeTele();
    else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); teleStep(1); }
    else if (e.key === 'ArrowLeft') teleStep(-1);
  });

  render();
})();
