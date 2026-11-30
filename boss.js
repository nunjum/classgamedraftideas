/* FINAL BOSS — Hydra Holdings: The Shell Game */
(function(){
  const { $, $$, esc, sleep, beep, burstAt, toast, tween, introScreen, endScreen } = FinalBoss.util;

  const NODES = {
    lumen:     {x:480,y:60,  label:'Lumen Retail', type:'Brand', ico:'🏬', note:'A household-name retailer. Its annual report lists the parent company as Hydra Holdings Ltd. Buys apparel from Brightloom.'},
    hydra:     {x:250,y:175, label:'Hydra Holdings Ltd', type:'Shell · offshore', ico:'🐍', key:true, note:'Registered at a formation agent\'s address shared with 3,000 companies. No employees. Corporate director: Paragon Nominee Services. 80% shareholder: Cobalt Family Trust. Owns 51% of Orun Gold Refining.'},
    brightloom:{x:710,y:175, label:'Brightloom Apparel', type:'Tier 1 supplier', ico:'🧵', note:'Cut-and-sew factory. Buys its yarn from Kestrel Spinning Co.'},
    nominee:   {x:95, y:290, label:'Paragon Nominees', type:'Nominee director', ico:'🎩', decoy:true, note:'DEAD END. A professional nominee that serves as director of 400+ companies. Signs papers; owns nothing.'},
    orunref:   {x:285,y:330, label:'Orun Gold Refining', type:'Refinery', ico:'🥇', key:true, flagged:true, note:'The unaudited refinery from shipment S-103 and lot A-7. 51% owned by Hydra Holdings.'},
    cobalt:    {x:500,y:320, label:'Cobalt Family Trust', type:'Trust', ico:'🔐', key:true, note:'A discretionary trust, formed by Whitcombe & Rye. A leaked trust deed names a single beneficiary. Also holds Tidewell Investments.'},
    kestrel:   {x:770,y:310, label:'Kestrel Spinning Co.', type:'Tier 3 supplier', ico:'🧶', key:true, flagged:true, note:'The Kestrel Province yarn mill from S-101 and Trace the Tiers. Owned by Tidewell Investments.'},
    castellan: {x:95, y:440, label:'R. Castellan', type:'Person · nominee', ico:'👤', person:true, decoy:true, note:'DEAD END. A Paragon employee listed as director of 212 companies. Has no beneficial interest.'},
    whitcombe: {x:330,y:470, label:'Whitcombe & Rye LLP', type:'Formation agent', ico:'⚖', decoy:true, note:'DEAD END. The law firm that set up the trust. Cites client confidentiality.'},
    marlowe:   {x:520,y:480, label:'Vera Marlowe', type:'Person · beneficiary', ico:'👤', person:true, key:true, note:'Sole beneficiary of Cobalt Family Trust. Former board member of Lumen Retail.'},
    tidewell:  {x:690,y:430, label:'Tidewell Investments', type:'Holding company', ico:'🏢', key:true, note:'Owns Kestrel Spinning Co. and Lantern Fisheries Corp, and once owned the Ferrum Ridge mine. Its shares are held by Cobalt Family Trust.'},
    seaop:     {x:850,y:470, label:'Lantern Fisheries', type:'Vessel operator', ico:'🚢', key:true, flagged:true, note:'Operator of SEA LANTERN 7 from shipment S-104. Owned by Tidewell Investments.'},
  };
  const EDGES = [
    ['lumen','hydra','parent company'],['lumen','brightloom','buys from'],
    ['hydra','nominee','corporate director'],['hydra','cobalt','80% shareholder'],['hydra','orunref','owns 51%'],
    ['nominee','castellan','appoints'],['cobalt','whitcombe','formed by'],['cobalt','marlowe','beneficiary'],
    ['brightloom','kestrel','yarn supplier'],['kestrel','tidewell','owned by'],['tidewell','seaop','owns'],['tidewell','cobalt','held by'],
  ];
  const KEYS = Object.keys(NODES).filter(k=>NODES[k].key);
  const FLAGGED = ['kestrel','orunref','seaop'];

  let st;
  function mount(root, api){
    const S = FinalBoss.S;
    const bonus = Math.min(3, Math.floor(S.evidence.length/3));
    const pre = ['hydra','tidewell','orunref','kestrel','seaop'].filter(k=>S.flags[k]);
    introScreen(root, {
      note:'final boss', title:'Hydra Holdings',
      text:`Every lead points to one conglomerate hidden behind shell companies. You have <b>${5+bonus} subpoenas</b>${bonus?` (+${bonus} from your evidence)`:''}. Reveal the network, avoid the nominee traps, and name the <b>ultimate beneficial owner</b>, connected to at least <b>2 of the 3</b> flagged suppliers.`,
      chips:[[`📜 ${5+bonus} subpoenas`,'red'],[`🗂 ${S.evidence.length} evidence`,'lime'],[pre.length?`🔓 ${pre.length} pre-revealed from other levels`:'no shortcuts yet','sun']],
      start:'Open the case ☠',
      onStart:()=>start(root, api, bonus, pre)
    });
  }

  function start(root, api, bonus, pre){
    st = { subs:5+bonus, revealed:new Set(['lumen', ...pre]), served:new Set(), log:[], api, over:false, fresh:new Set(['lumen',...pre]) };
    st.log.push(`Case opened. ${st.subs} subpoenas. ${pre.length?`Your earlier investigations already exposed: ${pre.map(k=>NODES[k].label).join(', ')}.`:'Start with the brand.'}`);
    render(root);
  }
  const nb = id => EDGES.filter(e=>e[0]===id||e[1]===id).map(e=>e[0]===id?e[1]:e[0]);
  const hp = () => Math.round(100 - [...st.revealed].filter(k=>NODES[k].key).length/KEYS.length*100);
  const linked = () => FLAGGED.filter(k=>st.revealed.has(k));

  function graph(){
    const vis = k => st.revealed.has(k);
    const edges = EDGES.filter(e=>vis(e[0])&&vis(e[1])).map(([a,b,l])=>{ const A=NODES[a],B=NODES[b];
      const fresh = st.fresh.has(a)||st.fresh.has(b);
      return `<g><line class="${fresh?'ed-new':''}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#3d3d45" stroke-width="1.2"/>
        <text x="${(A.x+B.x)/2}" y="${(A.y+B.y)/2-6}" fill="#7c7870" font-size="10" letter-spacing=".5" font-family="IBM Plex Mono, monospace" text-anchor="middle" style="paint-order:stroke;stroke:#16161a;stroke-width:4px">${esc(l)}</text></g>`; }).join('');
    const nodes = [...st.revealed].map(k=>{ const n=NODES[k], served=st.served.has(k), w=184, h=50;
      const stroke = n.flagged?'#bf513f':n.person?'#c9a45c':n.decoy&&served?'#71717a':'#7f9cb8';
      return `<g class="bn ${st.fresh.has(k)?'bn-new':''}" data-k="${k}" tabindex="0" role="button" aria-label="${esc(n.label)}, ${esc(n.type)}${served?', subpoenaed':''}" style="cursor:${served?'default':'pointer'};transform-origin:${n.x}px ${n.y}px">
        ${n.flagged?`<rect x="${n.x-w/2-6}" y="${n.y-h/2-6}" width="${w+12}" height="${h+12}" rx="14" fill="none" stroke="#bf513f" stroke-width="2" class="pulse"/>`:''}
        <rect x="${n.x-w/2}" y="${n.y-h/2}" width="${w}" height="${h}" rx="4" fill="${served?'#1e1e23':'#141417'}" stroke="${stroke}" stroke-width="1.3" ${served?'':'stroke-dasharray="5 4"'}/>
        <text x="${n.x}" y="${n.y-3}" fill="#ebe7df" font-size="15" text-anchor="middle" font-family="Newsreader, Georgia, serif">${n.ico} ${esc(n.label)}</text>
        <text x="${n.x}" y="${n.y+15}" fill="#9a968e" font-size="9.5" letter-spacing="1" text-anchor="middle" font-family="IBM Plex Mono, monospace">${esc(n.type).toUpperCase()}${served?' · SERVED':''}</text></g>`; }).join('');
    return `<svg viewBox="0 0 960 530" width="100%" id="bs-svg" style="display:block">
      <style>
        .bn-new{animation:bnpop .6s cubic-bezier(.34,1.56,.64,1) both}
        @keyframes bnpop{from{transform:scale(.2);opacity:0}}
        .ed-new{stroke-dasharray:400;stroke-dashoffset:400;animation:eddraw .9s .15s ease forwards}
        @keyframes eddraw{to{stroke-dashoffset:0}}
        .pulse{animation:pulse 1.6s ease-in-out infinite}
        @keyframes pulse{50%{opacity:.2}}
        .bn:not([data-served]):hover rect:not(.pulse), .bn:focus rect:not(.pulse){stroke:#d2ad5b}
        .bn:focus{outline:none}
      </style>${edges}${nodes}</svg>`;
  }

  function render(root){
    const people = [...st.revealed].filter(k=>NODES[k].person);
    root.innerHTML = `
      <div class="panel" id="bs-boss" style="display:flex;gap:16px;align-items:center;background:linear-gradient(90deg,rgba(191,81,63,.08),var(--card) 60%);border-color:#3d2a28">
        <div style="font-size:40px;color:var(--red);transition:transform .2s" id="bs-face">🐍</div>
        <div style="flex:1"><div class="row spread"><b class="pixel" style="font-size:12px;color:var(--red)">HYDRA HOLDINGS · OPACITY</b><b class="pixel" style="font-size:12px" id="bs-hp">${hp()}%</b></div>
          <div style="height:16px;border-radius:10px;background:#2a1517;border:1px solid #5a2a2e;margin-top:8px;overflow:hidden"><i id="bs-bar" style="display:block;height:100%;width:${hp()}%;background:linear-gradient(90deg,#bf513f,#b13a3a);transition:width .8s cubic-bezier(.2,.8,.2,1)"></i></div></div>
        <div style="text-align:right"><div class="pixel" style="font-size:12px">📜 ${st.subs}</div><div class="muted" style="font-size:12px">subpoenas</div></div>
        <div style="text-align:right"><div class="pixel" style="font-size:12px">${linked().length}/3</div><div class="muted" style="font-size:12px">🚩 linked</div></div>
      </div>
      <div class="g-grid g-2" style="margin-top:14px">
        <div class="panel" style="padding:8px">${graph()}
          <p class="muted" style="font-size:13px;margin:4px 10px">Select a dashed node to subpoena it (−1). Outline: blue = company, red = flagged supplier, gold = person. Nominees and formation agents are dead ends.</p></div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="panel"><h3>🎯 Name the owner</h3><p class="muted" style="font-size:14px;margin-top:-4px">Win: the real beneficial owner + 2 of 3 flagged suppliers linked.</p>
            <div class="row">${people.length?people.map(k=>`<button class="btn btn-red" data-acc="${k}">Name ${esc(NODES[k].label)}</button>`).join(''):'<span class="muted" style="font-size:14px">No people revealed yet.</span>'}</div></div>
          <div class="panel"><h3>🗒 Case log</h3><div style="max-height:320px;overflow:auto;font-size:14px;display:grid;gap:8px">${st.log.map((l,i)=>`<div class="${i===0?'pop':''}" style="padding-bottom:8px;border-bottom:1px solid var(--line)">${l}</div>`).join('')}</div></div>
        </div>
      </div>`;
    st.fresh = new Set();
    $$('.bn',root).forEach(g=>{ const go=()=>serve(root,g.dataset.k); g.onclick=go; g.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();go();} }; if(st.served.has(g.dataset.k)) g.setAttribute('data-served',''); });
    $$('[data-acc]',root).forEach(b=>b.onclick=()=>accuse(root,b.dataset.acc));
  }

  async function serve(root, k){
    if(st.over || st.served.has(k)) return;
    if(st.subs<=0){ toast('📜 Out of subpoenas: name the owner.'); return; }
    const before = hp();
    st.subs--; st.served.add(k);
    const n = NODES[k]; const nw = nb(k).filter(x=>!st.revealed.has(x));
    nw.forEach(x=>{ st.revealed.add(x); st.fresh.add(x); });
    st.log.unshift(`<b>${n.ico} Subpoena → ${esc(n.label)}.</b> ${esc(n.note)}${nw.length?` <span class="muted">Revealed: ${nw.map(x=>esc(NODES[x].label)).join(', ')}.</span>`:' <span class="muted">No new links.</span>'}`);
    if(n.decoy) beep('bad'); else beep(nw.length?'good':'tap');
    if(st.subs===0) st.log.unshift('<b style="color:var(--sun)">Out of subpoenas.</b> Make your accusation with what you have.');
    render(root);
    const after = hp();
    if(after < before){
      const face = $('#bs-face'); face.style.transform='scale(1.3) rotate(-12deg)'; setTimeout(()=>face.style.transform='',220);
      $('#bs-boss').classList.add('shake'); setTimeout(()=>$('#bs-boss')&&$('#bs-boss').classList.remove('shake'),450);
      toast(`💥 Opacity −${before-after}%`);
    }
    if(n.decoy){ $('#bs-boss').insertAdjacentHTML('afterend','<div class="callout bad" style="margin-top:10px">🎩 <b>Dead end.</b> Nominees and formation agents exist to absorb investigators\' time.</div>'); }
  }

  function accuse(root, k){
    st.over = true;
    const L = linked().length, right = k==='marlowe', win = right && L>=2;
    if(win){ FinalBoss.apply({integrity:25}); FinalBoss.addEvidence('Final Boss', 'Ultimate beneficial owner identified: Vera Marlowe', 'Cobalt Family Trust'); }
    else FinalBoss.apply({pressure:15});
    st.api.finish();
    if(win) beep('win'); else beep('bad');
    endScreen(root, {
      note: win?'boss defeated':'the hydra escapes', title: win?'Hydra unmasked.':right?'Right person, weak case.':'Wrong target.',
      stats:[[hp()+'%','opacity left'],[L+'/3','suppliers linked'],[st.served.size,'subpoenas used'],[FinalBoss.S.evidence.length,'total evidence']],
      blocks:[
        [win?'good':'bad', win?`You named <b>Vera Marlowe</b> as the ultimate beneficial owner and linked her to ${L} of 3 flagged suppliers. Investigators, journalists, and regulators can now act.`
          : right?`Vera Marlowe <i>is</i> the owner, but you only linked her to ${L} of 3 flagged suppliers. Her lawyers argue she's just a passive investor.`
          : `<b>${esc(NODES[k].label)}</b> is a nominee who signs for hundreds of companies. Naming them protects the real owner, which is exactly what nominees are for.`],
        ['', '<b>Map recap:</b> Lumen Retail → Hydra Holdings → Cobalt Family Trust → <b>Vera Marlowe</b>. Cobalt → Tidewell → Kestrel Spinning + Lantern Fisheries (+ the Ferrum Ridge mine). Hydra → Orun Gold Refining. One owner and four harms, every one hidden behind a different name.'],
        ['', '<b>In the real world…</b> shell companies, nominee directors, and trusts in secrecy jurisdictions separate a company\'s legal owner from the person who actually benefits. Beneficial-ownership registers, leaked records, and corporate-network data are how investigators connect them.'],
        ['warn','<b>Discuss:</b> Who had the power to stop this: the brand, the trust\'s lawyers, customs, or the public? Which records did you need that aren\'t public in most countries?']
      ],
      actions:[{label:'Retry boss ↻', cls:'btn-red', fn:()=>mount(root, st.api)},{label:'Back to levels', fn:st.api.close}]
    });
  }

  FinalBoss.registerLevel({ id:'boss', num:null, order:9, boss:true, title:'Hydra Holdings', accent:'var(--red)', minutes:8, teaches:'Beneficial ownership · shells · trusts',
    blurb:'The final boss. Spend subpoenas to cut through shell companies, nominees, and a trust. Evidence from the other levels gives you extra subpoenas and reveals parts of the network in advance.',
    tags:[['boss fight','red'],['network puzzle','lav'],['uses all evidence','lime']], mount });
})();
