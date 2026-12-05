'use strict';
/* Versione 7: «Ripasso finale» (tutto quello su cui Aya ha sbagliato di più, in una pagina stampabile)
   e «Come continuare» (routine e risorse per proseguire da sola). Entrambe in Progressi. */
(function () {
  const L = D.dopo;

  /* ---------- Ripasso finale ---------- */
  function viewRipasso() {
    const ww = weakWords(20), rp = rankedPatterns(8).filter(r => r.rate > 0).slice(0, 3);
    const errs = (S.errors || []).slice().reverse().slice(0, 30);
    const lex = lessicoAll().filter(w => S.words[w.p] === 'rivedere').slice(0, 30);
    const gram = (D.grammatica || []).map(g => ({ g, s: S.gram[g.id] })).filter(x => x.s && x.s.tot >= 4)
      .map(x => ({ g: x.g, p: Math.round(100 * x.s.ok / x.s.tot) })).filter(x => x.p < 80).sort((a, b) => a.p - b.p).slice(0, 4);
    const vuoto = !ww.length && !rp.length && !errs.length && !lex.length && !gram.length;

    let html = `<div class="card"><h2>Ripasso finale 📚</h2>
      <div>In questa pagina trovi tutto quello su cui hai sbagliato di più: parole, suoni, errori, lessico e grammatica. Puoi stamparla e tenerla accanto quando studi.</div>
      <div class="ar">في الصفحة هذي تلقى كل شي غلطت فيه أكثر: كلمات، أصوات، أغلاط، مفردات وقواعد. تنجم تطبعها وتخليها حذاك كي تقرا.</div>
      <div class="row noprint" style="margin-top:8px"><button class="btn alt" id="rprint">🖨️ Stampa il ripasso</button></div></div>`;

    if (vuoto) html += `<div class="card mute">Ancora non ci sono abbastanza dati: fai qualche esercizio con le registrazioni, i quiz e il lessico, poi torna qui.</div>`;

    if (ww.length) html += `<div class="card"><h3>Parole da ripetere</h3><div class="mute">Le parole che il riconoscimento vocale ha capito meno quando ti registravi. Ascoltale, poi ripetile tutte di seguito.</div>
      <div class="row" style="margin:8px 0">${ww.map(w => `<button class="chip rsw" data-w="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div><div id="rwr" class="noprint"></div></div>`;

    if (rp.length) html += `<div class="card"><h3>Suoni da allenare</h3>${rp.map(r => `<div class="row" style="justify-content:space-between;padding:4px 0"><span>${esc(D.cat[r.k].nome)} · <span class="mute">riconosciuto il ${Math.round(100 * (1 - r.rate))}% delle volte</span></span><button class="btn alt rgp noprint" data-c="${r.k}">Allenati</button></div>`).join('')}</div>`;

    if (errs.length) html += `<div class="card"><h3>Dal tuo quaderno degli errori</h3>${errs.map(e => `<div style="padding:5px 0;border-bottom:1px solid var(--line)"><span class="ko">${esc(e.wrong)}</span> → <span class="ok">${esc(e.right)}</span>${e.note ? `<div class="mute">${esc(e.note)}</div>` : ''}</div>`).join('')}</div>`;

    if (lex.length) html += `<div class="card"><h3>Lessico da rivedere</h3><table>${lex.map(w => `<tr><td><b>${esc(w.p)}</b></td><td>${esc(w.d)}<div class="mute"><i>${esc(w.e)}</i></div></td></tr>`).join('')}</table></div>`;

    if (gram.length) html += `<div class="card"><h3>Grammatica da ripassare</h3>${gram.map(x => `<div class="row" style="justify-content:space-between;padding:4px 0"><span>${esc(x.g.nome)} · <b>${x.p}%</b> di risposte giuste</span><a class="btn alt noprint" href="#/grammatica">Esercitati</a></div>`).join('')}</div>`;

    main.innerHTML = html;
    $('#rprint').onclick = () => window.print();
    $$('.rsw').forEach(b => b.onclick = () => speak(b.dataset.w, .8));
    $$('.rgp').forEach(b => b.onclick = () => { sessionStorage.setItem('aya.ripcat', b.dataset.c); location.hash = '#/ripeti'; });
    if (ww.length) recBox($('#rwr'), { tag: 'ripasso-finale', target: ww.join(' ') });
  }

  /* ---------- Come continuare ---------- */
  function viewDopo() {
    main.innerHTML = `<div class="card"><h2>Come continuare 🌱</h2><div>${esc(L.intro.it)}</div><div class="ar">${esc(L.intro.ar)}</div></div>
      <div class="card"><h3>Una settimana tipo · 30 minuti al giorno</h3><table>${L.routine.map(([g, it, ar]) => `<tr><td style="width:110px"><b>${esc(g)}</b></td><td>${esc(it)}<div class="ar">${esc(ar)}</div></td></tr>`).join('')}</table></div>
      <div class="card"><h3>Dove trovare l'italiano vero (gratis)</h3>${L.gruppi.map(gr => `<h3 style="margin-top:12px">${esc(gr.nome)}</h3>${gr.voci.map(v => `<div style="margin:6px 0"><a href="${esc(v[1])}" target="_blank" rel="noopener"><b>${esc(v[0])}</b></a><div class="mute">${esc(v[2])}</div></div>`).join('')}`).join('')}</div>
      <div class="card"><h3>Tre consigli</h3>${L.consigli.map(([it, ar]) => `<div class="tip">${esc(it)}<div class="ar">${esc(ar)}</div></div>`).join('')}
      <div class="row noprint"><a class="btn alt" href="#/ripasso">Vai al ripasso finale</a><a class="btn alt" href="#/risorse">Risorse</a></div></div>`;
  }

  /* ---------- Collegamenti ---------- */
  Object.assign(VIEWS, { ripasso: viewRipasso, dopo: viewDopo });
  const prog = GROUPS.find(g => g[0] === 'Progressi');
  if (prog) {
    if (!prog[1].some(x => x[0] === 'ripasso')) prog[1].push(['ripasso', 'Ripasso finale']);
    if (!prog[1].some(x => x[0] === 'dopo')) prog[1].push(['dopo', 'Come continuare']);
  }
})();
