/* TaCare · prototipo conectado.
   JavaScript puro. El estado vive en localStorage (clave "tacare.v1") y el evento
   "storage" mantiene sincronizadas dos pestañas del mismo navegador. */
(() => {
  'use strict';

  /* ---------- Utilidades ---------- */
  const KEY = 'tacare.v1';
  const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => isoDate(new Date());
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const uid = (p) => p + Math.random().toString(36).slice(2, 8);
  const fmtDay = (s) => { const [, m, d] = s.split('-').map(Number); return { d, mon: MONTHS[m - 1] }; };
  const mmss = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };

  const ICONS = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    swap: '<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>'
  };
  const ic = (n, s = 18, w = 2) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  const pillArt = () => `<svg class="pill-art" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="pc"><rect x="10" y="18" width="80" height="64" rx="24"/></clipPath></defs><g transform="rotate(-18 50 50)"><rect x="10" y="18" width="80" height="64" rx="24" fill="#fff"/><g clip-path="url(#pc)"><path d="M10 18h40v64H10z" fill="#e3efe9"/></g><rect x="10" y="18" width="80" height="64" rx="24" fill="none" stroke="#17323a" stroke-width="5"/><path d="M50 18v64" stroke="#17323a" stroke-width="4"/></g></svg>`;

  // QR de mentira, determinista, con los tres cuadros de posición.
  function fakeQR(seed) {
    const n = 21; let h = seed * 9301 + 49297; const rnd = () => ((h = (h * 9301 + 49297) % 233280) / 233280);
    const finder = (x, y) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
    let r = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let on;
      if (finder(x, y)) {
        const fx = x < 7 ? x : x - (n - 7);
        const fy = y < 7 ? y : y - (n - 7);
        const ring = Math.max(Math.abs(fx - 3), Math.abs(fy - 3));
        on = ring !== 2;
      } else on = rnd() > .52;
      if (on) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg class="qr" viewBox="-1 -1 ${n + 2} ${n + 2}" fill="currentColor" shape-rendering="crispEdges" role="img" aria-label="Código QR de demostración">${r}</svg>`;
  }

  /* ---------- Estado ---------- */
  function seed() {
    const d = new Date(); d.setDate(d.getDate() + 1);
    return {
      v: 1, linked: true, planLoaded: true, eid: 0, events: [],
      meds: [
        { id: 'm1', name: 'Enalapril', dose: '10 mg · 1 comprimido', time: '10:00', notes: 'Tomar con un vaso de agua después del desayuno.', img: null, takenOn: null, takenTime: null },
        { id: 'm2', name: 'Metformina', dose: '850 mg · 1 comprimido', time: '20:30', notes: 'Tomar durante la cena.', img: null, takenOn: null, takenTime: null }
      ],
      appts: [{ id: 'a1', date: isoDate(d), time: '11:30', title: 'Revisión de seguimiento', place: 'Centro de Salud Norte · Consulta 4' }],
      call: { status: 'idle', startedAt: 0, answeredAt: 0 }
    };
  }
  function load() {
    try { const r = localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); if (o && o.v === 1) return o; } } catch (e) { /* sin storage: seguimos en memoria */ }
    return seed();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* cuota o modo privado */ } }
  let S = load();
  let seen = S.eid;
  function pushEvent(to, text) { S.eid += 1; S.events.push({ id: S.eid, to, text }); S.events = S.events.slice(-20); }
  function commit(fn) { fn(S); save(); renderAll(); }
  window.addEventListener('storage', (e) => { if (e.key === KEY) { S = load(); renderAll(); } });

  const byTime = (a, b) => a.time.localeCompare(b.time);
  const isTaken = (m) => m.takenOn === today();
  const sortedMeds = () => [...S.meds].sort(byTime);

  /* ---------- Vistas de las dos apps ---------- */
  function greeting() { const h = new Date().getHours(); return h < 12 ? 'BUENOS DÍAS' : h < 20 ? 'BUENAS TARDES' : 'BUENAS NOCHES'; }
  function topBar(role) {
    const right = role === 'patient'
      ? `<span class="pill-badge"><i class="dot ${S.linked ? 'dot-green' : 'dot-grey'}"></i>${ic('link', 11)}${S.linked ? 'Vinculada' : 'Sin vincular'}</span>`
      : `<span class="pill-badge">${ic('user', 11)}Cuidador</span>`;
    return `<div class="app-top"><div class="brand"><span class="brand-mark">${ic('heart', 15)}</span>TaCare</div>${right}</div>`;
  }

  function patientHTML() {
    const meds = sortedMeds();
    const pend = meds.filter((m) => !isTaken(m));
    const next = pend[0];
    const shown = next || [...meds].reverse().find(isTaken);
    const c = S.call;
    let sos;
    if (c.status === 'calling') sos = `<button class="sos calling" data-action="hangup" aria-label="Cancelar llamada a Marcos">${ic('phone', 22)}<span>Llamando…</span></button>`;
    else if (c.status === 'active') sos = `<button class="sos" data-action="hangup" aria-label="Colgar">${ic('phone', 22)}<span>En llamada<br><b data-timer>${mmss(Date.now() - c.answeredAt)}</b></span></button>`;
    else sos = `<button class="sos ${S.linked ? '' : 'off'}" data-action="call" aria-label="Llamar a Marcos">${ic('phone', 22)}<span>Llamar a<br>Marcos</span></button>`;

    let card;
    if (!shown) {
      card = `<section class="card med-card"><div class="head"><div><p class="label">PRÓXIMA MEDICACIÓN</p><h3 class="med-title">Sin tomas programadas</h3><p class="med-dose">Marcos puede añadirlas desde su panel.</p></div>${pillArt()}</div></section>`;
    } else {
      const done = !next;
      const art = shown.img ? `<img class="pill-photo" src="${esc(shown.img)}" alt="Foto de ${esc(shown.name)}">` : pillArt();
      const btn = done
        ? `<button class="take-btn done" disabled><span class="circ">${ic('check', 20, 2.5)}</span><span><b>MEDICACIÓN TOMADA</b><small>${S.linked ? 'Marcos ya fue avisado' : 'Registrada en tu teléfono'}</small></span></button>`
        : `<button class="take-btn" data-action="take"><span class="circ">${ic('pill', 20)}</span><span><b>¡HE TOMADO LA PASTILLA!</b><small>Toca aquí para confirmar</small></span></button>`;
      card = `<section class="card med-card"><div class="head"><div><p class="label">${done ? 'MEDICACIÓN CONFIRMADA' : 'PRÓXIMA MEDICACIÓN'}</p><h3 class="med-title">${esc(shown.name)} · ${esc(shown.time)}</h3><p class="med-dose">${esc(shown.dose)}</p></div>${art}</div>${btn}${shown.notes ? `<p class="hint">${ic('pulse', 13, 1.8)}${esc(shown.notes)}</p>` : ''}</section>`;
    }

    const appt = nextAppt();
    const apptHTML = appt
      ? `<button class="appt-card" data-action="open-appts"><span class="icon-tile">${ic('calendar', 17)}</span><span class="grow"><small>Próxima cita</small><strong>${fmtDay(appt.date).d} ${fmtDay(appt.date).mon} · ${esc(appt.time)}</strong><small>${esc(appt.title)}</small></span>${ic('chevron', 16)}</button>`
      : `<div class="appt-card"><span class="icon-tile">${ic('calendar', 17)}</span><span class="grow"><small>Próxima cita</small><strong>Sin citas próximas</strong></span></div>`;

    return `${topBar('patient')}
      <div class="hello-row"><div><p class="eyebrow">${greeting()}</p><h2 class="hello">Hola, Elena</h2><p class="sub">${!S.meds.length ? 'Hoy no tienes tomas.' : next ? 'Es hora de cuidarte.' : 'Todo al día. Muy bien.'}</p></div>${sos}</div>
      ${card}${apptHTML}
      <div class="scan-links">
        <button class="link-btn" data-action="open-scan" data-kind="link">${ic('camera', 16)}Escanear QR de vinculación</button>
        <button class="link-btn" data-action="open-scan" data-kind="plan">${ic('doc', 16)}Escanear QR para el Plan y receta médica</button>
      </div>`;
  }

  function caregiverHTML() {
    const meds = sortedMeds();
    const taken = meds.filter(isTaken).length;
    const pend = meds.filter((m) => !isTaken(m));
    const head = `${topBar('caregiver')}
      <div class="hello-row"><div><p class="eyebrow navy">PANEL DE SEGUIMIENTO</p><h2 class="hello">Hola, Marcos.</h2><p class="sub">${S.linked ? 'Así va el día de Elena.' : 'Aún no estás vinculado.'}</p></div><button class="menu-btn" data-action="open-menu" aria-label="Opciones">${ic('menu', 17)}</button></div>`;
    if (!S.linked) {
      return `${head}<section class="card qr-card">${fakeQR(7)}<h3>Muestra este código a Elena</h3><p>Ella lo escanea desde su teléfono y quedáis vinculados, sin correo ni contraseña.</p></section>`;
    }
    const status = !meds.length
      ? `<div class="card status"><span class="icon-tile">${ic('clock', 17)}</span><div><strong>Sin medicación programada</strong><small>Añade las tomas desde “Gestionar medicación”.</small></div></div>`
      : pend.length
        ? `<div class="card status pending"><span class="icon-tile">${ic('clock', 17)}</span><div><strong>${pend.length} toma${pend.length > 1 ? 's' : ''} pendiente${pend.length > 1 ? 's' : ''}</strong><small>Próximo recordatorio: ${esc(pend[0].time)}</small></div></div>`
        : `<div class="card status ok"><span class="icon-tile" style="background:var(--mint);color:var(--green)">${ic('check', 17, 2.5)}</span><div><strong>Medicación al día</strong><small>Elena confirmó todas sus tomas</small></div></div>`;
    const rows = meds.map((m) => `<div class="dose-row"><span class="check ${isTaken(m) ? 'on' : ''}">${isTaken(m) ? ic('check', 11, 3.5) : ''}</span><div class="box"><strong>${esc(m.time)} · ${esc(m.name)}</strong><small>${esc(m.dose)}</small></div><span class="tag ${isTaken(m) ? 'done' : 'pend'}">${isTaken(m) ? 'Tomada' : 'Pendiente'}</span></div>`).join('');
    const appt = nextAppt();
    const apptBox = appt
      ? `<strong class="t">${fmtDay(appt.date).d} ${fmtDay(appt.date).mon} · ${esc(appt.time)}</strong><span style="font-size:10.5px">${esc(appt.title)}</span><small>${esc(appt.place)}</small>`
      : `<span class="empty-note">Sin citas próximas.</span>`;
    return `${head}
      <section class="card person"><span class="avatar">E</span><div class="who"><strong>Elena Ramírez</strong><span class="state"><i class="dot"></i>Conectada ahora</span></div><div class="count"><b>${taken}/${meds.length}</b><small>tomas</small></div></section>
      ${status}
      <div class="sec-title"><span class="l">${ic('pill', 16)}Medicación de hoy</span><small>${taken} de ${meds.length}</small></div>
      <section class="card list-card">${rows || '<p class="empty-note">Todavía no hay medicación.</p>'}<button class="go-btn" data-action="open-meds">Gestionar medicación${ic('arrow', 14)}</button></section>
      <div class="sec-title"><span class="l">${ic('doc', 16)}Plan y receta</span></div>
      <button class="nav-card" data-action="open-plan"><span class="icon-tile">${ic('doc', 17)}</span><span class="grow"><strong>Alta médica</strong><small>${S.planLoaded ? 'Plan actualizado · 12 nov' : 'Aún sin plan cargado'}</small></span>${ic('chevron', 16)}</button>
      <div class="sec-title"><span class="l">${ic('calendar', 16)}Próxima cita médica</span></div>
      <section class="card appt-box">${apptBox}<button class="go-btn" data-action="open-appts">Gestionar citas${ic('arrow', 14)}</button></section>`;
  }

  function callOverlayHTML() {
    const c = S.call;
    if (!S.linked || (c.status !== 'calling' && c.status !== 'active')) return '';
    if (c.status === 'calling') {
      return `<div class="call" role="alertdialog" aria-label="Llamada entrante de Elena"><div class="big-avatar">E</div><p class="k">LLAMADA ENTRANTE</p><h2>Elena</h2><p>te está llamando…</p><div class="btns"><button data-action="answer"><span class="round go">${ic('phone', 22)}</span>Contestar</button><button data-action="reject"><span class="round stop">${ic('phone', 22)}</span>Rechazar</button></div></div>`;
    }
    return `<div class="call" role="alertdialog" aria-label="Llamada en curso con Elena"><div class="big-avatar">E</div><p class="k">EN LLAMADA</p><h2>Elena</h2><p data-timer>${mmss(Date.now() - c.answeredAt)}</p><div class="btns"><button data-action="hangup"><span class="round stop">${ic('phone', 22)}</span>Colgar</button></div></div>`;
  }

  function nextAppt() {
    const t = today();
    return [...S.appts].filter((a) => a.date >= t).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
  }

  /* ---------- Render principal ---------- */
  let view = 'patient';
  function renderAll() {
    $('#patient-root').innerHTML = patientHTML();
    $('#caregiver-root').innerHTML = caregiverHTML();
    $('#patient-overlay').innerHTML = '';
    $('#caregiver-overlay').innerHTML = callOverlayHTML();
    $('#sync-chip').innerHTML = S.linked
      ? `<span class="pulse"></span><div><strong>Sincronización activa</strong><small>Elena ${ic('swap', 11)} Marcos</small></div>`
      : `<span class="pulse off"></span><div><strong>Sin vincular</strong><small>Elena ✕ Marcos</small></div>`;
    $('#between').className = 'between' + (S.linked ? '' : ' off');
    $('#between').innerHTML = `<span class="line"></span><span class="knob">${ic('link', 14)}</span><span class="line"></span>`;
    document.querySelectorAll('.col').forEach((el) => el.classList.toggle('is-active', el.dataset.role === view));
    document.querySelectorAll('.tab').forEach((el) => {
      el.setAttribute('aria-selected', String(el.dataset.role === view));
      el.classList.toggle('alert', el.dataset.role === 'caregiver' && view !== 'caregiver' && S.linked && S.call.status === 'calling');
    });
    // avisos pendientes
    S.events.forEach((e) => { if (e.id > seen) toast(e.to, e.text); });
    seen = S.eid;
  }

  function toast(role, text) {
    const host = $('#toasts-' + role); if (!host) return;
    const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
    el.innerHTML = `<span class="tick">${ic('check', 13, 3)}</span><span>${esc(text)}</span>`;
    host.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 3800);
  }

  /* ---------- Hojas modales ---------- */
  let modal = null;       // { type, mode, editId, tab }
  let draftImg = null;
  let lastFocus = null;

  function sheet(eyebrow, title, body) {
    return `<div class="backdrop" data-action="backdrop"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="grab"></div><div class="sheet-head"><div><span class="label">${eyebrow}</span><h2 id="sheet-title">${title}</h2></div><button class="x-btn" data-action="close-modal" aria-label="Cerrar">${ic('x', 17)}</button></div><div class="sheet-body">${body}</div></div></div>`;
  }

  function medsBody() {
    const list = sortedMeds().map((m) => `<div class="row-card"><div class="thumb">${m.img ? `<img src="${esc(m.img)}" alt="">` : ic('pill', 20)}</div><div class="main"><strong>${esc(m.time)} · ${esc(m.name)}</strong><span>${esc(m.dose)}</span><small>${esc(m.notes)}</small></div><div class="row-actions"><button class="mini g" data-action="med-edit" data-id="${m.id}" aria-label="Editar ${esc(m.name)}">${ic('pencil', 14)}</button><button class="mini r" data-action="med-del" data-id="${m.id}" aria-label="Eliminar ${esc(m.name)}">${ic('trash', 14)}</button></div></div>`).join('');
    if (modal.mode !== 'form') return list + `<button class="dashed" data-action="med-add">${ic('plus', 16)}Añadir medicamento</button>`;
    const m = modal.editId ? S.meds.find((x) => x.id === modal.editId) : null;
    return list + `<form class="form" data-form="med" novalidate>
      <div class="ttl"><div><span class="label">${m ? 'EDITANDO MEDICAMENTO' : 'NUEVO MEDICAMENTO'}</span><h3>${m ? esc(m.name) : 'Completa los datos'}</h3></div>${m ? ic('pencil', 15) : ''}</div>
      <div class="field"><label for="f-name">Medicamento</label><input id="f-name" name="name" placeholder="Ej. Losartán" value="${m ? esc(m.name) : ''}" autocomplete="off" required></div>
      <div class="two"><div class="field"><label for="f-dose">Dosis</label><input id="f-dose" name="dose" placeholder="50 mg · 1 comprimido" value="${m ? esc(m.dose) : ''}" autocomplete="off"></div>
      <div class="field"><label for="f-time">Hora</label><input id="f-time" name="time" type="time" value="${m ? esc(m.time) : ''}" required></div></div>
      <div class="field"><label for="f-notes">Indicaciones</label><textarea id="f-notes" name="notes" placeholder="Cómo y cuándo debe tomarlo">${m ? esc(m.notes) : ''}</textarea></div>
      <div class="img-box"><div class="img-prev" id="img-prev">${imgPrevHTML()}</div><div class="img-side"><b>Imagen de la pastilla</b><p>Ayuda a Elena a reconocer su medicación fácilmente.</p><button type="button" class="btn" data-action="med-img">${ic('camera', 14)}${draftImg ? 'Cambiar imagen' : 'Añadir imagen'}</button>${draftImg ? ' <button type="button" class="btn ghost" data-action="img-clear">Quitar</button>' : ''}</div></div>
      <p class="err" id="form-err" role="alert"></p>
      <div class="form-actions"><button type="button" class="btn ghost wide" data-action="med-cancel">Cancelar</button><button type="submit" class="btn wide">Guardar medicamento</button></div></form>`;
  }
  const imgPrevHTML = () => draftImg ? `<img src="${esc(draftImg)}" alt="Vista previa de la pastilla">` : `${ic('camera', 18)}<b>No se ha cargado imagen</b><small>La foto de la pastilla aparecerá aquí</small>`;

  function planBody() {
    const tab = modal.tab || 'plan';
    const seg = `<div class="seg" role="tablist"><button role="tab" aria-selected="${tab === 'plan'}" data-action="plan-tab" data-tab="plan">Plan de cuidados</button><button role="tab" aria-selected="${tab === 'rx'}" data-action="plan-tab" data-tab="rx">Receta médica</button></div>`;
    if (!S.planLoaded) return seg + `<div class="doc"><p class="note">Todavía no hay plan cargado. Elena puede escanear el QR de su receta desde su teléfono.</p></div>`;
    if (tab === 'plan') return seg + `<div class="doc"><div class="doc-head"><span class="icon-tile">${ic('heart', 17)}</span><div><strong>Recuperación en casa</strong><small>Emitido por Dra. Laura Gómez · 12 nov</small></div></div>
      <ol class="steps"><li><span class="n">1</span><div><b>Cuidado de la herida</b><span>Limpiar con suero fisiológico una vez al día. Mantener el apósito seco.</span></div></li><li><span class="n">2</span><div><b>Actividad</b><span>Caminar 15 minutos, dos veces al día. Evitar levantar peso durante 2 semanas.</span></div></li></ol>
      <div class="warn"><span class="bang">!</span><div><b>Cuándo consultar</b><span>Fiebre superior a 38 °C, dolor intenso o enrojecimiento de la herida.</span></div></div>
      <div class="review">${ic('calendar', 16)}<div><small>Próxima revisión</small><b>En 7 días · Consulta de enfermería</b></div></div></div>`;
    return seg + `<div class="doc rx-doc"><div class="rx">R<small>x</small></div><small class="who">Dra. Laura Gómez · Col. 28/45678</small>
      <div class="rx-item"><b>Enalapril 10 mg</b><span>1 comprimido por vía oral cada 24 horas</span><small>Duración: 30 días · Después del desayuno</small></div>
      <div class="rx-item"><b>Metformina 850 mg</b><span>1 comprimido por vía oral cada 24 horas</span><small>Duración: 30 días · Durante la cena</small></div>
      <p class="rx-foot">Documento de demostración. Sigue siempre las indicaciones de tu profesional sanitario.</p></div>`;
  }

  function apptsBody(readonly) {
    const list = [...S.appts].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((a) => {
      const f = fmtDay(a.date);
      return `<div class="row-card"><div class="date-tile">${f.d}<small>${f.mon.toUpperCase()}</small></div><div class="main"><strong>${esc(a.time)} · ${esc(a.title)}</strong><span>${esc(a.place)}</span></div>${readonly ? '' : `<button class="mini r" data-action="appt-del" data-id="${a.id}" aria-label="Eliminar cita">${ic('trash', 14)}</button>`}</div>`;
    }).join('') || '<p class="note">No hay citas programadas.</p>';
    if (readonly) return list;
    if (modal.mode !== 'form') return list + `<button class="dashed" data-action="appt-add">${ic('plus', 16)}Agregar cita</button>`;
    return list + `<form class="form" data-form="appt" novalidate><div class="ttl"><div><span class="label">NUEVA CITA</span><h3>Completa los datos</h3></div></div>
      <div class="field"><label for="a-title">Motivo</label><input id="a-title" name="title" placeholder="Ej. Control de tensión" autocomplete="off" required></div>
      <div class="field"><label for="a-place">Lugar</label><input id="a-place" name="place" placeholder="Centro de Salud Norte · Consulta 4" autocomplete="off"></div>
      <div class="two"><div class="field"><label for="a-date">Fecha</label><input id="a-date" name="date" type="date" min="${today()}" required></div><div class="field"><label for="a-time">Hora</label><input id="a-time" name="time" type="time" required></div></div>
      <p class="err" id="form-err" role="alert"></p><div class="form-actions"><button type="button" class="btn ghost wide" data-action="appt-cancel">Cancelar</button><button type="submit" class="btn wide">Guardar cita</button></div></form>`;
  }

  function menuBody() {
    return `<div class="menu-list"><button class="btn ghost" data-action="unlink">${ic('link', 16)}${S.linked ? 'Desvincular a Elena (probar el QR)' : 'Elena ya está desvinculada'}</button><button class="btn ghost" data-action="reset">${ic('swap', 16)}Reiniciar demo</button></div><p class="note">Reiniciar devuelve la medicación, las citas y el vínculo a los datos de ejemplo.</p>`;
  }

  function openModal(m) { lastFocus = document.activeElement; modal = m; renderModal(); }
  function closeModal() { modal = null; draftImg = null; renderModal(); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function renderModal() {
    const host = $('#modal');
    if (!modal) { host.hidden = true; host.innerHTML = ''; document.body.classList.remove('lock'); return; }
    let html = '';
    if (modal.type === 'meds') html = sheet('GESTIONAR', 'Medicación', medsBody());
    if (modal.type === 'plan') html = sheet('ALTA MÉDICA · ELENA', 'Plan y receta', planBody());
    if (modal.type === 'appts') html = sheet('AGENDA DE ELENA', 'Citas médicas', apptsBody(modal.readonly));
    if (modal.type === 'menu') html = sheet('PANEL', 'Opciones', menuBody());
    host.innerHTML = html; host.hidden = false; document.body.classList.add('lock');
    const f = host.querySelector('form input'); const first = f || host.querySelector('.x-btn');
    if (first) first.focus({ preventScroll: true });
  }

  /* ---------- Escáner QR (simulado, sin cámara) ---------- */
  let scan = null;
  function renderScanner() {
    const host = $('#scanner');
    if (!scan) { host.hidden = true; host.innerHTML = ''; document.body.classList.remove('lock'); return; }
    const link = scan.kind === 'link';
    host.hidden = false; document.body.classList.add('lock');
    host.innerHTML = `<div class="scanner ${scan.phase}" role="dialog" aria-modal="true" aria-labelledby="sc-title">
      <div class="top"><button class="x-btn" data-action="close-scan" aria-label="Cerrar">${ic('x', 17)}</button>Escanear código</div>
      <h2 id="sc-title">${link ? 'Vincula a tu cuidador' : 'Carga tu plan y receta'}</h2>
      <p class="lead">${link ? 'Apunta al código QR que aparece en el teléfono de Marcos.' : 'Apunta al código QR de tu alta médica o de tu receta.'}</p>
      <div class="viewfinder"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>${fakeQR(link ? 7 : 11)}<span class="beam"></span><span class="okmark">${ic('check', 38, 3)}</span></div>
      <div class="foot"><div class="priv">${ic('heart', 18)}<div><b>${link ? 'Conexión privada' : 'Documento médico'}</b>${link ? 'Solo compartirás recordatorios y confirmaciones.' : 'Podrás revisar el plan y la receta cuando se carguen.'}</div></div>
      <button class="scan-go" data-action="scan-go" ${scan.phase !== 'idle' ? 'disabled' : ''}>${scan.phase === 'scanning' ? 'Escaneando…' : scan.phase === 'ok' ? '¡Listo!' : link ? 'Escanear QR de Marcos' : 'Escanear QR de la receta'}</button>
      <span class="sim-note">Demostración: el código no se lee con la cámara.</span></div></div>`;
    const b = host.querySelector('.scan-go'); if (b && scan.phase === 'idle') b.focus({ preventScroll: true });
  }
  function runScan() {
    if (!scan || scan.phase !== 'idle') return;
    const kind = scan.kind;
    scan.phase = 'scanning'; renderScanner();
    setTimeout(() => {
      if (!scan) return; scan.phase = 'ok'; renderScanner();
      setTimeout(() => {
        scan = null; renderScanner();
        if (kind === 'link') {
          commit((s) => { s.linked = true; pushEvent('patient', 'Vinculada con Marcos.'); pushEvent('caregiver', 'Elena se vinculó contigo.'); });
        } else {
          commit((s) => { s.planLoaded = true; pushEvent('patient', 'Plan y receta cargados.'); pushEvent('caregiver', 'Elena cargó su plan y receta.'); });
          openModal({ type: 'plan', tab: 'plan' });
        }
      }, 700);
    }, 1300);
  }

  /* ---------- Imagen de la pastilla ---------- */
  function readImage(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 240, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        draftImg = c.toDataURL('image/jpeg', .75);
        const box = $('#img-prev'); if (box) box.innerHTML = imgPrevHTML();
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  /* ---------- Acciones ---------- */
  const A = {
    view(el) { view = el.dataset.role; try { localStorage.setItem('tacare.view', view); } catch (e) { /* nada */ } renderAll(); },
    call() {
      if (!S.linked) { toast('patient', 'Vincula primero a tu cuidador.'); return; }
      if (S.call.status === 'idle') commit((s) => { s.call = { status: 'calling', startedAt: Date.now(), answeredAt: 0 }; });
    },
    answer() { commit((s) => { s.call.status = 'active'; s.call.answeredAt = Date.now(); }); },
    reject() { commit((s) => { s.call = { status: 'idle', startedAt: 0, answeredAt: 0 }; pushEvent('patient', 'Marcos no puede atender ahora.'); }); },
    hangup() {
      commit((s) => {
        const was = s.call; const dur = was.status === 'active' ? ` (${mmss(Date.now() - was.answeredAt)})` : '';
        s.call = { status: 'idle', startedAt: 0, answeredAt: 0 };
        if (was.status === 'active') { pushEvent('patient', 'Llamada finalizada' + dur + '.'); pushEvent('caregiver', 'Llamada finalizada' + dur + '.'); }
      });
    },
    take() {
      const m = sortedMeds().find((x) => !isTaken(x)); if (!m) return;
      commit((s) => {
        const mm = s.meds.find((x) => x.id === m.id); mm.takenOn = today(); mm.takenTime = nowHM();
        if (s.linked) { pushEvent('patient', 'Toma confirmada. Hemos avisado a Marcos.'); pushEvent('caregiver', `Elena confirmó ${mm.name} a las ${mm.takenTime}.`); }
        else pushEvent('patient', 'Toma confirmada. Vincula a tu cuidador para avisarle.');
      });
    },
    'open-scan'(el) { lastFocus = el; scan = { kind: el.dataset.kind, phase: 'idle' }; renderScanner(); },
    'close-scan'() { scan = null; renderScanner(); if (lastFocus && lastFocus.focus) lastFocus.focus(); },
    'scan-go': runScan,
    'open-meds'() { openModal({ type: 'meds', mode: 'list' }); },
    'med-add'() { draftImg = null; modal.mode = 'form'; modal.editId = null; renderModal(); },
    'med-edit'(el) { const m = S.meds.find((x) => x.id === el.dataset.id); draftImg = m ? m.img : null; modal.mode = 'form'; modal.editId = el.dataset.id; renderModal(); },
    'med-cancel'() { draftImg = null; modal.mode = 'list'; modal.editId = null; renderModal(); },
    'med-del'(el) {
      const m = S.meds.find((x) => x.id === el.dataset.id); if (!m) return;
      if (!window.confirm(`¿Eliminar ${m.name}?`)) return;
      commit((s) => { s.meds = s.meds.filter((x) => x.id !== m.id); pushEvent('patient', `Marcos quitó ${m.name} de tu medicación.`); });
      if (modal && modal.editId === m.id) { modal.mode = 'list'; modal.editId = null; }
      renderModal();
    },
    'med-img'() { $('#img-input').click(); },
    'img-clear'() { draftImg = null; renderModal(); },
    'open-plan'() { openModal({ type: 'plan', tab: 'plan' }); },
    'plan-tab'(el) { modal.tab = el.dataset.tab; renderModal(); },
    'open-appts'(el) { openModal({ type: 'appts', mode: 'list', readonly: !!el.closest('#patient-root') }); },
    'appt-add'() { modal.mode = 'form'; renderModal(); },
    'appt-cancel'() { modal.mode = 'list'; renderModal(); },
    'appt-del'(el) { commit((s) => { s.appts = s.appts.filter((a) => a.id !== el.dataset.id); pushEvent('patient', 'Marcos canceló una cita.'); }); renderModal(); },
    'open-menu'() { openModal({ type: 'menu' }); },
    unlink() { commit((s) => { s.linked = false; s.call = { status: 'idle', startedAt: 0, answeredAt: 0 }; pushEvent('patient', 'Tu cuidador se desvinculó.'); }); closeModal(); },
    reset() { const e = S.eid; commit((s) => { S = seed(); S.eid = e; pushEvent('patient', 'Demo reiniciada.'); }); closeModal(); },
    'close-modal': closeModal
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]'); if (!el) return;
    if (el.dataset.action === 'backdrop') { if (e.target === el) closeModal(); return; }
    const fn = A[el.dataset.action]; if (fn) fn(el, e);
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-form]'); if (!form) return;
    e.preventDefault();
    const fd = new FormData(form); const g = (k) => String(fd.get(k) || '').trim();
    const err = (t) => { const p = $('#form-err'); if (p) p.textContent = t; };
    if (form.dataset.form === 'med') {
      if (!g('name')) { err('Escribe el nombre del medicamento.'); return; }
      if (!g('time')) { err('Elige la hora de la toma.'); return; }
      const data = { name: g('name'), dose: g('dose'), time: g('time'), notes: g('notes'), img: draftImg };
      const editing = modal.editId;
      commit((s) => {
        if (editing) { Object.assign(s.meds.find((x) => x.id === editing), data); pushEvent('patient', `Marcos actualizó ${data.name}.`); }
        else { s.meds.push({ id: uid('m'), takenOn: null, takenTime: null, ...data }); pushEvent('patient', `Marcos añadió ${data.name} a tu medicación.`); }
      });
      draftImg = null; modal.mode = 'list'; modal.editId = null; renderModal();
      toast('caregiver', 'Medicación guardada.');
    } else {
      if (!g('title')) { err('Escribe el motivo de la cita.'); return; }
      if (!g('date') || !g('time')) { err('Elige la fecha y la hora.'); return; }
      commit((s) => { s.appts.push({ id: uid('a'), title: g('title'), place: g('place') || 'Lugar por confirmar', date: g('date'), time: g('time') }); pushEvent('patient', 'Marcos agendó una cita nueva.'); });
      modal.mode = 'list'; renderModal();
      toast('caregiver', 'Cita guardada.');
    }
  });

  $('#img-input').addEventListener('change', (e) => { readImage(e.target.files[0]); e.target.value = ''; });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (scan) { scan = null; renderScanner(); } else if (modal) closeModal();
  });

  /* ---------- Reloj: tiempo de llamada y llamadas sin contestar ---------- */
  setInterval(() => {
    const c = S.call;
    if (c.status === 'calling' && Date.now() - c.startedAt > 30000) {
      commit((s) => { s.call = { status: 'idle', startedAt: 0, answeredAt: 0 }; pushEvent('patient', 'Marcos no contestó la llamada.'); pushEvent('caregiver', 'Llamada perdida de Elena.'); });
    } else if (c.status === 'active') {
      document.querySelectorAll('[data-timer]').forEach((n) => { n.textContent = mmss(Date.now() - c.answeredAt); });
    }
  }, 1000);

  /* ---------- Arranque ---------- */
  const q = new URLSearchParams(location.search).get('rol');
  const roleMap = { paciente: 'patient', cuidador: 'caregiver', patient: 'patient', caregiver: 'caregiver' };
  if (roleMap[q]) { view = roleMap[q]; document.body.classList.add('solo'); }
  else { try { const v = localStorage.getItem('tacare.view'); if (v === 'patient' || v === 'caregiver') view = v; } catch (e) { /* nada */ } }
  renderAll();
})();
