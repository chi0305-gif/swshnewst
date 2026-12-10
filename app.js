/* 四維高中・暖心招生訪談導航 — 新版 */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  if (!window.SWSH_DATA) { $('panelBody').innerHTML = '<p class="empty">尚未載入話術資料（data.js）</p>'; return; }
  const { STAGES, ROLES, WARM_CUES_BY_STAGE, CORE_SCRIPTS } = window.SWSH_DATA;

  // 若要把老師新增／修改的話術同步到 Google 表單，填入表單 formResponse 網址與欄位 id；留空則只存在本機。
  const FORM = { url: '', entry: { teacher: '', role: '', stage: '', tag: '', text: '', action: '' } };
  const KEY = { custom: 'swsh_v2_custom', logs: 'swsh_v2_logs', font: 'swsh_v2_font', teacher: 'swsh_v2_teacher' };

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

  // ---------- 資料 ----------
  function build(stageId, roleId, i) {
    const item = CORE_SCRIPTS[stageId][i], role = roleOf(roleId);
    const sNum = STAGES.findIndex(s => s.id === stageId) + 1, rNum = ROLES.findIndex(r => r.id === roleId) + 1;
    const code = `${sNum}-${rNum}-${i + 1}`;
    const parts = [
      ['開場', role.greeting], ['重點', item.core], ['舉例', item.example], ['接住疑問', role.pain],
      ['我們的做法', role.promise], ['下一步', item.cta, true], ['收尾', role.ending]
    ];
    return { id: `s${sNum}_${rNum}_${i + 1}`, code, role: roleId, stage: stageId, title: item.title, tag: `${code}｜${item.title}`, parts, cta: item.cta, pain: role.pain, text: parts.map(p => p[1]).join(''), teacher: '四維招生中心', builtin: true };
  }
  function withCustom(item) {
    const c = custom[item.id];
    if (!c || c.added) return item;
    return Object.assign({}, item, { tag: c.tag, title: c.tag, text: c.text, parts: [['說法', c.text]], teacher: c.teacher, edited: true, updatedAt: c.updatedAt });
  }
  const customItem = c => ({ id: c.id, code: '自訂', role: c.role, stage: c.stage, title: c.tag, tag: c.tag, parts: [['說法', c.text]], text: c.text, cta: '', pain: '', teacher: c.teacher, custom: true, updatedAt: c.updatedAt });
  function all() {
    const out = [];
    STAGES.forEach(s => ROLES.forEach(r => CORE_SCRIPTS[s.id].forEach((_, i) => out.push(withCustom(build(s.id, r.id, i))))));
    Object.values(custom).filter(c => c.added).forEach(c => out.push(customItem(c)));
    return out;
  }
  const byId = id => all().find(x => x.id === id);
  const listFor = (role, stage) => all().filter(x => x.role === role && x.stage === stage);

  const st = { role: 'student', stage: 'icebreak', view: 'read', sel: null, edit: null, q: '', tele: null };

  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  // ---------- 畫面 ----------
  function renderChrome() {
    const r = roleOf(st.role);
    $('roleList').innerHTML = ROLES.map(x =>
      `<button class="person" type="button" data-role="${x.id}" aria-pressed="${x.id === st.role}"><span class="av">${x.icon}</span><span><b>${esc(x.name)}</b><small>${esc(x.sub)}</small></span></button>`).join('');
    $('tipBox').innerHTML = `<strong>面對${esc(r.name)}的心法：</strong>${esc(r.tip)}`;
    const cur = STAGES.findIndex(s => s.id === st.stage);
    $('stageTabs').innerHTML = STAGES.map((s, i) =>
      `<li class="${i < cur ? 'done' : i === cur ? 'on' : ''}"><button class="stop" type="button" data-stage="${s.id}" ${i === cur ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span><span class="l">${esc(stageShort(s))}</span></button></li>`).join('');
    $('cueBox').textContent = (WARM_CUES_BY_STAGE[st.stage] || '').replace(/^💛\s*/, '💛 ');
    $('logCount').textContent = logs.length;
    $('fontLabel').textContent = FONTS[fontIdx][1];
    document.body.dataset.font = FONTS[fontIdx][0];
    const active = $('stageTabs').querySelector('.on');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function render() {
    renderChrome();
    const body = $('panelBody');
    if (st.q.trim()) return renderSearch(body);
    if (st.view === 'editor') return renderEditor(body);
    if (st.view === 'logs') return renderLogs(body);
    renderRead(body);
  }

  function renderRead(body) {
    const list = listFor(st.role, st.stage);
    if (!st.sel || !list.some(x => x.id === st.sel)) st.sel = list[0] && list[0].id;
    const x = list.find(i => i.id === st.sel), pos = list.indexOf(x), r = roleOf(st.role), s = stageOf(st.stage);
    body.innerHTML = `<div class="split">
      <nav class="slots" aria-label="說法清單"><h2>${r.icon} ${esc(r.name)}・${esc(stageShort(s))}</h2>
        ${list.map((it, n) => `<button class="slot" type="button" data-open="${it.id}" aria-current="${it.id === st.sel}"><span class="no">${n + 1}</span><span class="tt">${esc(it.title)}${it.custom ? '<span class="badge">自訂</span>' : it.edited ? '<span class="badge">已改</span>' : ''}</span></button>`).join('')}
      </nav>
      <article class="reader">
        <div class="reader-head">
          <div><div class="code">${esc(x.code)}</div><h2>${esc(x.title)}</h2><p>約 ${x.text.length} 字・最近編輯：${esc(x.teacher || '四維招生中心')}${x.updatedAt ? '（' + esc(x.updatedAt) + '）' : ''}</p></div>
          <div class="acts">
            <button class="btn go" type="button" data-act="tele">▶ 逐句提詞</button>
            <button class="btn" type="button" data-act="copy">複製全文</button>
            <button class="btn" type="button" data-act="edit">修改</button>
          </div>
        </div>
        <ol class="flow" id="scriptBox">${x.parts.map(p => `<li class="${p[2] ? 'hot' : ''}"><span class="lab">${esc(p[0])}</span>${esc(p[1])}</li>`).join('')}</ol>
        ${x.cta ? `<div class="next"><div><strong>具體下一步：</strong>${esc(x.cta)}</div><div><strong>提醒：</strong>${esc((WARM_CUES_BY_STAGE[x.stage] || '').replace(/^💛\s*溫暖提示：/, ''))}</div></div>` : ''}
        <div class="pager">
          <button class="btn" type="button" data-act="prev" ${pos <= 0 ? 'disabled' : ''}>← 上一則</button>
          <span>第 ${pos + 1} 則 / 共 ${list.length} 則</span>
          <button class="btn" type="button" data-act="next" ${pos >= list.length - 1 ? 'disabled' : ''}>下一則 →</button>
        </div>
      </article></div>`;
  }

  function renderSearch(body) {
    const q = st.q.trim().toLowerCase(), hits = all().filter(x => (x.tag + x.text).toLowerCase().includes(q));
    body.innerHTML = `<div class="sheet"><h2>搜尋「${esc(st.q.trim())}」</h2><p class="sub">找到 ${hits.length} 組，點選可直接跳到該說法${hits.length > 60 ? '（僅顯示前 60 組）' : ''}</p>
      ${hits.length ? `<div class="hits">${hits.slice(0, 60).map(x => `<button class="hit" type="button" data-open="${x.id}" data-jump="1"><small>${esc(roleOf(x.role).icon)} ${esc(roleOf(x.role).name)}・${esc(stageShort(stageOf(x.stage)))}</small><b>${esc(x.tag)}</b></button>`).join('')}</div>` : '<p class="empty">找不到符合的說法，換個關鍵字試試</p>'}</div>`;
  }

  function renderEditor(body) {
    const x = st.edit ? byId(st.edit) : null;
    const roleOpts = ROLES.map(r => `<option value="${r.id}" ${(x ? x.role : st.role) === r.id ? 'selected' : ''}>${r.icon} ${esc(r.name)}</option>`).join('');
    const stageOpts = STAGES.map(s => `<option value="${s.id}" ${(x ? x.stage : st.stage) === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
    body.innerHTML = `<div class="sheet"><h2>${x ? '修改說法' : '新增實戰話術'}</h2><p class="sub">儲存後只存在這台裝置，並寫入異動紀錄，可到「紀錄」匯出。</p>
      <form class="form" id="editForm" novalidate>
      <div class="err" id="formErr" hidden></div>
      <div class="row2">
        <label>老師姓名<input id="fTeacher" value="${esc(get(KEY.teacher, ''))}" placeholder="例如：王老師"></label>
        <label>標題<input id="fTag" value="${esc(x ? x.tag : '')}" placeholder="例如：想讀大學與探索科系"></label>
      </div>
      <div class="row2">
        <label>訪談對象<select id="fRole" ${x && x.builtin ? 'disabled' : ''}>${roleOpts}</select></label>
        <label>訪談階段<select id="fStage" ${x && x.builtin ? 'disabled' : ''}>${stageOpts}</select></label>
      </div>
      <label>說法內容<textarea id="fText" placeholder="請輸入約 1 分鐘的完整說法">${esc(x ? x.text : '')}</textarea></label>
      <div class="foot">
        ${x && x.edited ? '<button type="button" class="btn danger" data-act="revert">還原成原版</button>' : ''}
        ${x && x.custom ? '<button type="button" class="btn danger" data-act="del">刪除</button>' : ''}
        <button type="button" class="btn" data-act="cancel">取消</button>
        <button type="submit" class="btn ok">儲存</button>
      </div></form></div>`;
  }

  function filteredLogs() {
    const t = ($('logTeacher') || {}).value || '', a = ($('logAction') || {}).value || '', q = (($('logQ') || {}).value || '').toLowerCase();
    return logs.filter(l => (!t || l.teacher === t) && (!a || l.action === a) && (!q || (l.tag + l.text).toLowerCase().includes(q)));
  }
  function renderLogs(body) {
    const teachers = [...new Set(logs.map(l => l.teacher).filter(Boolean))];
    body.innerHTML = `<div class="sheet"><h2>異動紀錄</h2><p class="sub">共 ${logs.length} 筆，可匯出 CSV / JSON。</p>
      <div class="acts"><button class="btn" type="button" data-act="cancel">← 返回</button><button class="btn" type="button" data-act="csv">匯出 CSV</button><button class="btn" type="button" data-act="json">匯出 JSON</button></div>
      <div class="logbar">
        <select id="logTeacher"><option value="">全部老師</option>${teachers.map(t => `<option>${esc(t)}</option>`).join('')}</select>
        <select id="logAction"><option value="">全部操作</option><option>新增</option><option>修改</option><option>還原</option><option>刪除</option></select>
        <input id="logQ" type="search" placeholder="搜尋標題或內容"></div><div id="logList"></div></div>`;
    ['logTeacher', 'logAction', 'logQ'].forEach(id => $(id).addEventListener('input', drawLogList));
    drawLogList();
  }
  function drawLogList() {
    const l = filteredLogs();
    $('logList').innerHTML = l.length ? l.map(x => `<div class="log"><div class="log-top"><span class="pill t">${esc(x.teacher || '未署名')}</span><span class="pill a">${esc(x.action)}</span><span class="pill">${esc(x.roleName)}・${esc(x.stageName)}</span><span>${esc(x.time)}</span></div><b>${esc(x.tag)}</b><div>${esc(x.text.length > 120 ? x.text.slice(0, 120) + '…' : x.text)}</div></div>`).join('') : '<p class="empty">目前沒有紀錄</p>';
  }

  // ---------- 逐句提詞 ----------
  function openTele() {
    const x = byId(st.sel); if (!x) return;
    st.tele = { id: x.id, i: 0 }; drawTele(); $('tele').hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeTele() { st.tele = null; $('tele').hidden = true; document.body.style.overflow = ''; }
  function drawTele() {
    const x = byId(st.tele.id), p = x.parts[st.tele.i], n = x.parts.length;
    $('tele').innerHTML = `<div class="tele-top"><span>${esc(roleOf(x.role).icon)} ${esc(roleOf(x.role).name)}・${esc(x.tag)}</span><button class="btn" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)" type="button" data-act="teleclose">✕ 離開（Esc）</button></div>
      <div class="tele-body"><div class="tele-lab">${esc(p[0])}　${st.tele.i + 1} / ${n}</div><div class="tele-txt">${esc(p[1])}</div></div>
      <div class="tele-dots">${x.parts.map((_, k) => `<i class="${k <= st.tele.i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="tele-nav"><button class="btn" type="button" data-act="teleprev" ${st.tele.i === 0 ? 'disabled' : ''}>← 上一句</button><button class="btn go" type="button" data-act="telenext">${st.tele.i === n - 1 ? '完成 ✓' : '下一句 →'}</button></div>`;
  }
  function teleStep(d) {
    const n = byId(st.tele.id).parts.length, i = st.tele.i + d;
    if (i >= n) return closeTele();
    if (i >= 0) { st.tele.i = i; drawTele(); }
  }

  // ---------- 動作 ----------
  function addLog(action, x) {
    logs.unshift({ time: new Date().toLocaleString('zh-TW', { hour12: false }), action, teacher: x.teacher, role: x.role, roleName: roleOf(x.role).name, stage: x.stage, stageName: stageOf(x.stage).name, tag: x.tag, text: x.text });
    set(KEY.logs, logs);
    if (!FORM.url) return;
    const fd = new URLSearchParams(), e = FORM.entry;
    fd.set(e.teacher, x.teacher); fd.set(e.role, roleOf(x.role).name); fd.set(e.stage, stageOf(x.stage).name); fd.set(e.tag, x.tag); fd.set(e.text, x.text); fd.set(e.action, action);
    fetch(FORM.url, { method: 'POST', mode: 'no-cors', body: fd }).catch(() => {});
  }
  function download(name, mime, content) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + content], { type: mime }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function copyText(txt) {
    const done = () => toast('已複製，可直接貼到訊息或講稿');
    const fallback = () => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('複製失敗，請手動選取文字'); } ta.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  }
  const clearSearch = () => { st.q = ''; $('searchInput').value = ''; };
  function go(view, extra) { Object.assign(st, { view }, extra || {}); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function save(e) {
    e.preventDefault();
    const teacher = $('fTeacher').value.trim(), tag = $('fTag').value.trim(), text = $('fText').value.trim(), err = $('formErr');
    if (!teacher || !tag || text.length < 10) { err.hidden = false; err.textContent = !teacher ? '請填寫老師姓名' : !tag ? '請填寫標題' : '說法內容至少 10 個字'; return; }
    set(KEY.teacher, teacher);
    const base = st.edit ? byId(st.edit) : null;
    const role = base ? base.role : $('fRole').value, stage = base ? base.stage : $('fStage').value, updatedAt = new Date().toLocaleDateString('zh-TW');
    let id;
    if (base) { id = base.id; custom[id] = { id, role, stage, tag, text, teacher, updatedAt, added: !!base.custom }; addLog('修改', custom[id]); }
    else { id = 'c' + Date.now(); custom[id] = { id, role, stage, tag, text, teacher, updatedAt, added: true }; addLog('新增', custom[id]); }
    set(KEY.custom, custom);
    toast(base ? '已儲存修改' : '已新增話術');
    go('read', { edit: null, sel: id, role, stage });
  }

  // ---------- 事件 ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.role) { clearSearch(); return go('read', { role: t.dataset.role, sel: null }); }
    if (t.dataset.stage) { clearSearch(); return go('read', { stage: t.dataset.stage, sel: null }); }
    if (t.dataset.open) {
      const x = byId(t.dataset.open);
      if (t.dataset.jump) { clearSearch(); return go('read', { sel: x.id, role: x.role, stage: x.stage }); }
      st.sel = x.id; return render();
    }
    const x = st.sel ? byId(st.sel) : null;
    switch (t.dataset.act) {
      case 'tele': return openTele();
      case 'teleclose': return closeTele();
      case 'teleprev': return teleStep(-1);
      case 'telenext': return teleStep(1);
      case 'copy': return copyText(x.text);
      case 'edit': return go('editor', { edit: x.id });
      case 'cancel': return go('read', { edit: null });
      case 'prev': case 'next': {
        const list = listFor(x.role, x.stage), n = list[list.findIndex(v => v.id === x.id) + (t.dataset.act === 'next' ? 1 : -1)];
        return n && go('read', { sel: n.id });
      }
      case 'revert': case 'del': {
        const cur = byId(st.edit), label = t.dataset.act === 'del' ? '刪除' : '還原';
        if (!confirm(`確定要${label}這則話術嗎？`)) return;
        addLog(label, cur); delete custom[cur.id]; set(KEY.custom, custom); toast(`已${label}`);
        return go('read', { edit: null, sel: t.dataset.act === 'del' ? null : cur.id });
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
  $('searchInput').addEventListener('input', e => { st.q = e.target.value; if (!st.q.trim() && st.view !== 'read') st.view = 'read'; render(); });
  $('fontBtn').addEventListener('click', () => { fontIdx = (fontIdx + 1) % FONTS.length; set(KEY.font, FONTS[fontIdx][0]); renderChrome(); });
  $('logBtn').addEventListener('click', () => { clearSearch(); go(st.view === 'logs' ? 'read' : 'logs'); });
  $('addBtn').addEventListener('click', () => { clearSearch(); go('editor', { edit: null }); });
  document.addEventListener('keydown', e => {
    if (st.tele) {
      if (e.key === 'Escape') closeTele();
      else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); teleStep(1); }
      else if (e.key === 'ArrowLeft') teleStep(-1);
      return;
    }
    if (st.view !== 'read' || st.q || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') document.querySelector('[data-act="prev"]:not([disabled])')?.click();
    if (e.key === 'ArrowRight') document.querySelector('[data-act="next"]:not([disabled])')?.click();
  });

  render();
})();
