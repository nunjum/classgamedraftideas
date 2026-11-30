/* ============================================================
   FinalBoss core: global state, HUD, stage overlay, level
   registry and small animation helpers. Levels register with
   FinalBoss.registerLevel({...}) and call api.finish(result).
   ============================================================ */
(function(){
  const S = { integrity:0, harm:0, pressure:0, evidence:[], completed:[], flags:{} };
  const LEVELS = [];
  const clamp = v => Math.max(0, Math.min(100, Math.round(v)));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a,b) => a + Math.random()*(b-a);
  const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };

  /* ---------- tiny sound (off by default) ---------- */
  let soundOn = false, actx = null;
  function beep(type='tap'){
    if(!soundOn) return;
    try{
      actx = actx || new (window.AudioContext||window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      const presets = { tap:[660,.05,'square'], good:[880,.12,'square'], bad:[160,.2,'sawtooth'], open:[520,.08,'triangle'], win:[1040,.25,'square'], coin:[1320,.06,'square'] };
      const [f,d,w] = presets[type]||presets.tap;
      o.type = w; o.frequency.value = f; g.gain.value = .05;
      o.connect(g); g.connect(actx.destination);
      const t = actx.currentTime; o.start(t);
      if(type==='good'||type==='win') o.frequency.setValueAtTime(f*1.5, t+d*.5);
      g.gain.exponentialRampToValueAtTime(.0001, t+d); o.stop(t+d+.02);
    }catch(e){}
  }

  /* ---------- number tween ---------- */
  function tween(el, to, dur=700, fmt=v=>Math.round(v)){
    const from = parseFloat(el.dataset.v||el.textContent.replace(/[^0-9.\-]/g,''))||0;
    el.dataset.v = to;
    const t0 = performance.now();
    function f(t){ const k = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-k,3); el.textContent = fmt(from+(to-from)*e); if(k<1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }

  /* ---------- star confetti ---------- */
  function burst(x, y){
    const r=document.createElement('div'); r.className='ring'; r.style.left=x+'px'; r.style.top=y+'px';
    document.body.appendChild(r); setTimeout(()=>r.remove(), 950);
  }
  function burstAt(el, n){ const r = el.getBoundingClientRect(); burst(r.left+r.width/2, r.top+r.height/2, n); }

  /* ---------- toast ---------- */
  let toastEl, toastT;
  function toast(msg){
    if(!toastEl){ toastEl=document.createElement('div'); toastEl.className='toast'; toastEl.setAttribute('role','status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT=setTimeout(()=>toastEl.classList.remove('show'), 2600);
  }

  /* ---------- typewriter ---------- */
  async function typewrite(el, text, speed=14){
    el.textContent=''; for(const ch of text){ el.textContent+=ch; await sleep(speed); }
  }

  /* ---------- HUD ---------- */
  function hud(){
    const map = { int:S.integrity, harm:S.harm, pr:S.pressure };
    for(const k in map){
      const v = $('#h-'+k), b = $('#hb-'+k);
      if(v && +v.dataset.v !== map[k]){ tween(v, map[k]); v.closest('.m').classList.remove('bump'); void v.offsetWidth; v.closest('.m').classList.add('bump'); }
      if(b) b.style.width = map[k]+'%';
    }
    const e = $('#h-ev'); if(e && +e.dataset.v !== S.evidence.length){ tween(e, S.evidence.length); }
    document.dispatchEvent(new CustomEvent('fb:state'));
  }
  function apply(d={}){
    S.integrity = clamp(S.integrity + (d.integrity||0));
    S.harm = clamp(S.harm + (d.harm||0));
    S.pressure = clamp(S.pressure + (d.pressure||0));
    hud();
  }
  function addEvidence(level, indicator, source){
    S.evidence.push({ level, indicator, source }); hud();
  }

  /* ---------- stage overlay ---------- */
  let stage, body, current, lastFocus;
  function buildStage(){
    stage = document.createElement('div'); stage.className='stage'; stage.setAttribute('aria-hidden','true');
    stage.innerHTML = `<div class="scrim"></div>
      <div class="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div class="cart-head"><div class="t"><span class="pixel" id="cart-num"></span><span id="cart-title"></span></div>
        <div class="row"><span class="chip dim" id="cart-teaches"></span><button class="close" aria-label="Close level">✕</button></div></div>
        <div class="cart-body" id="cart-body"></div>
      </div>`;
    document.body.appendChild(stage);
    body = $('#cart-body', stage);
    $('.close', stage).onclick = close;
    $('.scrim', stage).onclick = close;
    document.addEventListener('keydown', e => { if(e.key==='Escape' && stage.classList.contains('open')) close(); });
  }
  function open(id){
    const L = LEVELS.find(l=>l.id===id); if(!L || L.locked) return;
    if(!stage) buildStage();
    if(!stage.classList.contains('open')) lastFocus = document.activeElement;
    if(current && current.unmount) current.unmount();
    current = L;
    $('#cart-num').textContent = L.num===null?'BOSS':'LVL '+L.num;
    $('#cart-title').textContent = L.title;
    $('#cart-teaches').textContent = L.teaches||'';
    body.innerHTML = ''; body.scrollTop = 0;
    stage.classList.add('open'); stage.setAttribute('aria-hidden','false'); document.body.classList.add('locked');
    beep('open');
    const api = {
      root: body, state: S,
      finish(result={}){ if(!S.completed.includes(L.id)) S.completed.push(L.id); hud(); document.dispatchEvent(new CustomEvent('fb:complete',{detail:L.id})); },
      close, scrollTop(){ body.scrollTo({top:0, behavior:'smooth'}); },
      openLevel: open
    };
    setTimeout(()=>{ L.mount(body, api); $('.close',stage).focus({preventScroll:true}); }, 60);
  }
  function close(){
    if(!stage) return;
    stage.classList.remove('open'); stage.setAttribute('aria-hidden','true'); document.body.classList.remove('locked');
    if(current && current.unmount) current.unmount();
    setTimeout(()=>{ if(!stage.classList.contains('open')) body.innerHTML=''; }, 600);
    current = null;
    if(lastFocus) lastFocus.focus({preventScroll:true});
  }

  /* ---------- reusable level chrome ---------- */
  function introScreen(root, {note, title, text, chips=[], start='Start ▸', onStart}){
    root.innerHTML = `<div class="intro-card pop">
      <span class="note">${note}</span><h2>${title}</h2><p>${text}</p>
      <div class="row" style="justify-content:center;margin:18px 0">${chips.map(c=>`<span class="chip ${c[1]||''}">${c[0]}</span>`).join('')}</div>
      <button class="btn btn-lime" id="go">${start}</button></div>`;
    $('#go',root).onclick = () => { beep('tap'); onStart(); };
    $('#go',root).focus({preventScroll:true});
  }
  function endScreen(root, {title, note, stats=[], blocks=[], actions=[]}){
    root.innerHTML = `<div class="end-card pop">
      <span class="note">${note||''}</span><h2>${title}</h2>
      <div class="bigstat">${stats.map(s=>`<div><b data-to="${s[0]}">0</b><span>${s[1]}</span></div>`).join('')}</div>
      ${blocks.map(b=>`<div class="callout ${b[0]||''}">${b[1]}</div>`).join('')}
      ${current && FinalBoss.backstoryHTML ? FinalBoss.backstoryHTML(current.id) : ''}
      <div class="row" style="margin-top:20px">${actions.map((a,i)=>`<button class="btn ${a.cls||''}" data-a="${i}">${a.label}</button>`).join('')}</div></div>`;
    $$('[data-to]',root).forEach(b=>{ const v=b.dataset.to; if(isNaN(+v)) b.textContent=v; else tween(b,+v,900); });
    actions.forEach((a,i)=> $(`[data-a="${i}"]`,root).onclick = a.fn);
    const s = $('.end-card h2', root); if(s) setTimeout(()=>burstAt(s), 200);
  }

  window.FinalBoss = {
    S, LEVELS, registerLevel(l){ LEVELS.push(l); }, open, close, apply, addEvidence, hud,
    util:{ esc, $, $$, sleep, rand, shuffle, tween, burst, burstAt, toast, typewrite, beep, introScreen, endScreen,
      setSound(v){ soundOn=v; }, get soundOn(){ return soundOn; } }
  };
})();
