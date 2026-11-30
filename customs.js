/* L1 — Customs Desk */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, introScreen, endScreen } = FinalBoss.util;

  const CASES = [
    { id:'S-101', color:'#c26b5a', product:'Cotton t-shirts, 18,000 units', origin:'Republic of Velmora', importer:'Lumen Retail', supplier:'Brightloom Apparel',
      docs:[
        {ico:'🧾', name:'Commercial invoice', text:'18,000 crew-neck tees, 100% cotton. Unit price $1.42. Seller: Brightloom Apparel, Velmora.'},
        {ico:'🧶', name:'Yarn mill certificate', text:'Yarn spun by Kestrel Spinning Co., industrial park, KESTREL PROVINCE. Cotton lint: local.', flag:'R1: input from Kestrel Province'},
        {ico:'🔍', name:'Factory audit summary', text:'Cut-and-sew factory audited in 2026. No major findings. Scope: Tier 1 only.'},
      ], answer:'detain', key:'kestrel',
      lesson:'The finished garment looked clean, but the yarn came from a region where forced labor is presumed. Tier 1 audits often miss what happens further up the chain. That\'s why import bans focus on traceability, not just factory audits.' },
    { id:'S-102', color:'#7f9cb8', product:'Solar modules, 4 containers', origin:'Nordhaven', importer:'Sunfield Energy', supplier:'Halcyon PV',
      docs:[
        {ico:'📦', name:'Bill of lading', text:'4 × 40ft HC. Port of loading: Nordhaven. Consignee: Sunfield Energy.'},
        {ico:'🗺', name:'Polysilicon traceability map', text:'Polysilicon → wafer → cell → module documented with batch IDs. Quartz: audited mine, Nordhaven. Third-party isotopic test attached.'},
        {ico:'👷', name:'Supplier labor policy', text:'No recruitment fees. Workers keep their own passports. Independent grievance line. Last audit unannounced.'},
      ], answer:'release',
      lesson:'Full traceability to the raw material, plus independent testing, is the kind of evidence that can rebut a forced-labor presumption. Not every shipment is guilty, and over-detention has real costs.' },
    { id:'S-103', color:'#c9a45c', product:'Gold bars, 12 kg', origin:'Artisanal mines, Eastern Ressa', importer:'Meridian Bullion', supplier:'Orun Gold Refining FZE',
      docs:[
        {ico:'📄', name:'Export permit', text:'Permit for 7.5 kg doré. Issued by Eastern Ressa Ministry of Mines.', flag:'Weight mismatch: 7.5 kg permitted vs 12 kg shipped'},
        {ico:'🏅', name:'Refinery accreditation', text:'Orun Gold Refining FZE: NOT on the audited refiner list. Accreditation "pending" since 2023.', flag:'R2: unaudited refinery'},
        {ico:'✈', name:'Airway bill', text:'Hand-carried through two transit hubs. Courier paid in cash.'},
      ], answer:'detain', key:'orunref',
      lesson:'Conflict gold is often "laundered" through refineries in trading hubs, where it\'s mixed with other gold and its origin is lost. Mismatched weights and unaudited refiners are classic red flags under OECD due-diligence guidance.' },
    { id:'S-104', color:'#77a593', product:'Frozen shrimp, 2,000 kg', origin:'Port Ressa', importer:'Lumen Retail (private label)', supplier:'Lantern Fisheries Corp',
      docs:[
        {ico:'🦐', name:'Catch certificate', text:'Vessel: SEA LANTERN 7. Catch area: high seas. Transshipped at sea to a refrigerated cargo vessel.'},
        {ico:'📋', name:'Crew manifest', text:'22 crew. Note: "Passports held by captain for safekeeping." Last port call: 14 months ago.', flag:'ILO: retention of ID documents + isolation'},
        {ico:'💸', name:'Wage ledger', text:'Wages "paid on contract completion." Deductions: recruitment fee, food, gear.', flag:'ILO: withholding of wages + debt bondage'},
      ], answer:'detain', key:'seaop',
      lesson:'Forced labor at sea is hard to detect: vessels can stay out for months and transfer their catch to other ships. Confiscated passports and delayed wages are two of the 11 ILO indicators.' },
    { id:'S-105', color:'#9b92b6', product:'Laptops, 3,200 units', origin:'Taliva', importer:'Arcpoint Electronics', supplier:'Novex Assembly',
      docs:[
        {ico:'🧾', name:'Commercial invoice', text:'3,200 laptops. HS code typed as 8741.30 (correct code: 8471.30).'},
        {ico:'⛏', name:'Responsible minerals report', text:'Smelters for tin, tantalum, tungsten, and gold are all on audited lists. Cobalt mapped to its refiner.'},
        {ico:'🗣', name:'Worker survey', text:'Independent worker-voice survey, 1,100 respondents. Overtime within legal limits. No fees.'},
      ], answer:'release',
      lesson:'A typo in an HS code is a paperwork problem, not a forced-labor indicator. Detaining here would add pressure without protecting anyone. The skill is telling noise apart from real signals.' },
    { id:'S-106', color:'#bf513f', product:'Tomato paste, 40 t', origin:'Velmora', importer:'Casa Verde Foods', supplier:'Redfield Agro',
      docs:[
        {ico:'🌱', name:'Phytosanitary certificate', text:'Product free of listed pests. Issued by the Velmora Agriculture Ministry.'},
        {ico:'🤝', name:'Labor contractor agreement', text:'Seasonal pickers recruited by a third-party agent. Fee: 3 months\' wages, repaid through payroll deductions.', flag:'ILO: debt bondage'},
        {ico:'🏚', name:'Housing inspection', text:'Workers housed on site. Gate locked 22:00–06:00. Leaving requires a supervisor\'s pass.', flag:'ILO: restriction of movement'},
      ], answer:'detain',
      lesson:'Recruitment fees that workers must repay create debt bondage, even when wages look normal on paper. Locked housing restricts movement. Both are ILO indicators.' },
    { id:'S-107', color:'#d2ad5b', product:'Green coffee beans, 19 t', origin:'Taliva Highlands', importer:'Slow Bean Roasters', supplier:'Altura Cooperative',
      docs:[
        {ico:'📍', name:'Co-op membership list', text:'412 smallholder members; GPS boundaries provided for each farm.'},
        {ico:'✅', name:'Certification', text:'Third-party certified, renewed this year. Child labor remediation program active.'},
        {ico:'💰', name:'Price sheet', text:'Paid above minimum price. Premium distributed by member vote.'},
      ], answer:'release',
      lesson:'Farm-level mapping and remediation programs that actually work are the kind of evidence importers should ask for. Release it, and keep monitoring.' },
  ];

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'level 1 · port of entry', title:'Customs Desk',
      text:'Shipments roll in. You have <b>12 inspection hours</b> for the whole shift, and each document takes 1 hour to open. Release or detain each one. Releasing forced-labor goods causes Harm. Detaining clean goods causes diplomatic Pressure.',
      chips:[['7 shipments','sky'],['12 hours','sun'],['feeds the boss ★','pink']],
      onStart:()=>{ st={i:0,hours:12,detained:0,firedEvent:false,res:{integrity:0,harm:0,pressure:0},ev:0,correct:0,api}; render(root); }
    });
  }

  function scene(c){
    return `<svg viewBox="0 0 900 170" width="100%" style="display:block;border-radius:16px;background:linear-gradient(#17191d,#131418)" aria-hidden="true">
      <defs><pattern id="wv" width="40" height="10" patternUnits="userSpaceOnUse"><path d="M0 5 Q10 0 20 5 T40 5" stroke="#7f9cb8" stroke-opacity=".18" fill="none" stroke-width="2"/></pattern></defs>
      <rect y="130" width="900" height="40" fill="#141c24"/><rect y="130" width="900" height="40" fill="url(#wv)"><animate attributeName="x" from="0" to="-40" dur="2s" repeatCount="indefinite"/></rect>
      <rect y="118" width="900" height="14" fill="#3f3f46"/>
      <g stroke="#c9a45c" stroke-width="5" fill="none"><path d="M120 118 V20 H330"/><path d="M120 40 L170 20"/></g>
      <line id="cs-cable" x1="300" y1="20" x2="300" y2="60" stroke="#9a968e" stroke-width="2"/>
      <g id="cs-box" style="transition:transform 1.1s cubic-bezier(.2,.8,.2,1);transform:translateX(560px)">
        <rect x="380" y="64" width="150" height="54" rx="4" fill="${c.color}"/>
        ${[0,1,2,3,4,5,6].map(k=>`<rect x="${388+k*20}" y="70" width="6" height="42" fill="rgba(0,0,0,.18)"/>`).join('')}
        <text x="455" y="98" font-family="monospace" font-size="15" font-weight="700" fill="#141414" text-anchor="middle">${c.id}</text>
      </g>
      <g font-family="IBM Plex Mono, monospace" font-size="10" letter-spacing="1.5" fill="#6b6862"><text x="20" y="150">◀ RELEASE</text><text x="820" y="150">HOLD ▼</text></g>
      <rect x="760" y="96" width="120" height="22" fill="none" stroke="#bf513f" stroke-dasharray="6 4"/>
    </svg>`;
  }

  function render(root){
    const c = CASES[st.i];
    st.opened = new Set(); st.decided=false;
    root.innerHTML = `
      ${st.event?`<div class="callout warn" style="margin:0 0 14px">☎ <b>The Trade Minister of Velmora is on line 2.</b> "Your detentions are damaging our partnership. We expect goods to be released faster." <span class="muted">(+10 Pressure)</span></div>`:''}
      <div class="row spread" style="margin-bottom:10px"><div class="row"><span class="chip sky">Shipment ${st.i+1} / ${CASES.length}</span><span class="chip">${esc(c.id)}</span></div>
        <div class="row"><span class="stat">⏱ HOURS</span><div style="display:flex;gap:4px" id="cs-hours">${Array.from({length:12},(_,k)=>`<i style="width:12px;height:18px;border-radius:3px;background:${k<st.hours?'var(--sun)':'#333'};transition:background .4s"></i>`).join('')}</div></div></div>
      ${scene(c)}
      <div class="g-grid g-2" style="margin-top:16px">
        <div class="panel" style="position:relative">
          <h3>${esc(c.product)}</h3>
          <p class="muted" style="margin-top:-4px">Origin: <b>${esc(c.origin)}</b> · Importer: ${esc(c.importer)} · Supplier: ${esc(c.supplier)}</p>
          <div class="docs" id="cs-docs">${c.docs.map((d,k)=>`
            <div class="doc ${d.flag?'has-flag':''}" data-k="${k}" tabindex="0" role="button" aria-label="Open ${esc(d.name)} (costs 1 hour)">
              <div class="face front"><span class="ico">📁</span><b>${esc(d.name)}</b><span class="muted" style="font-size:12px">click to inspect · 1h</span></div>
              <div class="face back"><b>${d.ico} ${esc(d.name)}</b>${esc(d.text)}${d.flag?`<div class="flag">🚩 ${esc(d.flag)}</div>`:''}</div>
            </div>`).join('')}</div>
          <div class="stamp" id="cs-stamp"></div>
          <div id="cs-act" class="row" style="margin-top:16px">
            <button class="btn btn-mint" id="cs-rel">✅ Release</button>
            <button class="btn btn-red" id="cs-det">⛔ Detain</button>
          </div>
          <div id="cs-fb"></div>
        </div>
        <div class="panel">
          <h3>📘 Port rulebook</h3>
          <ol style="padding-left:20px;margin:0;font-size:15px;display:grid;gap:8px">
            <li><b>R1.</b> Goods with <i>any</i> input from <b>Kestrel Province</b> are presumed to involve forced labor → detain, unless full traceability proves otherwise.</li>
            <li><b>R2.</b> Gold must come from a refinery on the <b>audited refiner list</b>.</li>
            <li><b>R3.</b> Any <b>ILO forced-labor indicator</b> → detain.</li>
            <li><b>R4.</b> Clerical errors alone are <i>not</i> grounds for detention.</li>
          </ol>
          <p class="note" style="font-size:20px;margin:14px 0 0">tip: detaining without opening the proof = lucky guess, no evidence</p>
        </div>
      </div>`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ const b=$('#cs-box'); if(b) b.style.transform='translateX(0)'; }));
    $$('.doc', root).forEach(d=>{
      const go=()=>{
        const k=+d.dataset.k; if(st.decided||st.opened.has(k)) return;
        if(st.hours<=0){ d.classList.add('shake'); setTimeout(()=>d.classList.remove('shake'),450); toast('⏱ Out of inspection hours. Decide with what you have.'); return; }
        st.opened.add(k); st.hours--; d.classList.add('open'); beep('open');
        $$('#cs-hours i').forEach((h,j)=>h.style.background = j<st.hours?'var(--sun)':'#333');
      };
      d.onclick=go; d.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } };
    });
    $('#cs-rel').onclick=()=>decide(root,'release');
    $('#cs-det').onclick=()=>decide(root,'detain');
  }

  async function decide(root, choice){
    if(st.decided) return; st.decided=true;
    const c = CASES[st.i]; const ok = choice===c.answer;
    const found = c.docs.filter((d,k)=>d.flag && st.opened.has(k));
    const stamp = $('#cs-stamp');
    stamp.textContent = choice==='detain'?'DETAINED':'RELEASED'; stamp.classList.toggle('green', choice==='release'); stamp.classList.add('go');
    beep(choice==='detain'?'bad':'good');
    const box = $('#cs-box'); box.style.transform = choice==='release' ? 'translateX(-560px)' : 'translate(370px, 0px)';
    // reveal all docs after decision
    await sleep(500);
    $$('.doc', root).forEach(d=>{ d.classList.add('open'); setTimeout(()=>d.classList.add('revealed'),400); });
    let msg, cls;
    if(ok && choice==='detain'){
      const bonus = found.length?10:4; st.res.integrity+=bonus; FinalBoss.apply({integrity:bonus}); st.correct++;
      found.forEach(d=>{ FinalBoss.addEvidence('Customs Desk', d.flag, c.id+' · '+c.supplier); st.ev++; });
      if(c.key && found.length){ FinalBoss.S.flags[c.key]=true; }
      msg = found.length?`Correct, and backed by evidence. +${found.length} evidence.`:`Correct, but you didn't open the proof. Lucky guess, no evidence.`; cls='good';
      if(found.length) burstAt($('#cs-stamp'), 20);
    } else if(ok){ st.res.integrity+=8; FinalBoss.apply({integrity:8}); st.correct++; msg='Correct release. The goods move on, and trust in the port goes up.'; cls='good'; }
    else if(choice==='release'){ st.res.harm+=15; FinalBoss.apply({harm:15}); msg='Released, but there was forced labor in this chain. The Harm meter stands for real people.'; cls='bad'; }
    else { st.res.pressure+=20; FinalBoss.apply({pressure:20}); msg='Wrongful detention. The importer files a complaint and diplomatic pressure rises.'; cls='bad'; }
    if(choice==='detain') st.detained++;
    $('#cs-act').innerHTML = `<button class="btn btn-lime" id="cs-next">${st.i<CASES.length-1?'Next shipment →':'End shift →'}</button>`;
    $('#cs-fb').innerHTML = `<div class="callout ${cls}"><b>${ok?'✔':'✘'} ${msg}</b><p style="margin:.4em 0 0">${esc(c.lesson)}</p></div>`;
    $('#cs-next').onclick=()=>{
      st.event=false;
      if(st.detained>=3 && !st.firedEvent){ st.firedEvent=true; st.event=true; st.res.pressure+=10; FinalBoss.apply({pressure:10}); }
      st.i++; if(st.i>=CASES.length) return end(root);
      render(root); root.scrollTo({top:0,behavior:'smooth'});
    };
    $('#cs-next').focus({preventScroll:true});
  }

  function end(root){
    st.api.finish();
    endScreen(root, {
      note:'shift over', title: st.correct>=6?'Sharp-eyed officer.':st.correct>=4?'A tough shift.':'The goods got through…',
      stats:[[st.correct+'/7','correct calls'],[st.ev,'evidence'],[st.res.harm,'harm caused'],[st.res.pressure,'pressure taken']],
      blocks:[
        ['', '<b>In the real world…</b> several countries now use import bans that presume goods from certain regions or companies involve forced labor unless the importer can prove otherwise. Customs officers make these calls with limited time and under political pressure, just like you did.'],
        ['warn','<b>Discuss:</b> Did the minister\'s call change how you handled the next shipment? Which documents did you skip, and why?'],
        ['bad','🐍 Brightloom, Orun, and Lantern Fisheries keep showing up in the paperwork. Who really owns them?']
      ],
      actions:[{label:'Face the boss →', cls:'btn-red', fn:()=>st.api.openLevel('boss')},{label:'Next: Trace the Tiers ▸', cls:'btn-lime', fn:()=>st.api.openLevel('tiers')},{label:'Replay', fn:()=>mount(root, st.api)}]
    });
  }

  FinalBoss.registerLevel({ id:'customs', num:'01', order:1, star:true, title:'Customs Desk', accent:'var(--sky)', minutes:8, teaches:'ILO indicators · import bans · pressure',
    blurb:'You inspect shipments in a Papers, Please-style port. Open documents on a tight clock, then release or detain. The trade minister will call.',
    tags:[['inspection sim','sky'],['import bans','lime']], mount });
})();
