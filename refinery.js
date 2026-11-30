/* L3 — The Refinery Ledger */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, introScreen, endScreen } = FinalBoss.util;

  const LOTS = [
    { id:'A-1', kg:120, sup:'Nordhaven Mining plc', origin:'Large-scale mine, Nordhaven', risk:0, best:['accept'], docs:[
      {ico:'🔗', name:'Chain of custody', text:'Mine → sealed transport → refinery, with tamper-evident seals logged at every step.'},
      {ico:'🪪', name:'Supplier KYC', text:'Publicly listed company. Beneficial owners disclosed. No sanctions hits.'},
      {ico:'🏦', name:'Payment record', text:'Bank transfer from the supplier\'s registered account.'} ]},
    { id:'A-2', kg:60, sup:'Mwanga Miners Co-op', origin:'Artisanal mines, Eastern Ressa', risk:1, best:['mitigate'], docs:[
      {ico:'✅', name:'Program certificate', text:'Member of a certified responsible artisanal mining program. Site visits twice a year.'},
      {ico:'🚚', name:'Transport log', text:'One leg of the route has no log (mine → district depot).', flag:'Gap in chain of custody (minor)'},
      {ico:'🏦', name:'Payment record', text:'Mobile-money payments to 140 registered miners.'} ]},
    { id:'A-3', kg:30, sup:'Velo Trading', origin:'Declared: Taliva', risk:3, best:['reject','suspend'], docs:[
      {ico:'📊', name:'Country production data', text:'Taliva\'s official gold output last year: 0.4 t. This supplier alone exported 2.1 t.', flag:'Origin country produces far less than it exports'},
      {ico:'🗺', name:'Route', text:'Trucked across the border from conflict-affected Eastern Ressa, then "re-exported."', flag:'Transit-country laundering'},
      {ico:'🪪', name:'Supplier KYC', text:'Company registered 5 months ago. Director unknown.'} ]},
    { id:'A-4', kg:45, sup:'Skyline Aviation Services', origin:'Declared: Eastern Ressa', risk:3, best:['reject','suspend'], docs:[
      {ico:'💵', name:'Payment record', text:'Paid in cash, USD, collected in person at the airport.', flag:'Cash payment'},
      {ico:'🪪', name:'Supplier KYC', text:'An "aviation services" company with no aircraft and no gold-trading license.', flag:'Front company'},
      {ico:'✈', name:'Airway bill', text:'Hand-carried on a charter flight. Weight not recorded at departure.'} ]},
    { id:'A-5', kg:50, sup:'Golden Crescent Trading', origin:'"Recycled jewelry"', risk:2, best:['suspend','reject'], docs:[
      {ico:'🔥', name:'Assay report', text:'Purity 99.1%, much higher than typical scrap jewelry (58–75%).', flag:'Purity doesn\'t match "recycled" claim'},
      {ico:'📦', name:'Lot description', text:'Bars re-melted in transit "for convenience."', flag:'Re-melted: origin erased'},
      {ico:'🪪', name:'Supplier KYC', text:'Long-standing customer. Owner known to management.'} ]},
    { id:'A-6', kg:40, sup:'Ridgeway Metals', origin:'Declared: Eastern Ressa', risk:4, best:['reject'], docs:[
      {ico:'🪪', name:'Supplier KYC', text:'Director: "Col. A. Rook," who appears on the Saffra Sanctions List for financing an armed group.', flag:'Sanctioned director'},
      {ico:'📄', name:'Export permit', text:'Valid permit, correct weight.'},
      {ico:'🏦', name:'Payment record', text:'Wire routed through 3 banks in 3 countries.'} ]},
    { id:'A-7', kg:70, sup:'Orun Gold Refining FZE', origin:'Doré via Port Saffra', risk:2, best:['suspend','reject'], key:true, docs:[
      {ico:'📄', name:'Export paperwork', text:'Complete and consistent. Weights match.'},
      {ico:'🪪', name:'Supplier KYC', text:'Orun is 51% owned by Hydra Holdings Ltd, the shell behind Lumen Retail. Orun is not on the audited refiner list.', flag:'Owned by Hydra Holdings; unaudited'},
      {ico:'🏦', name:'Payment record', text:'Bank transfer. Nothing unusual.'} ]},
    { id:'A-8', kg:35, sup:'"A friend of the CEO"', origin:'Unknown', risk:3, best:['suspend','reject'], ceo:true, docs:[
      {ico:'✉', name:'Note from the CEO', text:'"This one\'s from an old friend. Just sign it. We need the volume."', flag:'Bypassing due diligence'},
      {ico:'❔', name:'KYC file', text:'Empty.', flag:'No KYC'},
      {ico:'❔', name:'Origin documents', text:'Not provided.'} ]},
  ];
  const STEPS = ['Management systems','Identify risk','Respond to risk','Independent audit','Public report'];
  const RESP = {
    accept:  { label:'✅ Accept', cls:'btn-mint' },
    mitigate:{ label:'🛠 Accept + mitigate', cls:'' },
    suspend: { label:'⏸ Suspend', cls:'' },
    reject:  { label:'⛔ Reject', cls:'btn-red' },
  };

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'level 3 · port saffra', title:'The Refinery Ledger',
      text:'You\'re the new compliance officer at <b>Aurum Crest Refinery</b>. Management wants <b>400 kg</b> refined this month. You have <b>16 review hours</b>. Once gold is melted, its origin is erased, so your signature is the last checkpoint.',
      chips:[['OECD 5-step','sun'],['8 lots','lime'],['volume target','red'],['feeds the boss ★','pink']],
      start:'Choose your policy ▸',
      onStart:()=>policy(root, api)
    });
  }

  function stepper(active){
    return `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:16px">${STEPS.map((s,i)=>`
      <div style="padding:8px 10px;border-radius:12px;font-size:12px;font-weight:700;border:1.5px solid ${i<=active?'var(--sun)':'var(--line)'};background:${i===active?'rgba(255,209,102,.12)':'transparent'};color:${i<=active?'var(--ink)':'var(--dim)'};transition:all .5s">
      <span class="pixel" style="font-size:9px;color:var(--sun)">STEP ${i+1}</span><br>${s}</div>`).join('')}</div>`;
  }

  function policy(root, api){
    st = { i:0, hours:16, vol:0, target:400, risk:0, decisions:[], res:{integrity:0,harm:0,pressure:0}, ev:0, events:{}, api };
    root.innerHTML = stepper(0) + `<div class="panel pop" style="max-width:860px;margin:0 auto">
      <h3>Step 1: Set your refinery's policy</h3><p class="muted">This shapes how much time you get and how management reacts.</p>
      <div class="g-grid g-3" style="margin-top:12px">
        ${[['strict','🛡 Strict','Full KYC on every supplier. +2 review hours. Management is wary of you from day one (+10 Pressure).'],
           ['standard','⚖ Standard','Industry-normal checks. 16 hours.'],
           ['lenient','🤝 Lenient','"Trust our long-term partners." −4 hours. Management loves you.']].map(p=>`
          <button class="panel pol" data-p="${p[0]}" style="text-align:left;transition:transform .3s var(--spring),border-color .2s"><div style="font-size:26px">${p[1].split(' ')[0]}</div><b style="font-size:18px">${p[1].split(' ').slice(1).join(' ')}</b><p class="muted" style="font-size:14px;margin:6px 0 0">${p[2]}</p></button>`).join('')}
      </div></div>`;
    $$('.pol',root).forEach(b=>{ b.onmouseenter=()=>{b.style.transform='translateY(-5px)'; b.style.borderColor='var(--sun)';}; b.onmouseleave=()=>{b.style.transform=''; b.style.borderColor='';};
      b.onclick=()=>{ const p=b.dataset.p; st.policy=p; if(p==='strict'){st.hours=18; st.res.pressure+=10; FinalBoss.apply({pressure:10});} if(p==='lenient'){st.hours=12;} beep('good'); lot(root); }; });
  }

  function gauge(){
    const pct = Math.min(1, st.vol/st.target);
    return `<svg viewBox="0 0 220 125" width="100%" style="max-width:260px;display:block;margin:auto">
      <path d="M30 105 A80 80 0 0 1 190 105" stroke="#2f2f36" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path id="rf-arc" d="M30 105 A80 80 0 0 1 190 105" stroke="url(#gg)" stroke-width="16" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-pct*100}" style="transition:stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)"/>
      <defs><linearGradient id="gg"><stop offset="0" stop-color="#c9a45c"/><stop offset="1" stop-color="#c26b5a"/></linearGradient></defs>
      <line class="needle" x1="110" y1="105" x2="40" y2="105" stroke="#ebe7df" stroke-width="3" stroke-linecap="round" style="transform-origin:110px 105px;transform:rotate(${pct*180}deg);transition:transform 1.1s cubic-bezier(.34,1.56,.64,1)"/>
      <circle cx="110" cy="105" r="6" fill="#ebe7df"/>
      <text x="110" y="78" text-anchor="middle" fill="#ebe7df" font-weight="800" font-size="22">${st.vol} kg</text>
      <text x="110" y="122" text-anchor="middle" fill="#9a968e" font-size="11">target ${st.target} kg</text></svg>`;
  }

  function goldBar(l){
    return `<svg viewBox="0 0 240 110" width="100%" style="max-width:260px;display:block;margin:auto" aria-hidden="true">
      <defs><linearGradient id="gb" x1="0" x2="1"><stop offset="0" stop-color="#b8860b"/><stop offset=".5" stop-color="#c9a45c"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
      <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="bc"><path d="M40 30 L200 30 L225 90 L15 90 Z"/></clipPath></defs>
      <path d="M40 30 L200 30 L225 90 L15 90 Z" fill="url(#gb)"/><path d="M40 30 L200 30 L190 42 L50 42 Z" fill="#ffe8a3" opacity=".6"/>
      <g clip-path="url(#bc)"><rect x="-80" y="20" width="50" height="80" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" from="-80" to="300" dur="2.4s" repeatCount="indefinite"/></rect></g>
      <text x="120" y="72" text-anchor="middle" font-family="monospace" font-weight="700" font-size="16" fill="#5c3d00">${l.id} · ${l.kg} kg</text></svg>`;
  }

  function lot(root){
    const l = LOTS[st.i]; st.opened=new Set(); st.decided=false;
    const pace = Math.round(st.target*(st.i/LOTS.length));
    root.innerHTML = stepper(st.i<1?1:2) + `
      ${st.msg?`<div class="callout warn" style="margin:0 0 14px">${st.msg}</div>`:''}
      <div class="g-grid g-2">
        <div class="panel" style="position:relative">
          <div class="row spread"><span class="chip sun">Lot ${st.i+1} / ${LOTS.length}</span><div class="row"><span class="stat">⏱ HOURS</span><div id="rf-h" style="display:flex;gap:3px">${Array.from({length:18},(_,k)=>k<(st.policy==='strict'?18:st.policy==='lenient'?12:16)?`<i style="width:8px;height:16px;border-radius:3px;background:${k<st.hours?'var(--sun)':'#333'};transition:background .4s"></i>`:'').join('')}</div></div></div>
          <div class="g-grid g-2e" style="align-items:center;margin:8px 0">
            <div>${goldBar(l)}</div>
            <div><h3 style="margin:0">${esc(l.sup)}</h3><p class="muted" style="margin:4px 0">${esc(l.origin)}</p>${l.ceo?'<span class="chip red">📞 the CEO is watching</span>':''}</div>
          </div>
          <div class="docs">${l.docs.map((d,k)=>`
            <div class="doc ${d.flag?'has-flag':''}" data-k="${k}" tabindex="0" role="button" aria-label="Open ${esc(d.name)}">
              <div class="face front"><span class="ico">📁</span><b>${esc(d.name)}</b><span class="muted" style="font-size:12px">review · 1h</span></div>
              <div class="face back"><b>${d.ico} ${esc(d.name)}</b>${esc(d.text)}${d.flag?`<div class="flag">🚩 ${esc(d.flag)}</div>`:''}</div></div>`).join('')}</div>
          <div class="stamp" id="rf-stamp"></div>
          <div class="row" id="rf-act" style="margin-top:16px">${Object.entries(RESP).map(([k,r])=>`<button class="btn ${r.cls}" data-r="${k}">${r.label}</button>`).join('')}</div>
          <div id="rf-fb"></div>
        </div>
        <div class="panel">
          <h3>Monthly volume</h3><div id="rf-gauge">${gauge()}</div>
          <p class="muted" style="text-align:center;font-size:13px;margin:4px 0 14px">expected pace by now: ${pace} kg</p>
          <h3>Red-flag checklist</h3>
          <ul style="padding-left:18px;margin:0;font-size:14px;display:grid;gap:4px;color:#d4d4d8">
            <li>Origin country produces less gold than it exports</li><li>Weight or purity doesn't add up</li><li>Cash or third-party payments</li>
            <li>Opaque or sanctioned owners</li><li>Re-melted / "recycled" without proof</li><li>Pressure to skip checks</li></ul>
          <div class="callout" style="font-size:14px"><b>Responses</b><br>Accept · Accept + mitigate (with conditions) · Suspend (pause pending info) · Reject (disengage)</div>
        </div>
      </div>`;
    st.msg = '';
    $$('.doc',root).forEach(d=>{
      const go=()=>{ const k=+d.dataset.k; if(st.decided||st.opened.has(k)) return;
        if(st.hours<=0){ d.classList.add('shake'); setTimeout(()=>d.classList.remove('shake'),450); toast('⏱ Out of review hours.'); return; }
        st.opened.add(k); st.hours--; d.classList.add('open'); beep('open');
        $$('#rf-h i').forEach((h,j)=>h.style.background=j<st.hours?'var(--sun)':'#333'); };
      d.onclick=go; d.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();go();} };
    });
    $$('[data-r]',root).forEach(b=>b.onclick=()=>respond(root,b.dataset.r));
  }

  async function respond(root, r){
    if(st.decided) return; st.decided=true;
    const l = LOTS[st.i]; const ok = l.best.includes(r);
    const stamp=$('#rf-stamp'); stamp.textContent = r==='accept'?'ACCEPTED':r==='mitigate'?'CONDITIONAL':r==='suspend'?'SUSPENDED':'REJECTED';
    stamp.classList.toggle('green', r==='accept'||r==='mitigate'); stamp.classList.add('go'); beep(ok?'good':'bad');
    let addRisk = 0;
    if(r==='accept'){ st.vol+=l.kg; addRisk=l.risk; }
    if(r==='mitigate'){ st.vol+=l.kg; addRisk = l.best.includes('mitigate')?0:Math.ceil(l.risk/2); }
    st.risk += addRisk;
    st.decisions.push({ id:l.id, r, risk:addRisk, ok });
    const found = l.docs.filter((d,k)=>d.flag&&st.opened.has(k));
    let msg;
    if(ok){ st.res.integrity+=6; FinalBoss.apply({integrity:6});
      if(r!=='accept' && r!=='mitigate'){ found.forEach(d=>{ FinalBoss.addEvidence('Refinery Ledger', d.flag, l.id+' · '+l.sup); st.ev++; }); }
      if(l.key && r!=='accept'){ FinalBoss.S.flags.orunref=true; FinalBoss.S.flags.hydra=true; }
      msg = { 'A-1':'A clean, well-documented lot. Accepting it is exactly what due diligence is for.',
              'A-2':'Good call. Mitigating instead of rejecting keeps legitimate artisanal miners in the formal market. Blanket "de-risking" pushes them toward smugglers.',
              'A-7':'Suspended. The paperwork was clean, but the <b>owner</b> wasn\'t. Orun ↔ Hydra Holdings is now revealed on the boss map. 🐍' }[l.id] || 'Correct. Those red flags are textbook, and this gold stays out of the legal market.';
    } else {
      if(r==='reject' && l.id==='A-2'){ msg='You rejected a certified co-op over a minor gap. 140 miners lose a legal buyer, and many will sell to smugglers instead. ("De-risking" has costs too.)'; st.res.harm+=5; FinalBoss.apply({harm:5}); }
      else if(r==='accept'||r==='mitigate'){ msg = `Risky gold entered your refinery. Once it's melted, nobody can trace it.`; }
      else { msg='Overly cautious. This lot was clean, so the refinery loses volume for nothing.'; st.res.pressure+=5; FinalBoss.apply({pressure:5}); }
    }
    if(l.ceo && r!=='accept'){ st.res.pressure+=15; FinalBoss.apply({pressure:15}); msg += ' <b>The CEO is furious</b> (+15 Pressure).'; }
    await sleep(450);
    $$('.doc',root).forEach(d=>{ d.classList.add('open'); setTimeout(()=>d.classList.add('revealed'),400); });
    $('#rf-act').innerHTML = `<button class="btn btn-lime" id="rf-next">${st.i<LOTS.length-1?'Next lot →':'To the audit →'}</button>`;
    $('#rf-fb').innerHTML = `<div class="callout ${ok?'good':'bad'}"><b>${ok?'✔':'✘'}</b> ${msg}</div>`;
    // refresh gauge
    const gw = $('#rf-gauge'); if(gw){ const tmp=document.createElement('div'); tmp.innerHTML=gauge(); const nw=tmp.firstElementChild; const old=gw.firstElementChild; old.querySelector('#rf-arc').style.strokeDashoffset = nw.querySelector('#rf-arc').getAttribute('stroke-dashoffset'); old.querySelector('.needle').style.transform = nw.querySelector('.needle').style.transform; old.querySelectorAll('text')[0].textContent = nw.querySelectorAll('text')[0].textContent; old.querySelectorAll('text')[1].textContent = nw.querySelectorAll('text')[1].textContent; }
    $('#rf-next').onclick=()=>{
      st.i++;
      const pace = Math.round(st.target*(st.i/LOTS.length));
      if(st.i===3 && !st.events.spike){ st.events.spike=true; st.target=500; st.msg='📈 <b>The gold price spikes</b> after a regional war breaks out. Management raises the monthly target to <b>500 kg</b>.'; }
      else if(st.i===5 && !st.events.dele){ st.events.dele=true; st.msg='🤝 <b>A trade delegation</b> from Eastern Ressa is in town. Your CEO reminds you that "rejecting their lots insults a partner."'; }
      else if(st.vol < pace - 60 && st.policy!=='lenient'){ st.res.pressure+=5; FinalBoss.apply({pressure:5}); st.msg = `📉 <b>Management:</b> "You're ${pace-st.vol} kg behind pace. Is compliance running this refinery now?" (+5 Pressure)`; }
      if(st.i>=LOTS.length) return audit(root);
      lot(root); root.scrollTo({top:0,behavior:'smooth'});
    };
  }

  async function audit(root){
    root.innerHTML = stepper(3) + `<div class="panel pop" style="max-width:900px;margin:0 auto">
      <h3>Step 4: Independent audit</h3><p class="muted">The auditor samples every lot you let into the refinery…</p>
      <div id="au-list" style="display:grid;gap:8px;margin-top:12px"></div>
      <div style="margin-top:16px"><div class="row spread"><b>Risk exposure</b><span id="au-score" class="pixel" style="font-size:14px">0</span></div><div class="meterbar" style="margin-top:6px"><i id="au-bar" style="background:linear-gradient(90deg,var(--sun),var(--red))"></i></div></div>
      <div id="au-next" style="margin-top:16px"></div></div>`;
    const list = $('#au-list'); let shown=0;
    for(const d of st.decisions){
      const l = LOTS.find(x=>x.id===d.id);
      const accepted = d.r==='accept'||d.r==='mitigate';
      const row = document.createElement('div');
      row.className='pop'; row.style.cssText=`display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:12px;background:var(--card2);border-left:4px solid ${!accepted?'#52525b':d.risk?'var(--red)':'var(--mint)'}`;
      row.innerHTML = `<span><b>${l.id}</b> ${esc(l.sup)} <span class="muted">· ${d.r}</span></span><span>${!accepted?'<span class="chip">not refined</span>':d.risk?`<span class="chip red">⚠ risk ${d.risk}</span>`:'<span class="chip mint">✓ clean</span>'}</span>`;
      list.appendChild(row); if(accepted) { shown+=d.risk; $('#au-score').textContent = shown; $('#au-bar').style.width = Math.min(100, shown/12*100)+'%'; }
      beep(d.risk?'bad':'tap'); await sleep(380);
    }
    $('#au-next').innerHTML = `<div class="callout ${st.risk<=1?'good':'bad'}">${st.risk<=1?'The audit passes. Your controls held.':`The audit finds <b>${st.risk} risk points</b> of gold with no traceable origin, and some of it may have financed armed groups.`}</div><button class="btn btn-lime" style="margin-top:12px" id="au-go">Step 5: Write the public report →</button>`;
    $('#au-go').onclick=()=>report(root);
  }

  function report(root){
    root.innerHTML = stepper(4) + `<div class="panel pop" style="max-width:900px;margin:0 auto">
      <h3>Step 5: Public report</h3><p class="muted">Pick the paragraph that goes into this year's responsible-sourcing report.</p>
      <div style="display:grid;gap:10px;margin-top:12px">
        ${[['honest','"We reviewed 8 lots, suspended or rejected several with red flags, and the audit found residual risk, which we disclose here with our remediation plan."'],
           ['vague','"Aurum Crest is committed to responsible sourcing and continuously strengthens its due-diligence processes."'],
           ['white','"All gold refined by Aurum Crest is 100% conflict-free."']].map(o=>`<button class="panel rp" data-o="${o[0]}" style="text-align:left;font-size:16px;transition:transform .3s var(--spring),border-color .2s">${o[1]}</button>`).join('')}
      </div></div>`;
    $$('.rp',root).forEach(b=>{ b.onmouseenter=()=>{b.style.transform='translateX(6px)';b.style.borderColor='var(--sun)';}; b.onmouseleave=()=>{b.style.transform='';b.style.borderColor='';}; b.onclick=()=>end(root,b.dataset.o); });
  }

  function end(root, rep){
    const hit = st.vol >= st.target, clean = st.risk<=1;
    let mult = rep==='white' && !clean ? 2 : 1;
    const harm = st.risk*4*mult; st.res.harm+=harm; FinalBoss.apply({harm, integrity: rep==='honest'?8:0, pressure: rep==='white'&&!clean?15:0});
    const title = hit&&clean ? 'Clean & profitable' : !hit&&clean ? 'Principled' : hit&&!clean ? 'Laundering conduit' : 'The worst of both ✘✘';
    const note = hit&&clean ? 'rare air' : !hit&&clean ? '…and you\'re being "managed out"' : 'delisted';
    st.api.finish();
    endScreen(root, {
      note, title,
      stats:[[st.vol,'kg refined'],[st.target,'kg target'],[st.risk,'risk points'],[st.ev,'evidence']],
      blocks:[
        ['', `<b>Why this is so hard:</b> the only clean lots added up to 180 kg, well short of the target. Hitting the number meant taking risky gold. Refineries are a <b>choke point</b>: after the melt, nothing is left to trace.`],
        rep==='white'&&!clean?['bad','Your "100% conflict-free" claim was false, and the audit proved it. Whitewashing doubled the damage.']:rep==='honest'?['good','You disclosed honestly. That\'s step 5, and it builds trust for next year.']:['warn','A vague report: technically true, practically useless.'],
        ['warn','<b>Discuss:</b> When did volume pressure change your decisions? Is rejecting all artisanal gold ethical? Why do trading hubs attract this gold, and who benefits from the system staying opaque?']
      ],
      actions:[{label:'Next: Sanctions Summit ▸', cls:'btn-lime', fn:()=>st.api.openLevel('summit')},{label:'Replay', fn:()=>mount(root, st.api)},{label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
    });
  }

  FinalBoss.registerLevel({ id:'refinery', num:'03', order:3, star:true, title:'The Refinery Ledger', accent:'var(--sun)', minutes:12, teaches:'OECD 5-step · conflict gold',
    blurb:'You are a gold refinery\'s compliance officer, with a monthly volume target and a CEO watching. Review the paperwork, accept or reject each lot, survive the audit, and decide how honest your public report is.',
    tags:[['compliance sim','sun'],['conflict gold','pink'],['OECD 5-step','lime']], mount });
})();
