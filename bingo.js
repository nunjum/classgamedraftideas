/* L0 — Red Flag Bingo */
(function(){
  const { $, $$, esc, shuffle, sleep, typewrite, beep, burstAt, toast, introScreen, endScreen } = FinalBoss.util;

  const IND = [
    ['Abuse of vulnerability','🫥'],['Deception','🎭'],['Restriction of movement','🚧'],['Isolation','🏝'],
    ['Physical & sexual violence','⛔'],['Intimidation & threats','📢'],['Retention of ID documents','🛂'],
    ['Withholding of wages','💸'],['Debt bondage','⛓'],['Abusive working & living conditions','🏚'],['Excessive overtime','⏰']
  ];
  const CRIME = [['Shell company','🐚'],['Nominee director','🎩'],['Transshipment at sea','🚢'],['Re-melted gold','🔥'],['Unaudited subcontractor','🕳'],['Cash payment','💵'],['Weight mismatch','⚖'],['Fake certificate','📜']];
  const DEF = {
    'Abuse of vulnerability':'Taking advantage of someone\'s lack of options, language, or legal status.',
    'Deception':'Lies about the job, pay, or conditions at recruitment.',
    'Restriction of movement':'Workers can\'t freely leave the workplace or housing.',
    'Isolation':'Cut off from family, community, or help: remote sites, at sea, no phone.',
    'Physical & sexual violence':'Force used to control workers.',
    'Intimidation & threats':'Threats of violence, deportation, reporting to police, or harm to family.',
    'Retention of ID documents':'An employer holds passports or IDs.',
    'Withholding of wages':'Pay delayed, kept back, or paid to someone else.',
    'Debt bondage':'A debt (often recruitment fees) that ties the worker to the job.',
    'Abusive working & living conditions':'Degrading, dangerous, or overcrowded conditions.',
    'Excessive overtime':'Hours far beyond legal limits, often forced.'
  };
  const SNIPS = [
    {t:'"The agent promised a hotel job abroad. When she arrived, she was sent to a packing plant at half the promised pay."', h:['Deception']},
    {t:'"Our passports are in the manager\'s office \'for safekeeping.\' We can ask for them when the contract ends."', h:['Retention of ID documents']},
    {t:'"I still owe the recruiter for my flight and visa. Every month they take most of my pay."', h:['Debt bondage','Withholding of wages']},
    {t:'"The boat hasn\'t touched port in a year. Another ship comes to collect our catch."', h:['Isolation','Transshipment at sea']},
    {t:'"If you complain, they say they\'ll call immigration on you."', h:['Intimidation & threats','Abuse of vulnerability']},
    {t:'"The dorm gate locks at 10 pm. Twelve of us share one room."', h:['Restriction of movement','Abusive working & living conditions']},
    {t:'"During peak season we work 16 hours a day, seven days a week."', h:['Excessive overtime']},
    {t:'"The gold came hand-carried with cash receipts, and the bars had been re-melted on the way."', h:['Cash payment','Re-melted gold']},
    {t:'"The supplier\'s only director also runs 300 other companies from the same address."', h:['Nominee director','Shell company']},
    {t:'"The audited factory shipped twice what it can produce. The rest came from a workshop nobody had visited."', h:['Unaudited subcontractor']},
    {t:'"Wages are paid to the team leader, who \'distributes\' them later."', h:['Withholding of wages']},
    {t:'"He didn\'t speak the local language and had no phone. The supervisor was the only person he could contact."', h:['Isolation','Abuse of vulnerability']},
    {t:'"The permit says 7 kilos. The crate on the scale says 12."', h:['Weight mismatch']},
    {t:'"The audit certificate has the wrong factory name, and the auditor\'s firm doesn\'t exist."', h:['Fake certificate']},
    {t:'"A supervisor hit a worker who tried to leave early. Everyone saw it."', h:['Physical & sexual violence','Restriction of movement']},
  ];
  const LINES = [[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[3,6,9,12]];

  let st;
  function mount(root, api){
    introScreen(root, {
      note:'warm-up · 10 min', title:'Red Flag Bingo',
      text:'The caller reads short (fictional) testimonies. Mark every red flag you hear, then lock in. Wrong marks bounce off. Complete a line to earn evidence.',
      chips:[['11 ILO indicators','lime'],['+ crime red flags','pink'],['Up to 3 evidence','sun']],
      onStart:()=>start(root, api)
    });
  }
  function start(root, api){
    const crime = shuffle(CRIME).slice(0,4);
    const squares = shuffle([...IND, ...crime]); squares.splice(Math.floor(Math.random()*16), 0, ['FREE: Who benefits?','🎯']);
    const cells = squares.slice(0,16).map(s=>({label:s[0], ico:s[1], free:s[0].startsWith('FREE'), stamped:s[0].startsWith('FREE'), pending:false}));
    st = { cells, calls: shuffle(SNIPS), ci:-1, correct:0, wrong:0, missed:0, lines:[], locked:true, api };
    root.innerHTML = `
      <div class="g-grid g-2">
        <div class="panel" style="background:#1f1f24">
          <div class="row spread"><span class="pixel" style="font-size:11px;color:var(--lime)">YOUR CARD</span><span class="chip" id="bg-lines">lines 0</span></div>
          <div id="bg-card" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px"></div>
          <p class="muted" style="font-size:13px;margin:12px 0 0">Tip: hover a square for its definition. One testimony can hit several squares.</p>
        </div>
        <div class="panel" style="display:flex;flex-direction:column;gap:14px">
          <div class="row spread"><span class="pixel" style="font-size:11px;color:var(--pink)">THE CALLER</span><span class="chip" id="bg-count">0 / ${st.calls.length}</span></div>
          <div style="display:flex;gap:12px;align-items:flex-start">
            <div style="font-size:26px;color:var(--muted);padding-top:4px">🎙</div>
            <blockquote id="bg-snip" style="margin:0;font-size:19px;line-height:1.45;min-height:120px;font-weight:500">Press <b>Next call</b> to hear the first testimony.</blockquote>
          </div>
          <div id="bg-fb"></div>
          <div class="row" style="margin-top:auto">
            <button class="btn btn-lime" id="bg-next">🎙 Next call</button>
            <button class="btn btn-pink" id="bg-lock" disabled>🔒 Lock in marks</button>
            <button class="btn btn-ghost" id="bg-end" style="display:none">Finish ▸</button>
          </div>
        </div>
      </div>`;
    drawCard();
    $('#bg-next').onclick = next; $('#bg-lock').onclick = lock; $('#bg-end').onclick = finish;
  }
  function drawCard(){
    const card = $('#bg-card');
    card.innerHTML = st.cells.map((c,i)=>`
      <button class="bg-cell" data-i="${i}" title="${esc(DEF[c.label]||(c.free?'Free space: always ask who profits.':'Supply-chain / crime red flag'))}" aria-pressed="${c.pending||c.stamped}"
        style="position:relative;aspect-ratio:1;border-radius:6px;padding:8px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;text-align:center;font-size:12.5px;font-weight:600;line-height:1.15;
        background:${c.stamped?'#ece6d8':'var(--card2)'};color:${c.stamped?'#1c1917':'var(--ink)'};border:1px ${c.pending?'dashed var(--lime)':'solid '+(c.stamped?'#d8cfbd':'var(--line)')};
        transition:transform .3s var(--spring), background .3s, border-color .2s; ${c.pending?'transform:scale(.95)':''}">
        <span style="font-size:20px;opacity:.75">${c.ico}</span><span>${esc(c.label)}</span>
        ${c.stamped&&!c.free?`<span class="bg-stamp" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%) rotate(-6deg);font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.14em;color:#b23a2a;border:2px double #b23a2a;padding:2px 6px;border-radius:3px;pointer-events:none">VERIFIED</span>`:''}
      </button>`).join('');
    $$('.bg-cell', card).forEach(b=>b.onclick=()=>{
      const c = st.cells[+b.dataset.i]; if(c.stamped || st.locked) return;
      c.pending = !c.pending; beep('tap'); drawCard();
    });
    st.lines.forEach(L=>L.forEach(i=>{ const el=card.children[i]; el.style.boxShadow='0 0 0 3px var(--lime), 0 0 24px rgba(198,244,50,.45)'; }));
  }
  async function next(){
    st.ci++;
    if(st.ci >= st.calls.length){ return finish(); }
    st.locked = false;
    $('#bg-next').disabled = true; $('#bg-lock').disabled = false; $('#bg-fb').innerHTML='';
    $('#bg-count').textContent = `${st.ci+1} / ${st.calls.length}`;
    beep('open');
    await typewrite($('#bg-snip'), st.calls[st.ci].t, 12);
  }
  async function lock(){
    const call = st.calls[st.ci]; st.locked = true;
    $('#bg-lock').disabled = true;
    const card = $('#bg-card'); let good=0, bad=0, miss=[];
    st.cells.forEach((c,i)=>{
      if(c.pending){
        c.pending=false;
        if(call.h.includes(c.label)){ c.stamped=true; good++; }
        else { bad++; card.children[i].classList.add('shake'); }
      } else if(!c.stamped && call.h.includes(c.label)) miss.push(c.label);
    });
    st.correct+=good; st.wrong+=bad; st.missed+=miss.length;
    await sleep(bad?450:0);
    drawCard();
    if(good){ beep('good'); FinalBoss.apply({integrity:good*2}); }
    if(bad) beep('bad');
    const offCard = call.h.filter(h=>!st.cells.some(c=>c.label===h));
    $('#bg-fb').innerHTML = `<div class="callout ${bad||miss.length?'warn':'good'}">
      <b>Red flags in this testimony:</b> ${call.h.map(h=>`<span class="chip ${st.cells.some(c=>c.label===h)?'lime':'dim'}" style="margin:2px">${esc(h)}</span>`).join('')}
      <div class="muted" style="margin-top:6px;font-size:14px">${good?`✓ ${good} stamped. `:''}${bad?`✗ ${bad} wrong mark${bad>1?'s':''} bounced off. `:''}${miss.length?`You missed: ${miss.map(esc).join(', ')}. `:''}${offCard.length?`(${offCard.map(esc).join(', ')} isn't on your card.)`:''}</div></div>`;
    // new lines?
    LINES.forEach(L=>{
      if(L.every(i=>st.cells[i].stamped) && !st.lines.some(x=>x.join()===L.join())){
        st.lines.push(L);
        if(st.lines.length<=3) FinalBoss.addEvidence('Red Flag Bingo', 'Verified line: '+L.filter(i=>!st.cells[i].free).map(i=>st.cells[i].label).slice(0,2).join(' + ')+'…', 'Bingo line '+st.lines.length);
        FinalBoss.apply({integrity:5});
        drawCard(); beep('win');
        setTimeout(()=>{ burstAt(card.children[L[1]], 30); toast(`🚩 RED FLAG! Line ${st.lines.length} → +1 evidence`); }, 80);
      }
    });
    $('#bg-lines').textContent = 'lines '+st.lines.length;
    if(st.lines.length) $('#bg-end').style.display='';
    $('#bg-next').disabled = false;
    if(st.ci >= st.calls.length-1){ $('#bg-next').textContent = 'See results ▸'; }
  }
  function finish(){
    st.api.finish();
    const acc = st.correct+st.wrong+st.missed ? Math.round(st.correct/(st.correct+st.wrong+st.missed)*100) : 0;
    endScreen(st.api.root, {
      note:'warm-up complete', title: st.lines.length>=2 ? 'Sharp eyes.' : st.lines.length ? 'One line down.' : 'The red flags were there…',
      stats:[[st.lines.length,'lines'],[st.correct,'correct stamps'],[acc+'%','accuracy'],[Math.min(3,st.lines.length),'evidence earned']],
      blocks:[
        ['', '<b>Why it matters:</b> the ILO notes that a single indicator may not prove forced labor, but several together are a strong signal. Investigators look for <i>patterns</i>.'],
        ['warn','<b>Discuss:</b> Which indicator was hardest to hear? Why do so many of them look like ordinary paperwork (fees, payroll, "safekeeping")?']
      ],
      actions:[{label:'Play again ↻', fn:()=>start(st.api.root, st.api)}, {label:'Next: Customs Desk ▸', cls:'btn-lime', fn:()=>st.api.openLevel('customs')}, {label:'Back to levels', cls:'btn-ghost', fn:st.api.close}]
    });
  }

  FinalBoss.registerLevel({ id:'bingo', num:'00', order:0, title:'Red Flag Bingo', accent:'var(--sun)', minutes:10, teaches:'11 ILO indicators',
    blurb:'Warm-up. The caller reads short testimonies, and you stamp every red flag you hear. Lines are only counted if your marks are right.',
    tags:[['warm-up','sun'],['ILO indicators','lime']], mount });
})();
