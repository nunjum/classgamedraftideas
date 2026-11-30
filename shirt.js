/* L6 — Cost of a Shirt
   ⚠ DATA RULE: REF and WORKERS below are ILLUSTRATIVE PLACEHOLDERS. Replace them with cited
   figures (e.g. from the class garment export + wage dashboard) before using this in class. */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, tween, introScreen, endScreen } = FinalBoss.util;

  const PRICE = 30;
  const BUCKETS = [
    { k:'retail', name:'Retailer', ico:'🏬', col:'#7f9cb8', inc:'Store, rent, staff, retail margin' },
    { k:'brand', name:'Brand', ico:'🏷', col:'#c26b5a', inc:'Design, marketing, overhead, profit' },
    { k:'trans', name:'Transport & middlemen', ico:'🚢', col:'#9b92b6', inc:'Shipping, duties, agents' },
    { k:'mat', name:'Materials', ico:'🧶', col:'#c9a45c', inc:'Fabric, yarn, cotton, trims' },
    { k:'fact', name:'Factory', ico:'🏭', col:'#77a593', inc:'Overhead, profit, machines' },
    { k:'wage', name:'Garment workers', ico:'👷', col:'#d2ad5b', inc:'The people who sew it' },
  ];
  // ILLUSTRATIVE share of a $30 retail price (sums to 30). Replace with sourced data + ranges.
  const REF = { retail:17.7, brand:3.6, trans:2.7, mat:4.6, fact:1.22, wage:0.18 };
  const REF_SOURCE = 'Source: Clean Clothes Campaign estimate for a €29 T-shirt made in Bangladesh and sold in Europe, rescaled to $30 and grouped into six buckets (approximate). See the backstory panel for links.';
  // ILLUSTRATIVE worker profiles (composite, fictional). Replace numbers with dashboard data.
  const WORKERS = [
    { k:'dhaka', city:'Dhaka', name:'Rina, 24, sewing operator', wage:115, living:300, hours:60, costs:[['Rent (shared room)',35],['Food',45],['Sends home',20],['Transport & phone',10],['School fees (sister)',8]] },
    { k:'delhi', city:'Delhi NCR', name:'Sunil, 31, cutting section', wage:140, living:320, hours:56, costs:[['Rent',40],['Food',50],['Sends home',25],['Transport',12],['Debt repayment',15]] },
    { k:'lahore', city:'Lahore', name:'Ayesha, 27, finishing line', wage:120, living:310, hours:58, costs:[['Rent',38],['Food',48],['Childcare',15],['Transport',10],['Medicine',9]] },
  ];

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'level 6 · the checkout', title:'Cost of a Shirt',
      text:'A shirt sells for <b>$30</b>. You have 30 coins. Drag (or click) each coin into the jar where you think the money goes. Then we\'ll compare your guess to a reference split, meet the people who sewed it, and test what a living wage would actually cost.',
      chips:[['drag & drop','lime'],['living-wage slider','sun'],['real price split','sky']],
      onStart:()=>{ st={ g:Object.fromEntries(BUCKETS.map(b=>[b.k,0])), api }; guess(root); }
    });
  }
  const left = () => PRICE - Object.values(st.g).reduce((a,b)=>a+b,0);

  function jarSVG(b, n, ref){
    const H=150, fill = Math.min(1, n/18), rf = ref!=null ? Math.min(1, ref/18) : null;
    return `<svg viewBox="0 0 110 180" width="100%" style="max-width:120px;display:block;margin:auto;overflow:visible">
      <rect x="15" y="10" width="80" height="${H+10}" rx="14" fill="rgba(255,255,255,.04)" stroke="#52525b" stroke-width="2"/>
      <rect class="jf" x="19" y="${10+H+6-H*fill}" width="72" height="${H*fill}" rx="10" fill="${b.col}" opacity=".9" style="transition:all .6s cubic-bezier(.34,1.56,.64,1)"/>
      ${Array.from({length:Math.min(18,n)},(_,i)=>`<ellipse cx="55" cy="${10+H+6-8.3*i-4}" rx="30" ry="3" fill="rgba(0,0,0,.15)"/>`).join('')}
      ${rf!=null?`<line class="rl" x1="8" x2="102" y1="${10+H+6-H*rf}" y2="${10+H+6-H*rf}" stroke="#ebe7df" stroke-width="3" stroke-dasharray="6 4" style="transition:all 1s"/>`:''}
      <rect x="10" y="4" width="90" height="10" rx="5" fill="#71717a"/>
    </svg>`;
  }

  function guess(root){
    root.innerHTML = `
      <div class="row spread" style="margin-bottom:12px"><div class="row"><span class="chip lime">Step 1 / 4: Guess the split</span></div><span class="pixel" style="font-size:12px" id="sh-left">COINS LEFT: ${left()}</span></div>
      <div class="panel" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div style="font-size:44px;line-height:1;color:var(--muted)">👕</div>
        <div style="flex:1;min-width:240px"><h3 style="margin:0">One shirt · $30.00</h3><p class="muted" style="margin:4px 0 0">Drag a coin onto a jar, or click a jar to drop one in. Use − to take one back.</p></div>
        <div id="sh-pile" style="display:flex;flex-wrap:wrap;gap:6px;max-width:460px;min-height:44px"></div>
      </div>
      <div id="sh-jars" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:16px"></div>
      <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn btn-lime" id="sh-lock" disabled>Lock in my guess ▸</button></div>`;
    drawPile(); drawJars(root);
    $('#sh-lock').onclick=()=>reveal(root);
  }
  function coinHTML(i){ return `<div class="coin" data-i="${i}" style="width:38px;height:38px;border-radius:50%;background:#2a261c;border:1px solid #c9a45c;color:#c9a45c;display:grid;place-items:center;font-family:var(--mono);font-weight:500;font-size:13px;cursor:grab;touch-action:none;user-select:none;transition:transform .2s var(--spring)">$</div>`; }
  function drawPile(){
    const p = $('#sh-pile'); const n = left();
    p.innerHTML = Array.from({length:n},(_,i)=>coinHTML(i)).join('') || '<span class="note" style="font-size:22px">all coins placed ✓</span>';
    $('#sh-left').textContent = 'COINS LEFT: '+n;
    $('#sh-lock').disabled = n>0;
    $$('.coin',p).forEach(c=>c.addEventListener('pointerdown', drag));
  }
  function drawJars(root){
    $('#sh-jars').innerHTML = BUCKETS.map(b=>`
      <div class="panel jar" data-k="${b.k}" style="padding:12px;text-align:center;transition:transform .3s var(--spring),border-color .2s">
        <div style="font-size:24px">${b.ico}</div><b style="font-size:14px">${b.name}</b>
        <div class="jar-svg" style="cursor:pointer" role="button" tabindex="0" aria-label="Add a coin to ${b.name}">${jarSVG(b, st.g[b.k])}</div>
        <div class="row" style="justify-content:center;gap:6px"><button class="btn btn-sm" data-minus="${b.k}" aria-label="Remove coin from ${b.name}">−</button><b class="pixel" style="font-size:14px;min-width:46px">$${st.g[b.k]}</b><button class="btn btn-sm" data-plus="${b.k}" aria-label="Add coin to ${b.name}">+</button></div>
        <div class="muted" style="font-size:11px;margin-top:4px">${b.inc}</div></div>`).join('');
    $$('[data-plus]').forEach(x=>x.onclick=()=>add(root,x.dataset.plus,1));
    $$('[data-minus]').forEach(x=>x.onclick=()=>add(root,x.dataset.minus,-1));
    $$('.jar-svg').forEach(x=>{ const k=x.closest('.jar').dataset.k; x.onclick=()=>add(root,k,1); x.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault(); add(root,k,1);} }; });
  }
  function add(root,k,d){
    if(d>0 && left()<=0){ toast('No coins left. Take one back with −'); return; }
    if(d<0 && st.g[k]<=0) return;
    st.g[k]+=d; beep('coin');
    const jar = $(`.jar[data-k="${k}"]`); const b = BUCKETS.find(x=>x.k===k);
    jar.querySelector('.jar-svg').innerHTML = jarSVG(b, st.g[k]); jar.querySelector('.pixel').textContent='$'+st.g[k];
    jar.style.transform='scale(1.04)'; setTimeout(()=>jar.style.transform='',180);
    drawPile();
  }
  function drag(e){
    e.preventDefault();
    const src = e.currentTarget, r = src.getBoundingClientRect();
    const ghost = src.cloneNode(true); ghost.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;z-index:200;pointer-events:none;transform:scale(1.25) rotate(-10deg);cursor:grabbing;box-shadow:0 12px 24px rgba(0,0,0,.5)`;
    document.body.appendChild(ghost); src.style.opacity='.25';
    const ox = e.clientX-r.left, oy = e.clientY-r.top; let over=null;
    const move = ev => {
      ghost.style.left=(ev.clientX-ox)+'px'; ghost.style.top=(ev.clientY-oy)+'px';
      const el = document.elementFromPoint(ev.clientX, ev.clientY); const jar = el && el.closest('.jar');
      if(over && over!==jar){ over.style.borderColor=''; over.style.transform=''; }
      over = jar; if(jar){ jar.style.borderColor='var(--lime)'; jar.style.transform='translateY(-4px)'; }
    };
    const up = () => {
      window.removeEventListener('pointermove',move); window.removeEventListener('pointerup',up);
      if(over){ const k=over.dataset.k, jr=over.querySelector('.jar-svg').getBoundingClientRect();
        ghost.style.transition='all .35s cubic-bezier(.2,.8,.2,1)'; ghost.style.left=(jr.left+jr.width/2-19)+'px'; ghost.style.top=(jr.top+jr.height/2)+'px'; ghost.style.transform='scale(.5)'; ghost.style.opacity='0';
        over.style.borderColor=''; over.style.transform='';
        setTimeout(()=>{ ghost.remove(); add(st.api.root,k,1); }, 330);
      } else { ghost.style.transition='all .3s'; ghost.style.left=r.left+'px'; ghost.style.top=r.top+'px'; ghost.style.transform='scale(1)'; setTimeout(()=>{ ghost.remove(); src.style.opacity=''; },300); }
    };
    window.addEventListener('pointermove',move); window.addEventListener('pointerup',up);
  }

  async function reveal(root){
    beep('open');
    const err = BUCKETS.reduce((a,b)=>a+Math.abs(st.g[b.k]-REF[b.k]),0);
    st.err = err;
    const most = BUCKETS.map(b=>({b, d:st.g[b.k]-REF[b.k]})).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d))[0];
    root.innerHTML = `
      <div class="row spread" style="margin-bottom:12px"><span class="chip lime">Step 2 / 4: The reveal</span><span class="chip">Source: Clean Clothes Campaign (approx.)</span></div>
      <div id="sh-jars" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px">${BUCKETS.map(b=>`
        <div class="panel" style="padding:12px;text-align:center"><div style="font-size:24px">${b.ico}</div><b style="font-size:14px">${b.name}</b>
        <div class="rj" data-k="${b.k}">${jarSVG(b, st.g[b.k], st.g[b.k])}</div>
        <div style="font-size:13px">you: <b>$${st.g[b.k]}</b><br>ref: <b class="refv" data-k="${b.k}">$0.00</b></div></div>`).join('')}</div>
      <div class="panel" style="margin-top:16px"><h3>Your guess vs reference</h3><div id="sh-bars" style="display:grid;gap:10px"></div>
        <p class="muted" style="font-size:12px;margin:10px 0 0">${esc(REF_SOURCE)}</p></div>
      <div class="callout warn" id="sh-insight" style="opacity:0"></div>
      <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn btn-lime" id="sh-next">Meet the worker ▸</button></div>`;
    $('#sh-bars').innerHTML = BUCKETS.map(b=>`<div style="display:grid;grid-template-columns:150px 1fr 70px;gap:10px;align-items:center;font-size:13px">
      <span>${b.ico} ${b.name}</span><div style="display:grid;gap:3px"><div class="meterbar" style="height:9px"><i data-gw="${b.k}" style="background:#71717a"></i></div><div class="meterbar" style="height:9px"><i data-rw="${b.k}" style="background:${b.col}"></i></div></div><span class="refpct" data-k="${b.k}">0%</span></div>`).join('');
    await sleep(80);
    BUCKETS.forEach(b=>{ $(`[data-gw="${b.k}"]`).style.width=(st.g[b.k]/PRICE*100)+'%'; });
    await sleep(500);
    for(const b of BUCKETS){
      $(`[data-rw="${b.k}"]`).style.width = Math.max(.6,REF[b.k]/PRICE*100)+'%';
      const rj = $(`.rj[data-k="${b.k}"]`); const H=150, rf=Math.min(1,REF[b.k]/18);
      const rl = rj.querySelector('.rl'); if(rl){ const y0=+rl.getAttribute('y1'); rl.style.transition='transform 1s cubic-bezier(.34,1.56,.64,1)'; rl.style.transform=`translateY(${(10+H+6-H*rf)-y0}px)`; }
      const rv = $(`.refv[data-k="${b.k}"]`); tween(rv, REF[b.k], 900, v=>'$'+v.toFixed(2));
      const rp = $(`.refpct[data-k="${b.k}"]`); tween(rp, REF[b.k]/PRICE*100, 900, v=>v.toFixed(1)+'%');
      beep('coin'); await sleep(180);
    }
    const ins = $('#sh-insight'); ins.style.transition='opacity .6s'; ins.style.opacity=1;
    ins.innerHTML = `<b>Biggest miss: ${most.b.ico} ${most.b.name}</b> (you were ${most.d>0?'over':'under'} by $${Math.abs(most.d).toFixed(2)}). In this reference split, the people who sewed the shirt get about <b>$${REF.wage.toFixed(2)}</b>: <b>${(REF.wage/PRICE*100).toFixed(1)}%</b> of the price. Most people guess far higher.`;
    burstAt($(`.rj[data-k="wage"]`), 10);
    $('#sh-next').onclick=()=>worker(root);
  }

  function worker(root, k='dhaka'){
    const w = WORKERS.find(x=>x.k===k);
    const pct = Math.round(w.wage/w.living*100);
    const perHour = w.wage/(w.hours*4.33);
    const hoursForShirt = PRICE/perHour;
    root.innerHTML = `
      <div class="row spread" style="margin-bottom:12px"><span class="chip lime">Step 3 / 4: The worker lens</span><span class="chip red">⚠ composite person · illustrative numbers</span></div>
      <div class="row" style="margin-bottom:14px">${WORKERS.map(x=>`<button class="btn ${x.k===k?'btn-lime':''}" data-w="${x.k}">📍 ${x.city}</button>`).join('')}</div>
      <div class="g-grid g-2e">
        <div class="panel pop">
          <div style="display:flex;gap:14px;align-items:center"><div style="width:64px;height:64px;border-radius:50%;background:var(--card2);display:grid;place-items:center;font-size:34px">🧑‍🏭</div>
          <div><h3 style="margin:0">${esc(w.name)}</h3><span class="muted">${esc(w.city)} · ${w.hours} hrs/week</span></div></div>
          <div style="margin-top:18px"><div class="row spread"><b>Monthly wage vs living wage</b><span class="pixel" style="font-size:12px" id="wk-pct">0%</span></div>
          <div style="position:relative;height:34px;border-radius:12px;background:#111;margin-top:8px;overflow:hidden;border:1px solid var(--line)">
            <i id="wk-bar" style="position:absolute;inset:0 auto 0 0;width:0;background:linear-gradient(90deg,var(--lime),var(--mint));border-radius:12px;transition:width 1.2s cubic-bezier(.2,.8,.2,1)"></i>
            <span style="position:absolute;right:10px;top:7px;font-size:13px;font-weight:700">living wage $${w.living}</span>
            <span style="position:absolute;left:10px;top:7px;font-size:13px;font-weight:800;color:#141414">$${w.wage}</span></div></div>
          <div class="bigstat" style="margin-top:16px"><div><b id="wk-h">0</b><span>hours of work to buy the shirt they made</span></div><div><b>$${perHour.toFixed(2)}</b><span>per hour</span></div></div>
        </div>
        <div class="panel pop" style="animation-delay:.1s"><h3>Where one month's pay goes</h3><div id="wk-costs" style="display:grid;gap:8px"></div>
          <div class="callout" style="font-size:14px">Short by <b>$${w.living-w.wage}</b> a month, which usually means overtime, debt, or skipping meals.</div></div>
      </div>
      <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn btn-lime" id="sh-next">What would a living wage cost? ▸</button></div>`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ $('#wk-bar').style.width=Math.min(100,pct)+'%'; tween($('#wk-pct'),pct,1200,v=>Math.round(v)+'%'); tween($('#wk-h'),hoursForShirt,1200,v=>v.toFixed(1)); }));
    const tot = w.costs.reduce((a,c)=>a+c[1],0);
    $('#wk-costs').innerHTML = w.costs.map((c,i)=>`<div style="display:grid;grid-template-columns:150px 1fr 50px;gap:10px;align-items:center;font-size:14px"><span>${esc(c[0])}</span><div class="meterbar"><i style="background:var(--sun);transition-delay:${i*90}ms" data-cw="${c[1]/w.wage*100}"></i></div><b>$${c[1]}</b></div>`).join('') + `<div class="muted" style="font-size:13px">Total basics: $${tot} of $${w.wage}</div>`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>$$('[data-cw]').forEach(i=>i.style.width=Math.min(100,+i.dataset.cw)+'%')));
    $$('[data-w]').forEach(b=>b.onclick=()=>{ beep('tap'); worker(root,b.dataset.w); });
    $('#sh-next').onclick=()=>whatif(root);
  }

  function whatif(root){
    root.innerHTML = `
      <div class="row spread" style="margin-bottom:12px"><span class="chip lime">Step 4 / 4: The living-wage slider</span><span class="chip">Model: Clean Clothes Campaign split</span></div>
      <div class="g-grid g-2">
        <div class="panel">
          <label for="wi-m"><b>Raise garment workers' pay to</b> <span class="pixel" id="wi-ml" style="font-size:13px;color:var(--lime)">1.0×</span> <span class="muted">of today's wage</span></label>
          <input type="range" id="wi-m" min="1" max="4" step="0.1" value="1" style="width:100%;margin:14px 0;accent-color:#d2ad5b">
          <div class="row" style="margin-bottom:12px"><b>Who absorbs it?</b>
            ${[['brand','🏷 Brand margin'],['split','⚖ Split brand/retailer'],['consumer','🛒 Shopper']].map((o,i)=>`<label class="chip" style="cursor:pointer"><input type="radio" name="wi-a" value="${o[0]}" ${i===2?'checked':''}> ${o[1]}</label>`).join('')}</div>
          <label class="chip sun" style="cursor:pointer"><input type="checkbox" id="wi-c"> Markup cascade: everyone adds their % margin on top</label>
          <div id="wi-stack" style="display:flex;height:46px;border-radius:12px;overflow:hidden;margin-top:18px;border:1px solid var(--line)"></div>
          <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">${BUCKETS.map(b=>`<span class="chip" style="border-color:${b.col};padding:1px 8px;font-size:11px">${b.ico} ${b.name}</span>`).join('')}</div>
        </div>
        <div class="panel" style="text-align:center">
          <div class="muted">New shirt price</div>
          <div style="font-size:64px;font-weight:800;line-height:1.1" id="wi-price">$30.00</div>
          <div class="pixel" style="font-size:12px;margin-top:6px" id="wi-delta">+ $0.00</div>
          <div class="bigstat"><div><b id="wi-wage">$0.18</b><span>to workers per shirt</span></div><div><b id="wi-bm">$3.60</b><span>brand margin</span></div></div>
          <p class="note" style="font-size:22px" id="wi-note">slide it →</p>
        </div>
      </div>
      <div class="panel" style="margin-top:16px"><h3>Costs that aren't in the price at all</h3><div class="docs" id="wi-hidden"></div></div>
      <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn btn-lime" id="sh-done">Finish ▸</button></div>`;
    const hidden = [['🌊','River pollution','Dye runoff from the mill. Paid for by communities downstream.'],['⛓','Forced labor in the cotton','The Kestrel Province yarn from Levels 1–2. Paid for by the people who picked it.'],['💳','Recruitment fees','Paid by workers to agents, often as debt.'],['🏥','Overtime & injuries','Paid in workers\' health.']];
    $('#wi-hidden').innerHTML = hidden.map(h=>`<div class="doc" tabindex="0" role="button"><div class="face front"><span class="ico">${h[0]}</span><b>${h[1]}</b><span class="muted" style="font-size:12px">flip: who pays?</span></div><div class="face back"><b>${h[0]} ${h[1]}</b>${h[2]}</div></div>`).join('');
    $$('#wi-hidden .doc').forEach(d=>{ const go=()=>{ d.classList.toggle('open'); beep('open'); }; d.onclick=go; d.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();go();} }; });
    const upd = () => {
      const m = +$('#wi-m').value, abs = $('input[name="wi-a"]:checked').value, casc = $('#wi-c').checked;
      const extra = REF.wage*(m-1);
      const gate = REF.mat+REF.fact+REF.wage, mult = PRICE/gate;
      let price = PRICE, bm = REF.brand, rt = REF.retail;
      if(abs==='consumer') price = PRICE + (casc? extra*mult : extra);
      if(abs==='brand') bm = REF.brand - extra;
      if(abs==='split'){ bm = REF.brand - extra/2; rt = REF.retail - extra/2; }
      $('#wi-ml').textContent = m.toFixed(1)+'×';
      tween($('#wi-price'), price, 400, v=>'$'+v.toFixed(2));
      $('#wi-delta').textContent = '+ $'+(price-PRICE).toFixed(2)+(abs==='consumer'?'':' (absorbed)');
      $('#wi-wage').textContent = '$'+(REF.wage*m).toFixed(2);
      $('#wi-bm').textContent = '$'+bm.toFixed(2);
      const parts = { ...REF, wage:REF.wage*m, brand:bm, retail: abs==='consumer'&&casc ? REF.retail + (price-PRICE-extra) : rt };
      const tot = Object.values(parts).reduce((a,b)=>a+b,0);
      $('#wi-stack').innerHTML = BUCKETS.map(b=>`<div title="${b.name}: $${parts[b.k].toFixed(2)}" style="width:${parts[b.k]/tot*100}%;background:${b.col};transition:width .5s cubic-bezier(.2,.8,.2,1);min-width:${b.k==='wage'?4:0}px"></div>`).join('');
      $('#wi-note').textContent = m<1.3 ? 'slide it →' : casc&&abs==='consumer' ? `markups multiply a $${extra.toFixed(2)} raise into $${(price-PRICE).toFixed(2)}` : `${m.toFixed(1)}× the pay = $${extra.toFixed(2)} more per shirt`;
    };
    $('#wi-m').oninput = upd; $$('input[name="wi-a"]').forEach(r=>r.onchange=upd); $('#wi-c').onchange=upd; upd();
    $('#sh-done').onclick=()=>{
      FinalBoss.addEvidence('Cost of a Shirt', 'Living-wage cost per shirt calculated', 'Worker share ≈ '+(REF.wage/PRICE*100).toFixed(1)+'% (illustrative)');
      FinalBoss.apply({integrity: Math.max(4, 14-Math.round(st.err))});
      st.api.finish();
      endScreen(root, {
        note:'checkout complete', title:'Less than a coffee.',
        stats:[[Math.round(st.err*10)/10,'guess error ($)'],['$'+REF.wage.toFixed(2),'to workers (ref)'],[(REF.wage/PRICE*100).toFixed(1)+'%','of the price'],[1,'evidence']],
        blocks:[
          ['', 'In this reference split, even <b>tripling</b> what workers are paid adds well under a dollar per shirt, <i>unless</i> every company in the chain adds its percentage markup on top of that cost. That "markup cascade" is one reason living wages get described as unaffordable.'],
          ['warn','<b>Data note:</b> the price split follows the Clean Clothes Campaign estimate (approximate). The three worker profiles are composites with <i>illustrative</i> wage numbers. Replace <code>WORKERS</code> in <code>js/levels/shirt.js</code> with your garment wage dashboard data.'],
          ['warn','<b>Discuss:</b> Which bucket did you overestimate most? If a living wage costs so little, why hasn\'t it happened? Is "the shopper should pay more" the right frame, and who else could pay?']
        ],
        actions:[{label:'Next: Heavy Metal Town ▸', cls:'btn-lime', fn:()=>st.api.openLevel('town')},{label:'Replay', fn:()=>mount(root, st.api)},{label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
      });
    };
  }

  FinalBoss.registerLevel({ id:'shirt', num:'06', order:6, title:'Cost of a Shirt', accent:'var(--mint)', minutes:7, teaches:'Value chain · living wage',
    blurb:'Drag 30 coins to split a $30 shirt\'s price. Then see a reference split, meet a (composite) garment worker, and use a slider to see what a living wage would add to the price.',
    tags:[['drag & drop','mint'],['living wage','lime'],['Clean Clothes Campaign data','sky']], mount });
})();
