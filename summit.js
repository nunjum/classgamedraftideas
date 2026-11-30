/* L5 — Sanctions Summit (solo digital version; the live in-room version is in docs/levels/L5) */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, shuffle, introScreen, endScreen } = FinalBoss.util;

  const CLAUSES = [
    { k:'C1', name:'Import ban', strong:'Presumption of forced labor for listed regions', loop:'"Case-by-case review"' },
    { k:'C2', name:'Beneficial ownership', strong:'Public registers in all jurisdictions', loop:'"Authorities-only access"' },
    { k:'C3', name:'Gold & minerals', strong:'Mandatory OECD due diligence + refinery audits', loop:'Voluntary reporting' },
    { k:'C4', name:'Shipping', strong:'Transponders always on; no at-sea transshipment of fish', loop:'"Best efforts"' },
    { k:'C5', name:'Remedy', strong:'Brands fund remediation; worker-led monitoring', loop:'"Encourage" remediation' },
    { k:'C6', name:'Enforcement', strong:'Joint task force with sanction powers', loop:'Self-reporting' },
    { k:'C7', name:'Transition fund', strong:'Support for affected workers & exporters', loop:'None' },
  ];
  // stance: 1 strong, 0 loophole, -1 oppose ; r = resistance (tokens per step)
  const DELS = [
    { k:'workers', name:'Global Workers\' Federation', short:'Workers', ico:'✊', col:'#d2ad5b', s:[1,1,1,1,1,1,1], player:true },
    { k:'velmora', name:'Republic of Velmora', short:'Velmora', ico:'🧵', col:'#c26b5a', s:[-1,0,0,0,0,-1,1], r:{C1:2}, state:true, lev:'goods', hotel:'East' },
    { k:'nordhaven', name:'Nordhaven Union', short:'Nordhaven', ico:'🏛', col:'#7f9cb8', s:[1,1,1,0,0,1,0], state:true, lev:'money', hotel:'North' },
    { k:'saffra', name:'Port Saffra', short:'Saffra', ico:'🏦', col:'#c9a45c', s:[0,-1,0,0,0,-1,0], r:{C2:2}, state:true, lev:'money', hotel:'East' },
    { k:'ressa', name:'Eastern Ressa', short:'E. Ressa', ico:'⛏', col:'#9b92b6', s:[0,0,-1,0,0,0,1], state:true, lev:'goods', hotel:'South' },
    { k:'brands', name:'Brand Coalition', short:'Brands', ico:'🏷', col:'#bf513f', s:[0,0,0,0,-1,0,0], r:{C5:2}, state:false, lev:'money', hotel:'North' },
    { k:'ngo', name:'NGO & Journalist Network', short:'NGOs', ico:'🔍', col:'#77a593', s:[1,1,1,1,1,1,0], ally:true },
    { k:'shipping', name:'Shipping & Logistics Alliance', short:'Shipping', ico:'🚢', col:'#9a968e', s:[0,0,0,-1,0,0,0], r:{C4:2}, state:false, lev:'services', hotel:'South' },
  ];
  const CRISES = [
    { t:'🔥 Factory fire', d:'A fire at a Tier 2 supplier kills 31 workers. Public pressure surges for Remedy.', fx:st=>st.dels.forEach(d=>{ if(!d.player&&!d.smug&&d.s[4]<1) d.s[4]++; }) },
    { t:'🐍 Leaked ledger', d:'A leak shows Hydra Holdings owns a fishing-vessel operator. Shipping rules become urgent.', fx:st=>{ const v=st.dels.find(d=>d.k==='velmora'); if(!v.smug&&v.s[3]<1) v.s[3]++; const s=st.dels.find(d=>d.k==='shipping'); if(!s.smug) s.r.C4=1; } },
    { t:'🗳 Election in Nordhaven', d:'Nordhaven needs a visible win. They\'ll back Enforcement and Gold at any cost.', fx:st=>{ const n=st.dels.find(d=>d.k==='nordhaven'); if(!n.smug){ n.s[5]=1; n.s[2]=1; n.r={C4:1,C5:1}; } } },
    { t:'✂ Cut and run', d:'Brands threaten to leave Velmora entirely. 200k jobs at risk. Velmora digs in on the import ban.', fx:st=>{ const v=st.dels.find(d=>d.k==='velmora'); v.r.C1=3; if(v.s[6]<1) v.s[6]=1; } },
    { t:'📈 Gold price surge', d:'A regional war sends gold prices soaring. Port Saffra hardens on Gold & minerals.', fx:st=>{ const s=st.dels.find(d=>d.k==='saffra'); s.r.C3=2; } },
  ];
  const QUOTES = {
    yes:['"Fine. Put us down for it."','"We can live with that language."','"For the record, we were always supportive."','"Our minister agrees… reluctantly."'],
    no:['"That\'s not enough to move us."','"We need more than that."','"Our capital won\'t accept this."'],
    hedge:['"We support the <i>spirit</i> of transparency…"','"Let\'s not rush. Perhaps a working group?"','"Our concern is purely about privacy…"'],
  };
  const pick = a => a[Math.floor(Math.random()*a.length)];

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'level 5 · emergency summit', title:'Sanctions Summit',
      text:'An exposé on <b>Hydra Holdings</b> has forced an emergency summit. You lead the <b>Global Workers\' Federation</b>. Spend lobbying tokens over 3 rounds to win <b>6 of 8 votes</b> for strong clauses. One delegation is secretly a <b>smuggler network</b> quietly pushing loopholes. Find them.',
      chips:[['8 delegations','lime'],['7 clauses','sky'],['3 rounds','sun'],['1 hidden smuggler 🐍','red']],
      onStart:()=>start(root, api)
    });
  }
  function start(root, api){
    const dels = DELS.map(d=>({...d, s:[...d.s], r:{...(d.r||{})}}));
    const cand = dels.filter(d=>!d.player && !d.ally);
    const smug = cand[Math.floor(Math.random()*cand.length)]; smug.smug = true;
    smug.s[1]=Math.min(smug.s[1],0); smug.s[3]=Math.min(smug.s[3],0);
    st = { dels, round:1, tokens:4, sel:null, log:[], crises:shuffle(CRISES).slice(0,3), leak:1, phase:'lobby', api, lobbied:0 };
    applyCrisis(0);
    render(root);
  }
  function applyCrisis(i){ const c = st.crises[i]; c.fx(st); st.log.unshift(`<b>${c.t}</b> ${c.d}`); st.crisis=c; }
  function outcome(ci){
    const strong = st.dels.filter(d=>d.s[ci]===1).length, loop = st.dels.filter(d=>d.s[ci]>=0).length;
    return strong>=6 ? 'strong' : loop>=6 ? 'loophole' : 'fails';
  }
  const STC = { 1:'var(--mint)', 0:'var(--sun)', '-1':'var(--red)' };
  const STL = { 1:'strong', 0:'loophole', '-1':'oppose' };

  function seatPos(i){ const a = Math.PI/2 + i*(2*Math.PI/8); return [300 + 210*Math.cos(a), 235 + 175*Math.sin(a)]; }

  function table(){
    const [px,py] = seatPos(0);
    return `<svg viewBox="0 0 600 470" width="100%" id="sm-svg" style="display:block">
      <ellipse cx="300" cy="235" rx="150" ry="110" fill="#1a1a1f" stroke="#33333a" stroke-width="1"/>
      <ellipse cx="300" cy="235" rx="118" ry="82" fill="none" stroke="#3a3a42" stroke-dasharray="4 6"/>
      <text x="300" y="222" text-anchor="middle" fill="#9a968e" font-size="11" letter-spacing="2" font-family="IBM Plex Mono, monospace">ROUND ${Math.min(st.round,3)} / 3</text>
      <text x="300" y="254" text-anchor="middle" fill="#ebe7df" font-size="20" font-family="Newsreader, Georgia, serif">${st.phase==='accuse'?'Who is the smuggler?':'Joint Accord'}</text>
      <g id="sm-lines"></g>
      ${st.dels.map((d,i)=>{ const [x,y]=seatPos(i); const sel = st.sel===d.k;
        return `<g class="seat" data-k="${d.k}" tabindex="0" role="button" aria-label="${esc(d.name)}" style="cursor:${d.player?'default':'pointer'}">
          <circle cx="${x}" cy="${y}" r="${sel?38:33}" fill="#16161a" stroke="${d.col}" stroke-width="${sel?2.5:1.2}" style="transition:all .35s cubic-bezier(.2,.8,.2,1)"/>
          <text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="600" letter-spacing="2" fill="${d.col}" font-family="IBM Plex Mono, monospace">${({workers:'WRK',velmora:'VEL',nordhaven:'NOR',saffra:'SAF',ressa:'RES',brands:'BRD',ngo:'NGO',shipping:'SHP'})[d.k]}</text>
          <text x="${x}" y="${y+(i===0?58:i===4?-46:54)}" text-anchor="middle" fill="#ebe7df" font-size="13" font-weight="700">${esc(d.short)}${d.player?' (you)':''}${st.accused===d.k?' 👉':''}</text>
          <g class="bubble" id="bub-${d.k}" opacity="0" style="transition:opacity .4s"></g>
        </g>`; }).join('')}
    </svg>`;
  }

  function render(root){
    root.innerHTML = `
      <div class="g-grid g-2">
        <div class="panel" style="padding:10px">
          <div class="row spread" style="padding:6px 10px">
            <div class="row"><span class="chip sun">Round ${Math.min(st.round,3)}/3</span><span class="chip lime" id="sm-tok">🪙 ${st.tokens} tokens</span></div>
            <div class="row">${st.phase==='lobby'?`<button class="btn btn-sm" id="sm-leak" ${st.leak?'':'disabled'}>🔍 Play NGO leak (${st.leak})</button><button class="btn btn-sm btn-lime" id="sm-end">${st.round<3?'End round ▸':'Final vote ▸'}</button>`:''}</div>
          </div>
          ${table()}
          <p class="muted" style="font-size:13px;margin:0 10px 8px">${st.phase==='accuse'?'Click the delegation you believe is the smuggler.':'Click a delegation, then lobby them on a clause. Each step costs 🪙 (some positions cost 2).'}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="panel" id="sm-side"></div>
          <div class="panel"><h3>📰 Corridor log</h3><div style="max-height:200px;overflow:auto;font-size:14px;display:grid;gap:8px">${st.log.map((l,i)=>`<div class="${i===0?'pop':''}" style="padding-bottom:8px;border-bottom:1px solid var(--line)">${l}</div>`).join('')}</div></div>
        </div>
      </div>
      <div class="panel" style="margin-top:16px"><div class="row spread"><h3 style="margin:0">📜 Clause tracker</h3><span class="muted" style="font-size:13px"><b style="color:var(--mint)">●</b> strong <b style="color:var(--sun)">●</b> loophole <b style="color:var(--red)">●</b> oppose · need 6/8</span></div>
        <div id="sm-clauses" style="display:grid;gap:8px;margin-top:12px"></div></div>`;
    drawClauses(); side(root);
    $$('.seat',root).forEach(g=>{ const go=()=>clickSeat(root,g.dataset.k); g.onclick=go; g.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();go();} }; });
    if($('#sm-end')) $('#sm-end').onclick=()=>endRound(root);
    if($('#sm-leak')) $('#sm-leak').onclick=()=>leak(root);
  }

  function drawClauses(){
    $('#sm-clauses').innerHTML = CLAUSES.map((c,ci)=>{ const o = outcome(ci);
      return `<div style="display:grid;grid-template-columns:minmax(150px,1fr) auto 110px;gap:12px;align-items:center;padding:8px 12px;border-radius:12px;background:var(--card2)">
        <div><b>${c.k} · ${c.name}</b><div class="muted" style="font-size:12px">${o==='loophole'?esc(c.loop):esc(c.strong)}</div></div>
        <div style="display:flex;gap:5px">${st.dels.map(d=>`<i title="${esc(d.short)}: ${STL[d.s[ci]]}" style="width:16px;height:16px;border-radius:50%;background:${STC[d.s[ci]]};box-shadow:0 0 0 2px ${st.sel===d.k?'#fff':'transparent'};transition:background .5s, transform .3s;display:block"></i>`).join('')}</div>
        <span class="chip ${o==='strong'?'mint':o==='loophole'?'sun':'red'}" style="justify-content:center">${o==='strong'?'✓ strong':o==='loophole'?'~ loophole':'✕ fails'}</span></div>`; }).join('');
  }

  function side(root){
    const el = $('#sm-side');
    if(st.phase==='accuse'){ el.innerHTML = `<h3>🐍 Expose the smuggler</h3><p class="muted">Review the corridor rumors. Who kept pushing loopholes on ownership and shipping, and couldn't be moved?</p>${st.accused?`<button class="btn btn-red" id="sm-confirm">Accuse ${esc(st.dels.find(d=>d.k===st.accused).short)} ▸</button>`:''}<button class="btn btn-ghost" id="sm-skip">Don't accuse</button>`;
      if($('#sm-confirm')) $('#sm-confirm').onclick=()=>end(root, st.accused);
      $('#sm-skip').onclick=()=>end(root, null); return; }
    const d = st.dels.find(x=>x.k===st.sel);
    if(!d){ el.innerHTML = `<h3>Lobby a delegation</h3><p class="muted">Pick a seat at the table. Each delegation has its own interests and leverage.</p><div class="callout" style="font-size:14px"><b>This round's crisis:</b> ${st.crisis.t}<br><span class="muted">${st.crisis.d}</span></div>`; return; }
    el.innerHTML = `<div class="row spread"><h3 style="margin:0">${d.ico} ${esc(d.name)}</h3>${d.ally?'<span class="chip mint">ally</span>':''}</div>
      <div style="display:grid;gap:6px;margin-top:10px">${CLAUSES.map((c,ci)=>{ const cost=d.r[c.k]||1, s=d.s[ci];
        return `<div class="row spread" style="padding:6px 10px;border-radius:10px;background:var(--card2)"><span style="font-size:14px"><b>${c.k}</b> ${c.name}</span>
        <span class="row" style="gap:6px"><span class="chip" style="border-color:${STC[s]};color:${STC[s]};padding:1px 8px">${STL[s]}</span>
        ${s<1?`<button class="btn btn-sm" data-c="${ci}" ${st.tokens<cost?'disabled':''}>Lobby −${cost}🪙</button>`:''}</span></div>`; }).join('')}</div>`;
    $$('[data-c]',el).forEach(b=>b.onclick=()=>lobby(root, d, +b.dataset.c));
  }

  function clickSeat(root, k){
    const d = st.dels.find(x=>x.k===k);
    if(st.phase==='accuse'){ if(d.player||d.ally) return; st.accused=k; beep('tap'); render(root); return; }
    if(d.player) return; st.sel = k; beep('tap'); render(root);
  }

  function bubble(k, html, col){
    const i = st.dels.findIndex(d=>d.k===k); const [x,y] = seatPos(i); const g = $('#bub-'+k); if(!g) return;
    const up = y > 235 ? -1 : 1, by = y + up*(-70);
    const txt = html.replace(/<[^>]+>/g,''); const w = Math.min(260, 20 + txt.length*6.4);
    const bx = Math.max(10, Math.min(590 - w, x - w/2));
    g.innerHTML = `<rect x="${bx}" y="${by-18}" width="${w}" height="30" rx="4" fill="#ece6d8" stroke="${col||'#ebe7df'}"/><text x="${bx+w/2}" y="${by+2}" text-anchor="middle" font-size="12" fill="#111113" font-style="italic" font-family="Newsreader, Georgia, serif">${esc(txt.length>40?txt.slice(0,39)+'…':txt)}</text>`;
    $('#sm-svg').appendChild(g); g.style.pointerEvents='none'; g.setAttribute('opacity','1');
    setTimeout(()=>g.setAttribute('opacity','0'), 2200);
  }
  function lobbyLine(k){
    const [x1,y1]=seatPos(0), i=st.dels.findIndex(d=>d.k===k), [x2,y2]=seatPos(i);
    const ln = document.createElementNS('http://www.w3.org/2000/svg','line');
    ln.setAttribute('x1',x1); ln.setAttribute('y1',y1); ln.setAttribute('x2',x2); ln.setAttribute('y2',y2);
    ln.setAttribute('stroke','#d2ad5b'); ln.setAttribute('stroke-width','1.5'); ln.setAttribute('stroke-linecap','round');
    const len = Math.hypot(x2-x1,y2-y1); ln.style.strokeDasharray=len; ln.style.strokeDashoffset=len; ln.style.transition='stroke-dashoffset .5s ease, opacity .6s .9s';
    $('#sm-lines').appendChild(ln); requestAnimationFrame(()=>{ ln.style.strokeDashoffset=0; ln.style.opacity=0; }); setTimeout(()=>ln.remove(),1600);
  }

  function lobby(root, d, ci){
    const c = CLAUSES[ci], cost = d.r[c.k]||1;
    if(st.tokens<cost) return;
    st.tokens -= cost; st.lobbied++;
    const before = outcome(ci);
    let msg, ok=false;
    if(d.smug && (ci===1||ci===3)){ msg = pick(QUOTES.hedge); beep('bad'); st.log.unshift(`${d.ico} <b>${esc(d.short)}</b> on ${c.k}: ${msg} <span class="muted">(no movement)</span>`); }
    else { d.s[ci] = Math.min(1, d.s[ci]+1); ok=true; msg = pick(QUOTES.yes); beep('good'); st.log.unshift(`${d.ico} <b>${esc(d.short)}</b> moves to <b>${STL[d.s[ci]]}</b> on ${c.k}. ${msg}`); }
    render(root); lobbyLine(d.k); bubble(d.k, msg, ok?'#d2ad5b':'#c9a45c');
    const after = outcome(ci);
    if(after==='strong' && before!=='strong'){ toast(`✓ ${c.k} ${c.name} now passes strong!`); burstAt($('#sm-clauses').children[ci], 14); }
  }

  function leak(root){
    if(!st.leak) return; st.leak--;
    const s = st.dels.find(d=>d.smug);
    const sameHotel = st.dels.filter(d=>d.hotel===s.hotel && !d.smug).map(d=>d.short);
    st.log.unshift(`🔍 <b>NGO leak:</b> phone records place the loophole lobbyist in the <b>${s.hotel} wing</b> of the summit hotel (shared by ${[s.short,...sameHotel].sort().map(esc).join(' & ')}).`);
    beep('open'); toast('🔍 Leak played: check the corridor log'); render(root);
  }

  async function endRound(root){
    const s = st.dels.find(d=>d.smug);
    // smuggler sabotage: soften someone on C2 or C4
    const targets = st.dels.filter(d=>!d.player && !d.smug && !d.ally);
    const clauseI = Math.random()<.5?1:3;
    const victims = targets.filter(d=>d.s[clauseI]===1);
    const v = victims.length ? pick(victims) : pick(targets.filter(d=>d.s[clauseI]===0)) || null;
    const hints = [ s.state ? 'a delegation representing a <b>country</b>' : 'a delegation that is <b>not</b> a country',
                    `a delegation whose leverage is <b>${s.lev}</b>`,
                    'a delegation that refused to budge on <b>C2 and C4</b>' ];
    if(v){ if(v.s[clauseI]>0) v.s[clauseI] = 0;
      st.log.unshift(`🍷 <b>Corridor rumor:</b> ${esc(v.short)} softened on ${CLAUSES[clauseI].k} after a private dinner, booked by ${hints[Math.min(st.round-1,2)]}.`); }
    if(st.round>=3){ return finalVote(root); }
    st.round++; st.tokens += 4; st.sel=null;
    applyCrisis(st.round-1);
    beep('open'); toast(`Round ${st.round}: ${st.crisis.t}`);
    render(root);
  }

  async function finalVote(root){
    st.phase='vote'; st.sel=null; render(root);
    const rows = $('#sm-clauses').children;
    for(let ci=0; ci<CLAUSES.length; ci++){
      const dots = rows[ci].querySelectorAll('i');
      rows[ci].style.transition='background .4s'; rows[ci].style.background='#33333b';
      for(const dot of dots){ dot.style.transform='scale(1.5)'; beep('coin'); await sleep(60); dot.style.transform=''; }
      const o = outcome(ci); rows[ci].style.background = o==='strong'?'rgba(94,234,212,.15)':o==='loophole'?'rgba(255,209,102,.12)':'rgba(255,93,93,.12)';
      if(o==='strong') burstAt(rows[ci].lastElementChild, 10);
      await sleep(220);
    }
    await sleep(500);
    st.phase='accuse'; render(root);
    toast('🐍 Final step: expose the smuggler');
  }

  function end(root, acc){
    const s = st.dels.find(d=>d.smug);
    const res = CLAUSES.map((c,ci)=>outcome(ci));
    const strong = res.filter(r=>r==='strong').length, loop = res.filter(r=>r==='loophole').length, fails = res.filter(r=>r==='fails').length;
    const caught = acc===s.k;
    const smugWins = loop>=2 && !caught;
    FinalBoss.apply({ integrity: strong*4 + (caught?8:0), harm: (loop+fails)*3, pressure: acc && !caught ? 10 : 0 });
    if(caught) FinalBoss.addEvidence('Sanctions Summit', `Smuggler exposed: ${s.name}`, 'Loophole lobbying on ownership & shipping');
    if(res[1]==='strong') FinalBoss.addEvidence('Sanctions Summit', 'Public beneficial-ownership registers adopted', 'Clause C2');
    st.api.finish();
    endScreen(root, {
      note: caught?'smuggler exposed':'the summit closes', title: strong>=5?'A strong accord.':strong>=3?'A compromise accord.':'An accord full of holes.',
      stats:[[strong,'strong clauses'],[loop,'loopholes'],[fails,'failed'],[caught?'YES':'NO','smuggler caught']],
      blocks:[
        ['', `The smuggler was <b>${esc(s.ico+' '+s.name)}</b>. ${caught?'You exposed them, and their loophole lobbying is now public.':acc?`You accused <b>${esc(st.dels.find(d=>d.k===acc).short)}</b>, an innocent delegation. Trust at the table takes a hit.`:'You didn\'t accuse anyone.'} ${smugWins?'They got the loopholes they wanted. 🐍':''}`],
        ['', `<b>Final accord:</b> ${CLAUSES.map((c,ci)=>`<span class="chip ${res[ci]==='strong'?'mint':res[ci]==='loophole'?'sun':'red'}" style="margin:2px">${c.k} ${c.name}: ${res[ci]}</span>`).join('')}`],
        ['warn','<b>Discuss:</b> Which clause was hardest, and whose interests blocked it? Did the loopholes <i>sound</i> reasonable? Compare them to real tools: import bans, due-diligence laws, beneficial-ownership registers. Where are the real loopholes? Who wasn\'t at the table?']
      ],
      actions:[{label:'Next: Cost of a Shirt ▸', cls:'btn-lime', fn:()=>st.api.openLevel('shirt')},{label:'Replay (new smuggler)', fn:()=>start(root, st.api)},{label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
    });
  }

  FinalBoss.registerLevel({ id:'summit', num:'05', order:5, title:'Sanctions Summit', accent:'var(--pink)', minutes:12, teaches:'Geopolitics · loopholes · who\'s at the table',
    blurb:'Negotiate a joint accord against 7 AI delegations. Spend lobbying tokens, react to crises, and find the hidden smuggler pushing loopholes. A live version for the whole class is in the docs.',
    tags:[['negotiation','pink'],['social deduction','red'],['live-play version','sun']], mount });
})();
