/* L2 — Trace the Tiers */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, introScreen, endScreen } = FinalBoss.util;

  const METHODS = {
    trade:    { ico:'📦', name:'Shipment records', days:1, str:2, note:'Links buyer to seller' },
    registry: { ico:'🏢', name:'Corporate registry', days:1, str:2, note:'Owners & sister firms' },
    osint:    { ico:'📰', name:'Open-source / media', days:1, str:1, note:'Cheap, may be unverified' },
    audit:    { ico:'📋', name:'Audit report', days:2, str:1, note:'Tier 1 only' },
    satellite:{ ico:'🛰', name:'Satellite imagery', days:2, str:2, note:'Sees sites, not people' },
    interview:{ ico:'🗣', name:'Worker interviews', days:3, str:3, note:'Strongest, needs care' },
  };
  const TIERS = [
    { name:'Lumen Retail', role:'T0 · Brand', place:'Nordhaven', fog:1, ico:'🏬', clues:{
      trade:{type:'link', t:'Bill of lading: Brightloom Apparel → Lumen Retail, 18,000 hoodies.'},
      osint:{type:'context', t:'Sustainability report: "100% of Tier 1 factories audited." Says nothing about Tier 2 and beyond.'},
      registry:{type:'own', t:'Parent company: Hydra Holdings Ltd (offshore).', flag:'hydra'} }},
    { name:'Brightloom Apparel', role:'T1 · Cut & sew', place:'Velmora', fog:2, ico:'🧵', clues:{
      trade:{type:'link', t:'Export records: fabric bought from Velmora Knit & Dye.'},
      audit:{type:'context', t:'Announced audit: clean. The auditor spent 4 hours on site.'},
      satellite:{type:'labor', t:'Night imagery: a second, unregistered workshop next door is lit up 24/7.'},
      registry:{type:'labor', t:'That workshop belongs to the factory manager\'s brother: unregistered subcontracting.'},
      osint:{type:'herring', t:'Anonymous forum post alleging child labor. No names, no photos; the account was created yesterday.'},
      interview:{type:'labor', t:'Workers: peak-season orders go to the back workshop, where shifts run 14 hours.'} }},
    { name:'Velmora Knit & Dye', role:'T2 · Fabric', place:'Velmora', fog:3, ico:'🎨', clues:{
      trade:{type:'link', t:'Yarn certificate names Kestrel Spinning Co., Kestrel Province.'},
      registry:{type:'own', t:'Shares its address with "Pantheon Trading," a pass-through exporter.'},
      osint:{type:'herring', t:'A "report" alleging toxic dumping, funded by a rival mill.'},
      satellite:{type:'context', t:'Dye runoff visible in the river, but no labor signal.'} }},
    { name:'Kestrel Spinning Co.', role:'T3 · Yarn', place:'Kestrel Province', fog:4, ico:'🧶', clues:{
      trade:{type:'link', t:'Gin purchase ledger: cotton lint from farms across Kestrel Province.'},
      satellite:{type:'labor', t:'New dormitory blocks and a fence with watchtowers appeared within 18 months.'},
      osint:{type:'labor', t:'Job ads: "transferred workers, centrally managed, no leave during contract."'},
      interview:{type:'labor', t:'A former worker: "We could not leave on weekends. They collected our phones."'},
      registry:{type:'own', t:'Owned by Tidewell Investments, which is held through a trust.', flag:'tidewell'} }},
    { name:'Cotton farms', role:'T4 · Raw material', place:'Kestrel Province', fog:5, ico:'🌾', clues:{
      interview:{type:'labor', t:'Pickers say wages go to a "brigade manager" and are paid months later, if at all.'},
      satellite:{type:'labor', t:'Buses arrive under escort at harvest; temporary camps beside the fields.'},
      osint:{type:'context', t:'Provincial quota announcements for "labor transfer" during harvest.'} }},
  ];
  const TYPE = { link:['🔗 link','sky'], labor:['🚩 labor','red'], own:['🕸 ownership','lav'], context:['ℹ context',''], herring:['❓ unverified','sun'] };

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'level 2 · newsroom', title:'Trace the Tiers',
      text:'A viral video claims a popular hoodie is made with forced labor. The brand says its factories are audited. You have <b>14 days</b> to dig from the brand (Tier 0) down to the cotton field (Tier 4). The fog gets thicker the deeper you go.',
      chips:[['5 tiers','sky'],['6 methods','lime'],['2 sources to verify','red'],['feeds the boss ★','pink']],
      onStart:()=>{ st={ cur:0, days:14, fog:TIERS.map(t=>t.fog), got:TIERS.map(()=>({})), board:[], events:{}, api }; render(root); }
    });
  }
  const verified = i => Object.values(st.got[i]).filter(c=>c.type==='labor').length>=2;
  const hasLink = i => Object.values(st.got[i]).some(c=>c.type==='link');

  function render(root){
    root.innerHTML = `
      <div class="g-grid" style="grid-template-columns:minmax(260px,.9fr) 1.4fr">
        <div class="panel" style="position:relative;padding:18px 18px 18px 46px">
          <div style="position:absolute;left:22px;top:30px;bottom:30px;width:4px;background:#2f2f36;border-radius:4px"></div>
          <div id="tr-drill" style="position:absolute;left:22px;top:30px;width:4px;border-radius:4px;background:linear-gradient(var(--lime),var(--pink));height:0;transition:height 1s cubic-bezier(.2,.8,.2,1)"></div>
          <div id="tr-ladder" style="display:flex;flex-direction:column;gap:12px"></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="panel">
            <div class="row spread"><h3 id="tr-title" style="margin:0"></h3>
              <div class="row"><span class="stat">📅 DAYS</span><div id="tr-days" style="display:flex;gap:3px"></div></div></div>
            <p class="muted" id="tr-sub" style="margin:4px 0 14px"></p>
            <div id="tr-methods" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px"></div>
            <div class="row" style="margin-top:16px;gap:16px">
              <div class="die" id="tr-die">?</div>
              <div style="flex:1" id="tr-result"><span class="muted">Choose a method. Roll d6 + method strength. Beat <b>fog + 3</b> for a clue; <b>fog + 2</b> thins the fog.</span></div>
            </div>
            <div class="row" style="margin-top:16px">
              <button class="btn btn-lime" id="tr-deeper">▼ Go deeper</button>
              <button class="btn btn-pink" id="tr-publish">📰 Publish story</button>
            </div>
          </div>
          <div class="panel">
            <div class="row spread"><h3 style="margin:0">📌 Clue board</h3><span class="chip" id="tr-ver"></span></div>
            <div id="tr-board" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:12px"></div>
          </div>
        </div>
      </div>`;
    $('#tr-deeper').onclick=()=>{ if(!hasLink(st.cur)||st.cur>=4) return; st.cur++; beep('open'); toast(`▼ Down to ${TIERS[st.cur].role}`); update(root); };
    $('#tr-publish').onclick=()=>end(root);
    update(root);
  }

  function update(root){
    // ladder
    $('#tr-ladder').innerHTML = TIERS.map((t,i)=>{
      const f = st.fog[i], seen = i<=st.cur;
      const fogPx = !seen ? 7 : i===st.cur ? Math.max(0,f-1)*0.25 : Math.max(0,f-1)*0.6;
      return `<div style="position:relative;border-radius:14px;padding:14px 16px;background:${i===st.cur?'var(--card2)':'var(--card)'};border:1.5px solid ${i===st.cur?'var(--lime)':'var(--line)'};transition:all .5s;${i===st.cur?'transform:translateX(6px);box-shadow:0 0 0 4px rgba(198,244,50,.12)':''}">
        <span style="position:absolute;left:-33px;top:18px;width:18px;height:18px;border-radius:50%;background:${i<st.cur?'var(--pink)':i===st.cur?'var(--lime)':'#3a3a42'};border:3px solid var(--bg);transition:background .5s"></span>
        <div class="row spread"><span class="pixel" style="font-size:10px;color:var(--muted)">${t.role}</span>${verified(i)?'<span class="chip red pop">🚩 verified</span>':''}</div>
        <div style="font-weight:700;font-size:18px;margin-top:4px">${t.ico} ${seen?esc(t.name):'??????????'}</div>
        <div class="muted" style="font-size:13px">${seen?esc(t.place):'unknown'} · fog ${'▮'.repeat(f)}${'▯'.repeat(5-f)}</div>
        <div style="position:absolute;inset:0;border-radius:14px;pointer-events:none;backdrop-filter:blur(${fogPx}px);-webkit-backdrop-filter:blur(${fogPx}px);background:rgba(160,160,180,${seen?(i===st.cur?f*0.01:f*0.025):0.2});transition:all 1s"></div>
      </div>`; }).join('');
    const ladder = $('#tr-ladder');
    requestAnimationFrame(()=>{ const el = ladder.children[st.cur]; if(el) $('#tr-drill').style.height = (el.offsetTop + 24)+'px'; });
    const t = TIERS[st.cur];
    $('#tr-title').textContent = `${t.ico} ${t.name}`;
    $('#tr-sub').innerHTML = `${t.role} · ${esc(t.place)} · fog <b>${st.fog[st.cur]}</b>`;
    $('#tr-days').innerHTML = Array.from({length:14},(_,k)=>`<i style="width:9px;height:16px;border-radius:3px;background:${k<st.days?'var(--sky)':'#333'};transition:background .4s"></i>`).join('');
    $('#tr-methods').innerHTML = Object.entries(METHODS).map(([k,m])=>{
      const done = !!st.got[st.cur][k];
      return `<button class="tr-m" data-m="${k}" ${done||st.days<m.days||st.rolling?'disabled':''} style="text-align:left;padding:12px;border-radius:14px;background:${done?'#1d2b1d':'var(--card2)'};border:1.5px solid ${done?'var(--mint)':'var(--line)'};transition:transform .25s var(--spring),border-color .2s">
        <div style="font-size:22px">${m.ico}</div><div style="font-weight:700;font-size:14px">${m.name}</div>
        <div class="muted" style="font-size:12px">${m.note}</div>
        <div style="font-size:12px;margin-top:4px"><span class="chip" style="padding:1px 7px">${m.days}d</span> <span class="chip" style="padding:1px 7px">str ${m.str}</span>${done?' <span class="chip mint" style="padding:1px 7px">done</span>':''}</div></button>`; }).join('');
    $$('.tr-m').forEach(b=>{ b.onmouseenter=()=>{ if(!b.disabled) b.style.transform='translateY(-3px)'; }; b.onmouseleave=()=>b.style.transform=''; b.onclick=()=>investigate(root,b.dataset.m); });
    $('#tr-deeper').disabled = !hasLink(st.cur) || st.cur>=4 || st.rolling;
    $('#tr-deeper').textContent = st.cur>=4 ? '▼ Bottom of the chain' : hasLink(st.cur) ? `▼ Go deeper to ${TIERS[st.cur+1].role.split(' ·')[0]}` : '▼ Need a 🔗 link clue';
    const v = TIERS.filter((_,i)=>verified(i)).length;
    $('#tr-ver').textContent = `${v} tier${v===1?'':'s'} verified`;
    drawBoard();
  }

  function drawBoard(){
    const b = $('#tr-board');
    if(!st.board.length){ b.innerHTML='<p class="empty-note" style="font-size:22px">no clues yet</p>'; return; }
    b.innerHTML = st.board.map((c,i)=>`<div class="${i===st.board.length-1&&st.fresh?'pop':''}" style="background:#ece6d8;color:#1c1917;border-radius:8px;padding:10px 12px;font-size:13.5px;transform:rotate(${((i*53)%5)-2}deg);box-shadow:0 8px 16px rgba(0,0,0,.3)">
      <div class="row spread" style="margin-bottom:4px"><span style="font-family:var(--mono);font-size:11px">${TIERS[c.tier].role.split(' ·')[0]} · ${METHODS[c.m].ico}</span><span class="chip ${TYPE[c.type][1]}" style="padding:0 7px;font-size:11px;background:#fff">${TYPE[c.type][0]}</span></div>${esc(c.t)}</div>`).join('');
    st.fresh=false;
  }

  async function investigate(root, mk){
    const m = METHODS[mk], i = st.cur, t = TIERS[i];
    if(st.rolling || st.days < m.days) return;
    st.rolling = true; st.days -= m.days; update(root);
    const die = $('#tr-die'); die.classList.remove('roll'); void die.offsetWidth; die.classList.add('roll'); beep('tap');
    for(let k=0;k<8;k++){ die.textContent = 1+Math.floor(Math.random()*6); await sleep(80); }
    let roll = 1+Math.floor(Math.random()*6);
    if(mk==='audit' && i!==1){ roll = 0; }
    die.textContent = roll || '✕';
    const total = roll + m.str, need = st.fog[i] + 3;
    const clue = t.clues[mk];
    let html;
    if(mk==='audit' && i!==1){ html = `<b style="color:var(--red)">Blocked.</b> Audits only cover Tier 1 factories. Nobody audits ${esc(t.role.split('· ')[1])}.`; beep('bad'); }
    else if(total >= need){
      if(clue){
        st.got[i][mk] = clue; st.board.push({...clue, tier:i, m:mk}); st.fresh=true;
        if(clue.flag) FinalBoss.S.flags[clue.flag] = true;
        html = `<b style="color:var(--mint)">Clear!</b> ${roll}+${m.str}=${total} ≥ ${need}. New clue pinned.`; beep('good');
      } else { st.got[i][mk] = {type:'none'}; html = `<b>Clear, but nothing here.</b> ${m.name} turned up nothing at this tier.`; }
    } else if(total === need-1){
      st.fog[i] = Math.max(1, st.fog[i]-1);
      html = `<b style="color:var(--sun)">Partial.</b> ${roll}+${m.str}=${total}. You found a lead, and the fog thins to ${st.fog[i]}. Try again.`; beep('tap');
    } else { html = `<b style="color:var(--red)">Blocked.</b> ${roll}+${m.str}=${total} < ${need}. Dead end. Another method may work.`; beep('bad'); }
    const before = TIERS.filter((_,k)=>verified(k)).length;
    st.rolling = false; update(root);
    $('#tr-result').innerHTML = html;
    if(TIERS.filter((_,k)=>verified(k)).length > before){ toast(`🚩 ${t.role.split(' ·')[0]} verified: 2 independent labor sources`); burstAt($('#tr-ladder').children[i], 22); }
    await events(root);
    if(st.days<=0){ toast('📅 Out of days: time to publish.'); }
  }

  async function events(root){
    const used = 14 - st.days;
    if(used>=6 && !st.events.legal){
      st.events.legal = true;
      const anyV = TIERS.some((_,k)=>verified(k));
      if(!anyV){ st.days=Math.max(0,st.days-1); }
      $('#tr-result').insertAdjacentHTML('beforeend', `<div class="callout warn">⚖ <b>Legal letter from Lumen Retail:</b> "Publish and we sue." ${anyV?'You have a verified tier, so your editor backs you.':'Nothing is verified yet: legal review costs you 1 day.'}</div>`);
      update(root);
    }
    if(used>=10 && !st.events.cut){
      st.events.cut = true;
      $('#tr-result').insertAdjacentHTML('beforeend', `<div class="callout bad">✂ <b>Cut and run:</b> Lumen quietly drops Brightloom and moves orders elsewhere. 1,400 workers lose their jobs. Did that help anyone?</div>`);
    }
  }

  function end(root){
    const vTiers = TIERS.map((t,i)=>i).filter(verified);
    const herring = st.board.some(c=>c.type==='herring');
    const ownTide = !!FinalBoss.S.flags.tidewell && st.board.some(c=>c.flag==='tidewell');
    let title, note, cls;
    if(st.cur>=4 && vTiers.length>=2 && ownTide){ title='Airtight story.'; note='front page'; }
    else if(st.cur>=3 && vTiers.length>=1){ title='Solid story.'; note='published'; }
    else if(herring && !vTiers.length){ title='Retraction risk.'; note='legal is nervous'; }
    else if(st.cur<2){ title='No story yet.'; note='the trail went cold'; }
    else { title='Thin story.'; note='needs more sourcing'; }
    vTiers.forEach(i=>FinalBoss.addEvidence('Trace the Tiers', `${TIERS[i].role.split(' ·')[0]} labor abuse verified (2+ sources)`, TIERS[i].name));
    FinalBoss.apply({ integrity: vTiers.length*6 + (st.cur>=4?6:0), pressure: herring&&!vTiers.length?10:0 });
    st.api.finish();
    endScreen(root, {
      note, title,
      stats:[[TIERS[st.cur].role.split(' ·')[0],'deepest tier'],[vTiers.length,'tiers verified'],[st.board.length,'clues'],[14-st.days,'days used']],
      blocks:[
        ['', `<b>What you showed:</b> visibility drops at every tier. The brand's audits stopped at Tier 1, but the risk was at Tier 3 and Tier 4. ${ownTide?'You also traced Kestrel\'s owner to <b>Tidewell Investments</b>, which is now revealed on the boss map. 🐍':''}`],
        herring?['warn','You pinned an <b>unverified</b> clue. Journalists need two independent sources before publishing a labor claim.']:['good','You kept unverified claims off the story. Good sourcing discipline.'],
        ['warn','<b>Discuss:</b> Where did your visibility collapse? What would have fixed it: a law, more data, or better tech? When the brand "cut and ran," who lost?']
      ],
      actions:[{label:'Next: Refinery Ledger ▸', cls:'btn-lime', fn:()=>st.api.openLevel('refinery')},{label:'Replay', fn:()=>mount(root, st.api)},{label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
    });
  }

  FinalBoss.registerLevel({ id:'tiers', num:'02', order:2, star:true, title:'Trace the Tiers', accent:'var(--lime)', minutes:12, teaches:'Tier 0 → Tier 4 visibility',
    blurb:'A newsroom detective game. Follow a hoodie from the brand to the cotton field. Roll against the fog, collect clues, and verify each labor claim with two sources before you publish.',
    tags:[['detective','lime'],['dice','sun'],['corroboration','red']], mount });
})();
