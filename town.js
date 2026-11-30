/* L7 — Heavy Metal Town (fictional town inspired by legacy lead/zinc mining cases such as Kabwe) */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, tween, introScreen, endScreen } = FinalBoss.util;

  const DECADES = [
    { y:'1920s', price:1.0, owner:'Ferrum Colonial Mining Co.', extract:.85, lev:-10, text:'The mine opens. A colonial company holds the concession, and most of the profit leaves the country.' },
    { y:'1930s', price:0.6, text:'A global slump: metal prices crash.' },
    { y:'1940s', price:1.8, text:'War in distant countries: demand for lead soars. Ammunition, batteries, paint.' },
    { y:'1950s', price:1.6, text:'The boom continues. Investors want to double output, and expanding is free this decade.', freeExpand:true },
    { y:'1960s', price:1.2, owner:'National Metals Corp (state-owned)', extract:.35, lev:20, text:'Independence. The mine is nationalized, and more of the value now stays at home.' },
    { y:'1970s', price:0.8, owner:'Tidewell Investments (offshore)', extract:.85, lev:-15, text:'Debt crisis and privatization. A holding company called Tidewell buys the mine. Its owners are hidden behind a trust. 🐍', boss:true },
    { y:'1980s', price:0.3, owner:'— abandoned —', extract:0, closed:true, text:'Prices collapse and the mine closes. Tidewell walks away. The waste dumps stay.' },
    { y:'1990s', price:0.4, closed:true, informal:true, text:'To survive, residents start reprocessing the waste piles by hand. Informal mining begins.' },
    { y:'2000s', price:0.9, closed:true, lev:25, text:'An international study names Ferrum Ridge among the most polluted places on Earth. The world is watching.' },
    { y:'2010s', price:1.4, closed:true, final:true, text:'Zinc is now a "critical mineral" for the energy transition. A new company wants to reprocess the old waste. Final decision.' },
  ];
  const ACTIONS = [
    { k:'expand', ico:'⛏', name:'Expand production', cost:1, desc:'+revenue +jobs, much more dust' },
    { k:'cut', ico:'🔻', name:'Reduce production', cost:1, desc:'−dust, −jobs' },
    { k:'screen', ico:'🧪', name:'Health screening', cost:1, desc:'Reveal children\'s blood-lead levels. +trust' },
    { k:'remed', ico:'🧹', name:'Remediate a district', cost:2, desc:'−contamination. Costs 20 budget' },
    { k:'reloc', ico:'🏫', name:'Relocate school/clinic', cost:1, desc:'+child health, −trust (displacement)' },
    { k:'demand', ico:'📢', name:'Demand cleanup from owner', cost:1, desc:'Uses leverage. May fail' },
    { k:'legal', ico:'⚖', name:'Legal claim / world attention', cost:2, desc:'Resolves in 2 decades. Once only' },
    { k:'safe', ico:'🦺', name:'Support safe informal work', cost:1, desc:'+jobs; stops informal dust this decade', needsInformal:true },
  ];

  let st, raf;
  function mount(root, api){
    introScreen(root, {
      note:'level 7 · ferrum ridge', title:'Heavy Metal Town',
      text:'You are the town council of <b>Ferrum Ridge</b>, a (fictional) town built around a lead-and-zinc mine. You\'ll play <b>100 years in 10 turns</b>. Jobs and revenue arrive right away. Lead dust settles into the soil and stays there, and it shows up in children\'s health <i>later</i>.',
      chips:[['10 decades','sun'],['5 actions / decade','lime'],['delayed effects','red'],['inspired by Kabwe','pink']],
      onStart:()=>{ st={ d:0, prod:2, ap:5, budget:10, contam:0, health:96, healthKnown:false, trust:60, lev:30, informal:0, owner:'', extract:.85, legal:null, series:[], cumAbroad:0, cumLocal:0, used:{}, api, safeNow:false, msgs:[] }; turnStart(); render(root); }
    });
  }
  function unmount(){ cancelAnimationFrame(raf); }

  function turnStart(){
    const D = DECADES[st.d];
    if(D.owner){ st.owner=D.owner; st.extract=D.extract; }
    if(D.lev) st.lev = Math.max(0, Math.min(100, st.lev + D.lev));
    if(D.closed) st.prod = 0;
    if(D.informal) st.informal = Math.max(st.informal, 1);
    if(D.boss) FinalBoss.S.flags.tidewell = true;
    st.ap = 5; st.used = {}; st.safeNow=false;
    if(st.legal!==null && st.legal===st.d){ st.contam=Math.max(0,st.contam-20); st.budget+=40; st.lev=Math.min(100,st.lev+15); st.msgs.unshift('⚖ <b>The legal claim succeeds!</b> A cleanup fund is created: −20 contamination, +40 budget.'); st.legal=-1; }
  }

  function soilColor(c){ // brown -> grey-violet
    const a=[122,84,52], b=[92,82,96]; const t=Math.min(1,c/80);
    return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
  }
  function scene(){
    const D = DECADES[st.d]; const c = st.contam;
    const sky = D.closed ? '#1f1d22' : '#232a33';
    const kids = 10, sick = st.healthKnown ? Math.round((100-st.health)/100*kids) : 0;
    return `<div style="position:relative;border-radius:18px;overflow:hidden;border:1.5px solid var(--line)">
      <svg viewBox="0 0 900 300" width="100%" style="display:block">
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="#3a3740"/></linearGradient>
        <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="rgba(0,0,0,.25)"/></pattern></defs>
        <rect width="900" height="300" fill="url(#sky)"/>
        <circle cx="780" cy="60" r="28" fill="#c9a45c" opacity="${.9-c/140}"/>
        <path d="M0 200 L120 140 L220 190 L330 120 L430 200 Z" fill="#3b3548"/>
        <!-- tailings dumps -->
        <path d="M560 215 Q640 ${170-c*.4} 720 215 Z" fill="#6b5f72"/><path d="M690 215 Q760 ${185-c*.3} 830 215 Z" fill="#5e5466"/>
        <!-- smelter -->
        <g opacity="${D.closed?.55:1}">
          <rect x="430" y="140" width="110" height="75" fill="#45404f"/><rect x="450" y="60" width="22" height="90" fill="#3a3542"/><rect x="490" y="80" width="18" height="70" fill="#3a3542"/>
          <rect x="440" y="160" width="20" height="14" fill="${D.closed?'#222':'#c9a45c'}" opacity=".8"/><rect x="470" y="160" width="20" height="14" fill="${D.closed?'#222':'#c9a45c'}" opacity=".8"/><rect x="500" y="160" width="20" height="14" fill="${D.closed?'#222':'#c9a45c'}" opacity=".8"/>
          ${D.closed?'<text x="485" y="205" text-anchor="middle" font-size="12" fill="#bf513f" font-family="monospace">CLOSED</text>':''}
        </g>
        <!-- houses -->
        ${[40,105,170,235,300,365].map((x,i)=>`<g><rect x="${x}" y="${178}" width="50" height="37" fill="#8b7d6b"/><path d="M${x-4} 180 L${x+25} 160 L${x+54} 180 Z" fill="#6b4f3a"/><rect x="${x+18}" y="195" width="12" height="20" fill="#3a2f25"/></g>`).join('')}
        <!-- school -->
        <g><rect x="${st.used.relocDone?620:380}" y="188" width="40" height="27" fill="#d2ad5b" opacity=".85" style="transition:x 1s"/><text x="${st.used.relocDone?640:400}" y="205" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="#111" letter-spacing="1">SCHOOL</text></g>
        <!-- soil -->
        <rect y="215" width="900" height="85" fill="${soilColor(c)}" style="transition:fill 1.2s"/>
        <rect y="215" width="900" height="85" fill="url(#dots)" opacity="${Math.min(1,c/50)}"/>
        <text x="16" y="296" font-family="IBM Plex Mono, monospace" font-size="11" letter-spacing="1" fill="rgba(255,255,255,.6)">SOIL LEAD: ${'▮'.repeat(Math.round(c/10))}${'▯'.repeat(10-Math.round(c/10))}</text>
        <!-- kids -->
        ${Array.from({length:kids},(_,i)=>{ const cx=70+i*34, col = !st.healthKnown ? '#cfc9bd' : i<sick ? '#bf513f' : '#ebe7df';
          return `<g style="transition:opacity 1s" opacity="${st.healthKnown&&i<sick?.95:.8}"><circle cx="${cx}" cy="236" r="5" fill="${col}"/><path d="M${cx-7} 258 q0 -14 7 -14 q7 0 7 14 z" fill="${col}"/>${st.healthKnown?'':`<text x="${cx+9}" y="232" font-size="11" fill="#c9a45c" font-family="IBM Plex Mono, monospace">?</text>`}</g>`; }).join('')}
        <text x="${70}" y="276" font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.5" fill="rgba(255,255,255,.55)">CHILDREN · ${st.healthKnown?`${sick} OF ${kids} WITH ELEVATED BLOOD LEAD`:'NOT YET SCREENED'}</text>
        <text x="884" y="292" text-anchor="end" font-family="Newsreader, Georgia, serif" font-size="26" fill="#ebe7df">${D.y}</text>
      </svg>
      <canvas id="tw-smoke" width="900" height="300" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
    </div>`;
  }
  function smoke(){
    cancelAnimationFrame(raf);
    const cv = $('#tw-smoke'); if(!cv) return; const x = cv.getContext('2d');
    const P = [];
    const step = () => {
      const rate = st.prod*0.9 + (DECADES[st.d].informal? st.informal*0.4:0);
      for(let k=0;k<rate;k++){ if(Math.random()<.5) P.push({x:461+Math.random()*8, y:58, vx:.4+Math.random()*.6, vy:-.3-Math.random()*.4, r:6+Math.random()*6, a:.55}); if(st.prod>0 && Math.random()<.3) P.push({x:499,y:78,vx:.5+Math.random()*.5,vy:-.3,r:5,a:.5}); }
      if(DECADES[st.d].informal && Math.random()<.25*st.informal) P.push({x:600+Math.random()*180,y:200,vx:.3,vy:-.2,r:4,a:.35});
      x.clearRect(0,0,900,300);
      for(let i=P.length-1;i>=0;i--){ const p=P[i]; p.x+=p.vx; p.y+=p.vy; p.r+=.12; p.a-=.004;
        if(p.a<=0){ P.splice(i,1); continue; }
        x.fillStyle=`rgba(${150+st.contam*.5|0},${150-st.contam*.3|0},${140},${p.a})`; x.beginPath(); x.arc(p.x,p.y,p.r,0,Math.PI*2); x.fill(); }
      raf = requestAnimationFrame(step);
    };
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) step();
  }

  function statBar(label, v, col, hidden){
    return `<div><div class="row spread" style="font-size:13px"><span>${label}</span><b>${hidden?'??':Math.round(v)}</b></div><div class="meterbar" style="margin-top:4px"><i style="width:${hidden?0:Math.max(0,Math.min(100,v))}%;background:${col}"></i></div></div>`;
  }

  function render(root){
    const D = DECADES[st.d];
    const jobs = st.prod*25 + st.informal*12 + (st.safeNow?10:0);
    root.innerHTML = `
      <div class="row spread" style="margin-bottom:12px">
        <div class="row"><span class="chip sun">Decade ${st.d+1} / 10 · ${D.y}</span><span class="chip">${esc(st.owner)}</span></div>
        <div class="row"><span class="stat">ACTIONS</span><div style="display:flex;gap:4px">${Array.from({length:5},(_,k)=>`<i style="width:14px;height:14px;border-radius:50%;background:${k<st.ap?'var(--lime)':'#333'};transition:background .3s"></i>`).join('')}</div></div>
      </div>
      ${scene()}
      <div class="callout ${D.boss?'bad':D.closed?'warn':''}" style="margin-top:12px"><b>${D.y}:</b> ${D.text} <span class="muted">Metal price ×${D.price}</span></div>
      ${st.msgs.length?`<div class="callout good">${st.msgs[0]}</div>`:''}
      <div class="g-grid g-2" style="margin-top:14px">
        <div class="panel"><h3>Council actions</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px">${ACTIONS.map(a=>{
            const dis = st.ap<a.cost || (D.closed&&(a.k==='expand'||a.k==='cut')) || (a.k==='cut'&&st.prod<=0) || (a.k==='expand'&&st.prod>=4) || (a.k==='legal'&&st.legal!==null) || (a.k==='screen'&&st.healthKnown) || (a.k==='remed'&&st.budget<20) || (a.needsInformal&&!st.informal) || (a.k==='reloc'&&st.used.reloc) || (a.k==='demand'&&st.used.demand) || D.final;
            const cost = a.k==='expand'&&D.freeExpand ? 0 : a.cost;
            return `<button class="tw-a" data-a="${a.k}" ${dis?'disabled':''} style="text-align:left;padding:10px 12px;border-radius:14px;background:var(--card2);border:1.5px solid var(--line);transition:transform .25s var(--spring),border-color .2s">
              <div class="row spread"><span style="font-size:20px">${a.ico}</span><span class="chip" style="padding:0 7px;font-size:11px">${cost} ⚡</span></div><b style="font-size:14px">${a.name}</b><div class="muted" style="font-size:12px">${a.desc}</div></button>`; }).join('')}</div>
          <div class="row" style="margin-top:14px;justify-content:flex-end">${D.final?'':`<button class="btn btn-lime" id="tw-next">End decade ▸</button>`}</div>
          ${D.final?`<div class="callout warn"><b>Final decision: reprocessing the tailings for "green" zinc.</b><div class="row" style="margin-top:10px">
            <button class="btn btn-mint" data-f="cond">✅ Yes, with cleanup bond & health monitoring</button><button class="btn" data-f="free">💰 Yes, no conditions (fast money)</button><button class="btn btn-red" data-f="no">✋ No, remediate first</button></div></div>`:''}
        </div>
        <div class="panel" style="display:grid;gap:12px;align-content:start"><h3 style="margin:0">Ferrum Ridge</h3>
          ${statBar('💰 Council budget', st.budget, 'var(--sun)')}
          ${statBar('👷 Jobs', jobs, 'var(--sky)')}
          ${statBar('🧒 Child health', st.health, 'var(--mint)', !st.healthKnown)}
          ${statBar('☠ Soil contamination', st.contam, 'var(--red)')}
          ${statBar('🏛 Community trust', st.trust, 'var(--lav)')}
          ${statBar('🌍 Leverage vs owners', st.lev, 'var(--pink)')}
          <p class="note" style="font-size:19px;margin:0">${st.healthKnown?'health is visible now':'nobody has tested the children yet…'}</p>
        </div>
      </div>`;
    smoke();
    $$('.tw-a').forEach(b=>{ b.onmouseenter=()=>{ if(!b.disabled){ b.style.transform='translateY(-3px)'; b.style.borderColor='var(--lime)'; } }; b.onmouseleave=()=>{ b.style.transform=''; b.style.borderColor=''; }; b.onclick=()=>act(root,b.dataset.a); });
    if($('#tw-next')) $('#tw-next').onclick=()=>endDecade(root);
    $$('[data-f]').forEach(b=>b.onclick=()=>final(root,b.dataset.f));
  }

  function act(root, k){
    const a = ACTIONS.find(x=>x.k===k), D = DECADES[st.d];
    const cost = k==='expand'&&D.freeExpand ? 0 : a.cost;
    if(st.ap<cost) return; st.ap-=cost; beep('tap');
    let m='';
    if(k==='expand'){ st.prod=Math.min(4,st.prod+1); m='⛏ Output expanded. The chimneys run hotter.'; }
    if(k==='cut'){ st.prod=Math.max(0,st.prod-1); m='🔻 Output reduced.'; }
    if(k==='screen'){ st.healthKnown=true; st.trust=Math.min(100,st.trust+5); m = `🧪 Screening results are in: child health is <b>${Math.round(st.health)}/100</b>. ${st.health<70?'Many children have elevated blood-lead levels.':'So far, so good.'}`; }
    if(k==='remed'){ st.budget-=20; st.contam=Math.max(0,st.contam-10); m='🧹 One district\'s topsoil replaced. Contamination −10.'; }
    if(k==='reloc'){ st.used.reloc=true; st.used.relocDone=true; st.health=Math.min(100,st.health+5); st.trust=Math.max(0,st.trust-6); m='🏫 The school moved upwind. Child health +5, but families are displaced.'; }
    if(k==='demand'){ st.used.demand=true; const chance = (D.closed?.5:1)*st.lev/100; if(Math.random()<chance){ st.contam=Math.max(0,st.contam-15); st.lev=Math.min(100,st.lev+5); m='📢 <b>The owner pays for a cleanup!</b> Contamination −15.'; beep('good'); } else { st.lev=Math.max(0,st.lev-5); st.trust=Math.max(0,st.trust-3); m=`📢 The owner refuses${D.closed?' (it no longer exists: who do you even sue?)':''}. Leverage −5.`; beep('bad'); } }
    if(k==='legal'){ st.legal=Math.min(9, st.d+2); m='⚖ Legal claim filed. It will resolve in 2 decades.'; }
    if(k==='safe'){ st.safeNow=true; st.budget=Math.max(0,st.budget-5); m='🦺 Protective gear and a safe-processing site for informal workers this decade.'; }
    st.msgs.unshift(m); render(root);
  }

  async function endDecade(root){
    const D = DECADES[st.d];
    const value = st.prod*D.price*10;
    const abroad = value*st.extract, local = value-abroad;
    st.budget = Math.min(100, st.budget + local);
    st.cumAbroad += abroad; st.cumLocal += local;
    const informalDust = D.informal || st.d>=7 ? (st.safeNow?0:st.informal*3) : 0;
    st.contam = Math.max(0, Math.min(100, st.contam + st.prod*3.2 + informalDust - 0.5));
    const target = 100 - st.contam*0.9;
    const prevH = st.health;
    st.health = Math.max(0, Math.min(100, st.health + (target - st.health)*0.45));
    if(st.healthKnown && st.health<60) st.trust=Math.max(0,st.trust-5);
    if(st.prod===0 && !st.informal) st.trust=Math.max(0,st.trust-4);
    st.series.push({ y:D.y, abroad:st.cumAbroad, local:st.cumLocal, health:st.health, contam:st.contam });
    st.msgs = [ `${D.y} ends: the mine earned <b>${value.toFixed(0)}</b>, and <b>${abroad.toFixed(0)}</b> of that left the country. ${st.healthKnown?`Child health ${prevH>st.health?'fell':'moved'} to ${Math.round(st.health)}.`:'Child health: unknown.'}` ];
    beep('open');
    st.d++;
    if(st.d>=DECADES.length) return;
    turnStart(); render(root);
    if(DECADES[st.d].boss) toast('🐍 Tidewell Investments owns the mine now (linked on the boss map)');
    root.scrollTo({top:0, behavior:'smooth'});
  }

  function final(root, f){
    const D = DECADES[st.d];
    if(f==='cond'){ st.contam=Math.max(0,st.contam-22); st.prod=2; st.extract=.5; }
    if(f==='free'){ st.contam=Math.min(100,st.contam+14); st.prod=3; st.extract=.88; }
    if(f==='no'){ st.contam=Math.max(0,st.contam-12); st.budget=Math.max(0,st.budget-10); }
    const value = st.prod*D.price*10, abroad = value*st.extract; st.cumAbroad+=abroad; st.cumLocal+=value-abroad;
    st.health = Math.max(0, Math.min(100, st.health + ((100-st.contam*0.9) - st.health)*0.45));
    st.series.push({ y:D.y, abroad:st.cumAbroad, local:st.cumLocal, health:st.health, contam:st.contam });
    cancelAnimationFrame(raf);
    let title, note;
    if(f==='free'){ title='Repeat.'; note='same story, new mineral'; }
    else if(st.contam<35 && st.health>65){ title='Repair.'; note='the soil is healing'; }
    else if(st.contam<60){ title='Partial justice.'; note='some repair, ongoing exposure'; }
    else { title='Sacrifice zone.'; note='value extracted, harm left behind'; }
    FinalBoss.apply({ integrity: f==='cond'?10:f==='no'?6:0, harm: Math.round(st.contam/6) });
    FinalBoss.addEvidence('Heavy Metal Town', 'Tidewell Investments owned the mine, then abandoned it', '1970s privatization');
    st.api.finish();
    endScreen(root, {
      note, title,
      stats:[[Math.round(st.cumAbroad),'value captured abroad'],[Math.round(st.cumLocal),'value kept locally'],[Math.round(st.contam),'soil contamination'],[Math.round(st.health),'child health']],
      blocks:[['', `<b>The asymmetry chart.</b> Who captured the value vs. who carried the cost, decade by decade.<div id="tw-chart" style="margin-top:12px"></div>`],
        ['warn','<b>Discuss:</b> Why did delayed health effects make it easier to keep expanding? When ownership changed hands five times, who was liable for the past? Is reprocessing for "green" zinc a just transition, and under what conditions?']],
      actions:[{label:'Final: face the boss ☠', cls:'btn-red', fn:()=>st.api.openLevel('boss')},{label:'Replay', fn:()=>mount(root, st.api)},{label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
    });
    chart();
  }

  function chart(){
    const s = st.series, W=900, H=260, pad=40, padR=90, n=s.length;
    const maxV = Math.max(10, ...s.map(p=>Math.max(p.abroad,p.local)));
    const X = i => pad + i*(W-pad-padR)/(n-1), Yv = v => H-pad - v/maxV*(H-pad*2), Yh = v => H-pad - v/100*(H-pad*2);
    const path = (f) => s.map((p,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${f(p).toFixed(1)}`).join(' ');
    const svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;background:var(--card2);border-radius:14px">
      ${[0,.25,.5,.75,1].map(t=>`<line x1="${pad}" x2="${W-padR}" y1="${H-pad-t*(H-pad*2)}" y2="${H-pad-t*(H-pad*2)}" stroke="#3a3a42"/>`).join('')}
      ${s.map((p,i)=>`<text x="${X(i)}" y="${H-14}" text-anchor="middle" font-size="11" fill="#9a968e">${p.y}</text>`).join('')}
      <path class="ln" d="${path(p=>Yv(p.abroad))}" stroke="#d2ad5b" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="ln" d="${path(p=>Yv(p.local))}" stroke="#7f9cb8" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="ln" d="${path(p=>Yh(p.health))}" stroke="#77a593" stroke-width="2.5" fill="none" stroke-dasharray="0" stroke-linecap="round"/>
      <path class="ln" d="${path(p=>Yh(p.contam))}" stroke="#bf513f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <g font-size="12" font-weight="700">
        <text x="${X(n-1)+6}" y="${Yv(s[n-1].abroad)}" fill="#d2ad5b">abroad</text><text x="${X(n-1)+6}" y="${Yv(s[n-1].local)+4}" fill="#7f9cb8">local</text>
        <text x="${X(n-1)+6}" y="${Yh(s[n-1].health)}" fill="#77a593">health</text><text x="${X(n-1)+6}" y="${Yh(s[n-1].contam)+4}" fill="#bf513f">soil lead</text></g>
    </svg>
    <div class="row" style="margin-top:8px;font-size:12px"><span class="chip sun">cumulative value captured abroad</span><span class="chip sky">cumulative value kept locally</span><span class="chip mint">child health (0–100)</span><span class="chip red">soil contamination (0–100)</span></div>`;
    const el = document.getElementById('tw-chart'); if(!el) return; el.innerHTML = svg;
    el.querySelectorAll('.ln').forEach((p,i)=>{ const L=p.getTotalLength(); p.style.strokeDasharray=L; p.style.strokeDashoffset=L; p.getBoundingClientRect(); p.style.transition=`stroke-dashoffset 1.8s ${i*.25}s cubic-bezier(.2,.8,.2,1)`; p.style.strokeDashoffset=0; });
  }

  FinalBoss.registerLevel({ id:'town', num:'07', order:7, title:'Heavy Metal Town', accent:'var(--red)', minutes:12, teaches:'Externalities · intergenerational harm',
    blurb:'Run a mining town through 100 years of booms, busts, and changing owners. Jobs arrive right away, while lead poisoning builds up in the soil. Ends with a chart of who captured the value and who carried the cost.',
    tags:[['town sim','red'],['Kabwe-inspired','pink'],['asymmetry chart','sky']], mount, unmount });
})();
