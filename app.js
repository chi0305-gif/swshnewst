/* 四維高中・暖心招生訪談導航 — 新版 */
(function () {
  'use strict';
  if (!window.SWSH_DATA) { document.getElementById("panelTitle").textContent = "尚未載入話術資料（data.js）"; return; }
  const { STAGES, ROLES, WARM_CUES_BY_STAGE, CORE_SCRIPTS } = window.SWSH_DATA;

  // ---------- 設定 ----------
  // 若要把老師新增／修改的話術同步到 Google 表單，填入表單 formResponse 網址與欄位 id；留空則只存在本機。
  const FORM = { url: '', entry: { teacher: '', role: '', stage: '', tag: '', text: '', action: '' } };
  const KEY = { custom: 'swsh_v2_custom', logs: 'swsh_v2_logs', font: 'swsh_v2_font', teacher: 'swsh_v2_teacher' };

  // ---------- 儲存 ----------
  const mem = {};
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } };
  const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // custom: { [id]: {id, role, stage, tag, text, teacher, updatedAt, added?:true} }
  let custom = get(KEY.custom, {});
  let logs = get(KEY.logs, []);
  const FONTS = [['standard', '標準'], ['large', '大'], ['xlarge', '特大']];
  let fontIdx = Math.max(0, FONTS.findIndex(f => f[0] === get(KEY.font, 'standard')));

  // ---------- 資料組裝 ----------
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const roleOf = id => ROLES.find(r => r.id === id) || ROLES[0];
  const stageOf = id => STAGES.find(s => s.id === id) || STAGES[0];

  // 把一格話術拆成「段落」，方便老師邊講邊看
  function build(stageId, roleId, i) {
    const item = CORE_SCRIPTS[stageId][i];
    const role = roleOf(roleId);
    const sNum = STAGES.findIndex(s => s.id === stageId) + 1;
    const rNum = ROLES.findIndex(r => r.id === roleId) + 1;
    const code = `${sNum}-${rNum}-${i + 1}`;
    const parts = [
      ['開場', role.greeting],
      ['重點', item.core],
      ['舉例', item.example],
      ['接住疑問', role.pain],
      ['我們的做法', role.promise],
      ['下一步', item.cta, true],
      ['收尾', role.ending]
    ];
    const id = `s${sNum}_${rNum}_${i + 1}`;
    return {
      id, code, role: roleId, stage: stageId, idx: i,
      title: item.title, tag: `${code}｜${item.title}`,
      parts, cta: item.cta, pain: role.pain,
      text: parts.map(p => p[1]).join(''),
      teacher: '四維招生中心', builtin: true
    };
  }

  function all() {
    const out = [];
    STAGES.forEach(s => ROLES.forEach(r => CORE_SCRIPTS[s.id].forEach((_, i) => out.push(withCustom(build(s.id, r.id, i))))));
    Object.values(custom).filter(c => c.added).forEach(c => out.push(customToItem(c)));
    return out;
  }
  function customToItem(c) {
    return { id: c.id, code: '自訂', role: c.role, stage: c.stage, title: c.tag, tag: c.tag, parts: [['說法', c.text]], text: c.text, cta: '', teacher: c.teacher, custom: true, updatedAt: c.updatedAt };
  }
  function withCustom(item) {
    const c = custom[item.id];
    if (!c || c.added) return item;
    return Object.assign({}, item, { tag: c.tag, title: c.tag, text: c.text, parts: [['說法', c.text]], teacher: c.teacher, edited: true, updatedAt: c.updatedAt });
  }
  const byId = id => all().find(x => x.id === id);
  const listFor = (role, stage) => all().filter(x => x.role === role && x.stage === stage);

  // ---------- 狀態 ----------
  const st = { role: 'student', stage: 'icebreak', view: 'grid', sel: null, edit: null, q: '', cueHidden: '' };

  // ---------- 畫面 ----------
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function renderNav() {
    $('roleList').innerHTML = ROLES.map(r =>
      `<button class="role" type="button" data-role="${r.id}" aria-pressed="${r.id === st.role}"><span class="ico">${r.icon}</span><span><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></span></button>`).join('');
    $('stageTabs').innerHTML = STAGES.map(s =>
      `<button class="stage" type="button" role="tab" data-stage="${s.id}" aria-selected="${s.id === st.stage}">${esc(s.name)}</button>`).join('');
    $('logCount').textContent = logs.length;
    $('fontLabel').textContent = FONTS[fontIdx][1];
    document.body.dataset.font = FONTS[fontIdx][0];
  }

  function renderHints() {
    const r = roleOf(st.role);
    $('tipBox').innerHTML = `<strong>💡 面對【${esc(r.name)}】心法：</strong>${esc(r.tip)}`;
    const key = `${st.role}_${st.stage}`;
    const cue = $('cueBox');
    if (st.view === 'grid' && st.cueHidden !== key) {
      cue.hidden = false;
      cue.innerHTML = `<span>${esc(WARM_CUES_BY_STAGE[st.stage] || '')}</span><button type="button" data-act="cue">知道了</button>`;
    } else cue.hidden = true;
  }

  function render() {
    renderNav(); renderHints();
    const title = $('panelTitle'), hint = $('panelHint'), body = $('panelBody'), acts = $('panelActions');
    acts.innerHTML = '';
    const r = roleOf(st.role), s = stageOf(st.stage);

    if (st.q.trim()) return renderSearch(title, hint, body);
    if (st.view === 'editor') return renderEditor(title, hint, body);
    if (st.view === 'logs') return renderLogs(title, hint, body);
    if (st.view === 'detail') return renderDetail(title, hint, body, r, s);

    const list = listFor(st.role, st.stage);
    title.textContent = `${r.icon} ${r.name} ＞ ${s.name}`;
    hint.textContent = `共 ${list.length} 個說法方向，點選任一格查看約 1 分鐘的量身說法`;
    body.innerHTML = `<div class="grid">${list.map((x, n) =>
      `<button class="card" type="button" data-open="${x.id}">${x.custom ? '<span class="mine">自訂</span>' : x.edited ? '<span class="mine">已修改</span>' : ''}<span class="num">說法 ${n + 1}</span><span class="t">${esc(x.title)}</span><span class="go">查看說法 →</span></button>`).join('')}</div>`;
  }

  function renderSearch(title, hint, body) {
    const q = st.q.trim().toLowerCase();
    const hits = all().filter(x => (x.tag + x.text).toLowerCase().includes(q));
    title.textContent = `🔍 搜尋「${st.q.trim()}」`;
    hint.textContent = `找到 ${hits.length} 組；點選可跳到該說法`;
    const shown = hits.slice(0, 60);
    body.innerHTML = shown.length ? `<div class="grid">${shown.map(x =>
      `<button class="card" type="button" data-open="${x.id}" data-jump="1"><span class="num">${esc(roleOf(x.role).icon)} ${esc(roleOf(x.role).name)}・${esc(stageOf(x.stage).name.replace(/^\d+\.\s*/, ''))}</span><span class="t">${esc(x.tag)}</span><span class="go">查看說法 →</span></button>`).join('')}</div>${hits.length > 60 ? `<p class="empty">僅顯示前 60 組，請再縮小關鍵字</p>` : ''}`
      : `<p class="empty">找不到符合的說法，換個關鍵字試試</p>`;
  }

  function renderDetail(title, hint, body, r, s) {
    const x = byId(st.sel);
    if (!x) { st.view = 'grid'; return render(); }
    const list = listFor(x.role, x.stage), pos = list.findIndex(i => i.id === x.id);
    title.textContent = `${r.icon} ${r.name} ＞ ${s.name}`;
    hint.textContent = `約 ${x.text.length} 字・最近編輯：${x.teacher || '四維招生中心'}${x.updatedAt ? '（' + x.updatedAt + '）' : ''}`;
    const paras = x.parts.map(p => `<p><span class="lab ${p[2] ? 'hot' : ''}">${esc(p[0])}</span>${esc(p[1])}</p>`).join('');
    body.innerHTML = `
      <div class="bar">
        <div class="grp"><button class="btn" type="button" data-act="back">← 回選單</button><span class="tag">${esc(x.tag)}</span></div>
        <div class="grp">
          <button class="btn" type="button" data-act="copy">📋 複製這段話</button>
          <button class="btn" type="button" data-act="edit">✎ 修改</button>
        </div>
      </div>
      <div class="script" id="scriptBox">${paras}</div>
      ${x.cta || x.pain ? `<div class="guide">
        ${x.pain ? `<div><strong>接住疑問：</strong>${esc(x.pain)}</div>` : ''}
        ${x.cta ? `<div><strong>具體下一步：</strong>${esc(x.cta)}</div>` : ''}
        <div><strong>溫馨提醒：</strong>${esc((WARM_CUES_BY_STAGE[x.stage] || '').replace(/^💛\s*溫暖提示：/, ''))}</div>
      </div>` : ''}
      <div class="pager">
        <button class="btn" type="button" data-act="prev" ${pos <= 0 ? 'disabled' : ''}>← 上一個</button>
        <span class="hint">${pos + 1} / ${list.length}</span>
        <button class="btn" type="button" data-act="next" ${pos >= list.length - 1 ? 'disabled' : ''}>下一個 →</button>
      </div>`;
  }

  function renderEditor(title, hint, body) {
    const x = st.edit ? byId(st.edit) : null;
    title.textContent = x ? '✎ 修改說法' : '＋ 新增實戰話術';
    hint.textContent = '儲存後只存在這台裝置，並寫入異動紀錄；可到「紀錄」匯出';
    const roleOpts = ROLES.map(r => `<option value="${r.id}" ${(x ? x.role : st.role) === r.id ? 'selected' : ''}>${r.icon} ${esc(r.name)}</option>`).join('');
    const stageOpts = STAGES.map(s => `<option value="${s.id}" ${(x ? x.stage : st.stage) === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
    body.innerHTML = `<form class="form" id="editForm" novalidate>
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
      </div></form>`;
  }

  function filteredLogs() {
    const t = ($('logTeacher') || {}).value || '', a = ($('logAction') || {}).value || '', q = (($('logQ') || {}).value || '').toLowerCase();
    return logs.filter(l => (!t || l.teacher === t) && (!a || l.action === a) && (!q || (l.tag + l.text).toLowerCase().includes(q)));
  }
  function renderLogs(title, hint, body) {
    title.textContent = '📋 異動紀錄';
    hint.textContent = `共 ${logs.length} 筆，可匯出 CSV / JSON`;
    const teachers = [...new Set(logs.map(l => l.teacher).filter(Boolean))];
    body.innerHTML = `
      <div class="bar"><button class="btn" type="button" data-act="back">← 返回</button>
        <div class="grp"><button class="btn" type="button" data-act="csv">匯出 CSV</button><button class="btn" type="button" data-act="json">匯出 JSON</button></div></div>
      <div class="logbar">
        <select id="logTeacher"><option value="">全部老師</option>${teachers.map(t => `<option>${esc(t)}</option>`).join('')}</select>
        <select id="logAction"><option value="">全部操作</option><option>新增</option><option>修改</option><option>還原</option><option>刪除</option></select>
        <input id="logQ" type="search" placeholder="搜尋標題或內容">
      </div><div id="logList"></div>`;
    ['logTeacher', 'logAction', 'logQ'].forEach(id => $(id).addEventListener('input', drawLogList));
    drawLogList();
  }
  function drawLogList() {
    const l = filteredLogs();
    $('logList').innerHTML = l.length ? l.map(x => `<div class="log"><div class="log-top"><span class="pill t">${esc(x.teacher || '未署名')}</span><span class="pill a">${esc(x.action)}</span><span class="pill">${esc(x.roleName)}・${esc(x.stageName)}</span><span>${esc(x.time)}</span></div><b>${esc(x.tag)}</b><div>${esc(x.text.length > 120 ? x.text.slice(0, 120) + '…' : x.text)}</div></div>`).join('') : '<p class="empty">目前沒有紀錄</p>';
  }

  // ---------- 動作 ----------
  function addLog(action, x) {
    logs.unshift({ time: new Date().toLocaleString('zh-TW', { hour12: false }), action, teacher: x.teacher, role: x.role, roleName: roleOf(x.role).name, stage: x.stage, stageName: stageOf(x.stage).name, tag: x.tag, text: x.text });
    set(KEY.logs, logs);
    sendToForm(action, x);
  }
  function sendToForm(action, x) {
    if (!FORM.url) return;
    const fd = new URLSearchParams();
    const e = FORM.entry;
    fd.set(e.teacher, x.teacher); fd.set(e.role, roleOf(x.role).name); fd.set(e.stage, stageOf(x.stage).name);
    fd.set(e.tag, x.tag); fd.set(e.text, x.text); fd.set(e.action, action);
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
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
    else fallback();
    function fallback() {
      const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('複製失敗，請手動選取文字'); } ta.remove();
    }
  }

  function go(view, extra) { Object.assign(st, { view }, extra || {}); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function save(e) {
    e.preventDefault();
    const teacher = $('fTeacher').value.trim(), tag = $('fTag').value.trim(), text = $('fText').value.trim();
    const err = $('formErr');
    if (!teacher || !tag || text.length < 10) {
      err.hidden = false; err.textContent = !teacher ? '請填寫老師姓名' : !tag ? '請填寫標題' : '說法內容至少 10 個字';
      return;
    }
    set(KEY.teacher, teacher);
    const base = st.edit ? byId(st.edit) : null;
    const role = base ? base.role : $('fRole').value, stage = base ? base.stage : $('fStage').value;
    const updatedAt = new Date().toLocaleDateString('zh-TW');
    if (base) {
      custom[base.id] = { id: base.id, role, stage, tag, text, teacher, updatedAt, added: !!base.custom };
      addLog('修改', custom[base.id]);
    } else {
      const id = 'c' + Date.now();
      custom[id] = { id, role, stage, tag, text, teacher, updatedAt, added: true };
      addLog('新增', custom[id]);
      st.role = role; st.stage = stage;
    }
    set(KEY.custom, custom);
    toast(base ? '已儲存修改' : '已新增話術');
    st.edit = null; st.q = ''; $('searchInput').value = '';
    base ? go('detail', { sel: base.id }) : go('grid');
  }

  // ---------- 事件 ----------
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.role) { Object.assign(st, { role: t.dataset.role, view: 'grid', sel: null, q: '' }); $('searchInput').value = ''; return render(); }
    if (t.dataset.stage) { Object.assign(st, { stage: t.dataset.stage, view: 'grid', sel: null, q: '' }); $('searchInput').value = ''; return render(); }
    if (t.dataset.open) {
      const x = byId(t.dataset.open);
      if (t.dataset.jump) { st.q = ''; $('searchInput').value = ''; st.role = x.role; st.stage = x.stage; }
      return go('detail', { sel: t.dataset.open });
    }
    const x = st.sel ? byId(st.sel) : null;
    switch (t.dataset.act) {
      case 'cue': st.cueHidden = `${st.role}_${st.stage}`; return renderHints();
      case 'back': return go('grid', { sel: null });
      case 'copy': return copyText(x.text);
      case 'edit': return go('editor', { edit: x.id });
      case 'cancel': return go(st.edit ? 'detail' : 'grid', { edit: null });
      case 'prev': case 'next': {
        const list = listFor(x.role, x.stage), i = list.findIndex(v => v.id === x.id) + (t.dataset.act === 'next' ? 1 : -1);
        return list[i] && go('detail', { sel: list[i].id });
      }
      case 'revert': case 'del': {
        const cur = byId(st.edit), label = t.dataset.act === 'del' ? '刪除' : '還原';
        if (!confirm(`確定要${label}這則話術嗎？`)) return;
        addLog(label, cur); delete custom[cur.id]; set(KEY.custom, custom);
        toast(`已${label}`); return t.dataset.act === 'del' ? go('grid', { edit: null, sel: null }) : go('detail', { edit: null, sel: cur.id });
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
  $('searchInput').addEventListener('input', e => { st.q = e.target.value; if (!st.q.trim() && st.view !== 'grid') st.view = 'grid'; render(); });
  $('fontBtn').addEventListener('click', () => { fontIdx = (fontIdx + 1) % FONTS.length; set(KEY.font, FONTS[fontIdx][0]); renderNav(); });
  $('logBtn').addEventListener('click', () => { st.q = ''; $('searchInput').value = ''; go(st.view === 'logs' ? 'grid' : 'logs'); });
  $('addBtn').addEventListener('click', () => { st.q = ''; $('searchInput').value = ''; go('editor', { edit: null }); });
  document.addEventListener('keydown', e => {
    if (st.view !== 'detail' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') document.querySelector('[data-act="prev"]:not([disabled])')?.click();
    if (e.key === 'ArrowRight') document.querySelector('[data-act="next"]:not([disabled])')?.click();
    if (e.key === 'Escape') go('grid', { sel: null });
  });

  render();
})();
