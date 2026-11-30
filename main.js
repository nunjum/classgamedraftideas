/* Home page: level list, hero flow map, ticker, reveal, case file */
(function(){
  const { S, LEVELS, open } = FinalBoss;
  const { $, $$, esc, beep, setSound } = FinalBoss.util;
  const icon = FBIcons.icon;

  const SLOTS = [
    { id:'fee', num:'04', title:'The Fee', locked:true, blurb:'A narrative from the point of view of a composite worker: recruitment, debt, a passport "held for safekeeping." Content warning. Designed with dignity first.', tags:[['Team slot'],['Debt bondage']], order:4.5 },
    { id:'radar', num:'08', title:'Shadow Fleet Radar', locked:true, blurb:'Watch ship tracks for transponder gaps and transfers at sea. Every catch reveals what was moved.', tags:[['Team slot'],['IUU fishing']], order:7.5 },
  ];

  function render(){
    const all = [...LEVELS.map(l=>({...l})), ...SLOTS].sort((a,b)=>a.order-b.order);
    $('#level-list').innerHTML = all.map(l=>`
      <article class="lvl reveal ${l.boss?'boss':''} ${l.locked?'locked':''} ${S.completed.includes(l.id)?'done':''}" style="--accent:${l.accent||'var(--lime)'}">
        <div class="num">${l.boss?'FINAL':l.num}</div>
        <div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p>
          <div class="tags">${l.star?`<span class="chip" style="color:var(--lime);border-color:rgba(210,173,91,.5)">Feeds final case</span>`:''}${(l.tags||[]).map(t=>`<span class="chip">${esc(t[0])}</span>`).join('')}${l.minutes?`<span class="chip">${l.minutes} min</span>`:''}</div></div>
        ${l.locked?`<button class="btn play" disabled>In development</button>`:`<button class="btn play ${l.boss?'btn-red':''}" data-open="${l.id}">${S.completed.includes(l.id)?'Replay':'Open case'} →</button>`}
      </article>`).join('');
    $$('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open));
    $$('.lvl').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(); card.style.setProperty('--mx',(e.clientX-r.left)+'px'); card.style.setProperty('--my',(e.clientY-r.top)+'px');}));
    observe();
  }

  function renderLocker(){
    const g = $('#locker-grid');
    if(!S.evidence.length){ g.innerHTML = '<p class="empty-note">No evidence filed yet.</p>'; return; }
    g.innerHTML = S.evidence.map((e,i)=>`<div class="ev" style="animation-delay:${Math.min(i,8)*40}ms"><span>EXHIBIT ${String(i+1).padStart(2,'0')} · ${esc(e.level).toUpperCase()}</span><b>${esc(e.indicator)}</b>${e.source?`<span>${esc(e.source)}</span>`:''}</div>`).join('');
    const bonus = Math.min(3, Math.floor(S.evidence.length/3));
    $('#bonus-line').innerHTML = `<span style="color:var(--lime)">${S.evidence.length} exhibits → +${bonus} subpoena${bonus===1?'':'s'}</span> in the final case (max +3).`;
  }

  let io;
  function observe(){
    io = io || new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }), {threshold:.12});
    $$('.reveal:not(.in)').forEach(el=>io.observe(el));
  }

  function band(id, items){ const t = items.map(w=>`<span><b>${w[0]}</b>${w[1]}</span>`).join(''); $(id).innerHTML = t+t; }
  band('#band1', [['01','Import bans'],['02','Tier mapping'],['03','Conflict gold'],['04','Debt bondage'],['05','Sanctions'],['06','Living wage'],['07','Legacy pollution'],['08','Shell companies']]);
  band('#band2', [['ILO','11 indicators of forced labor'],['OECD','5-step due diligence'],['UBO','Ultimate beneficial owner'],['AIS','Vessel tracking gaps'],['HS','Harmonized System codes'],['KYC','Know your customer']]);

  $$('.ti').forEach(t=>t.innerHTML = icon(t.dataset.i));
  const snd = $('#snd'); snd.innerHTML = icon('mute');
  snd.onclick = ()=>{ const on = !FinalBoss.util.soundOn; setSound(on); snd.innerHTML = icon(on?'sound':'mute'); snd.setAttribute('aria-pressed', on); if(on) beep('good'); };
  $('#hero-boss').onclick = ()=>open('boss');
  const hp = $('#hero-play'); if(hp) hp.onclick = ()=>open('customs');
  document.addEventListener('keydown', e=>{
    if(document.body.classList.contains('locked') || e.target.matches('input,textarea') || e.metaKey || e.ctrlKey) return;
    const k = e.key.toLowerCase();
    if(k==='s') document.getElementById('levels').scrollIntoView({behavior:'smooth'});
    if(k==='a') open('bingo');
    if(k==='b') open('boss');
  });

  /* ---------- Fig. 1: animated flow map ---------- */
  (function flows(){
    const c = $('#flows'), x = c.getContext('2d'), W = c.width, H = c.height;
    const N = {
      nord:{x:230,y:190,l:'Nordhaven',t:'importer'}, lumen:{x:150,y:330,l:'Lumen Retail HQ',t:'brand'},
      saffra:{x:610,y:440,l:'Port Saffra',t:'hub'}, velm:{x:860,y:310,l:'Velmora',t:'factory'},
      kest:{x:930,y:150,l:'Kestrel Province',t:'flag'}, ressa:{x:540,y:700,l:'Eastern Ressa',t:'flag'},
      taliva:{x:300,y:600,l:'Taliva',t:'origin'}, portr:{x:860,y:640,l:'Port Ressa',t:'flag'}, sea:{x:1010,y:560,l:'High seas',t:'sea'},
      off:{x:420,y:110,l:'Offshore registry',t:'shell'},
    };
    const R = [ ['kest','velm',1],['velm','saffra',0],['saffra','nord',0],['nord','lumen',0],['ressa','saffra',1],['taliva','saffra',0],
                ['sea','portr',1],['portr','saffra',1],['saffra','off',2],['off','lumen',2],['velm','nord',0] ];
    const curve = (a,b,i)=>{ const mx=(a.x+b.x)/2, my=(a.y+b.y)/2, dx=b.x-a.x, dy=b.y-a.y, k=(i%2?1:-1)*.18; return {cx:mx-dy*k, cy:my+dx*k}; };
    const pt = (a,b,c2,t)=>({ x:(1-t)*(1-t)*a.x+2*(1-t)*t*c2.cx+t*t*b.x, y:(1-t)*(1-t)*a.y+2*(1-t)*t*c2.cy+t*t*b.y });
    const routes = R.map((r,i)=>({a:N[r[0]], b:N[r[1]], kind:r[2], c:curve(N[r[0]],N[r[1]],i)}));
    const parts = []; routes.forEach((r,i)=>{ for(let k=0;k<(r.kind===2?2:4);k++) parts.push({r, t:Math.random(), v:.0011+Math.random()*.0012}); });
    // background dot-field "landmass"
    const dots=[]; for(let i=0;i<900;i++){ const px=Math.random()*W, py=Math.random()*H; const n=Math.sin(px/140)+Math.cos(py/120)+Math.sin((px+py)/210); if(n>0.4) dots.push([px,py]); }
    const COL = { 0:'rgba(154,150,142,', 1:'rgba(191,81,63,', 2:'rgba(210,173,91,' };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let f=0;
    function draw(){
      f++;
      x.clearRect(0,0,W,H);
      x.strokeStyle='rgba(255,255,255,.035)'; x.lineWidth=1;
      for(let gx=0; gx<W; gx+=100){ x.beginPath(); x.moveTo(gx,0); x.lineTo(gx,H); x.stroke(); }
      for(let gy=0; gy<H; gy+=100){ x.beginPath(); x.moveTo(0,gy); x.lineTo(W,gy); x.stroke(); }
      x.fillStyle='rgba(255,255,255,.07)'; dots.forEach(d=>{ x.fillRect(d[0],d[1],2,2); });
      routes.forEach(r=>{ x.beginPath(); x.moveTo(r.a.x,r.a.y); x.quadraticCurveTo(r.c.cx,r.c.cy,r.b.x,r.b.y);
        x.strokeStyle = COL[r.kind]+(r.kind===1?'.35)':'.22)'); x.lineWidth = r.kind===1?1.4:1; x.setLineDash(r.kind===2?[4,6]:[]); x.stroke(); });
      x.setLineDash([]);
      parts.forEach(p=>{ if(!reduce) p.t+=p.v; if(p.t>1) p.t=0; const q=pt(p.r.a,p.r.b,p.r.c,p.t);
        x.fillStyle = COL[p.r.kind]+'.95)'; x.beginPath(); x.arc(q.x,q.y,p.r.kind===1?3:2.4,0,Math.PI*2); x.fill(); });
      Object.values(N).forEach(n=>{
        const flag = n.t==='flag', hub = n.t==='hub'||n.t==='shell';
        if(flag){ const ph=(f%120)/120; x.strokeStyle=`rgba(191,81,63,${.6*(1-ph)})`; x.lineWidth=1; x.beginPath(); x.arc(n.x,n.y,6+ph*26,0,Math.PI*2); x.stroke(); }
        x.fillStyle = flag?'#bf513f':hub?'#d2ad5b':'#ebe7df';
        if(n.t==='shell'){ x.save(); x.translate(n.x,n.y); x.rotate(Math.PI/4); x.strokeStyle='#d2ad5b'; x.lineWidth=1.5; x.strokeRect(-6,-6,12,12); x.restore(); }
        else { x.beginPath(); x.arc(n.x,n.y,hub?6:4.5,0,Math.PI*2); x.fill(); }
        x.font='500 19px "IBM Plex Mono", ui-monospace, monospace'; x.fillStyle='rgba(235,231,223,.85)';
        x.fillText(n.l.toUpperCase(), n.x+14, n.y-10);
        x.font='400 15px "IBM Plex Mono", ui-monospace, monospace'; x.fillStyle='rgba(154,150,142,.8)';
        x.fillText(n.t==='flag'?'RISK FLAGGED':n.t==='shell'?'OWNERSHIP OBSCURED':n.t.toUpperCase(), n.x+14, n.y+12);
      });
      if(!reduce) requestAnimationFrame(draw);
    }
    draw();
  })();

  (function backstories(){
    const order = [...LEVELS].sort((a,b)=>a.order-b.order).filter(l=>FinalBoss.REAL[l.id]);
    $('#bs-list').innerHTML = order.map(l=>`<div class="reveal bs-row"><span class="bs-num">${l.boss?'FINAL':l.num}</span><span class="bs-game">${esc(l.title)}</span>${FinalBoss.backstoryHTML(l.id,{open:false})}</div>`).join('');
  })();

  document.addEventListener('fb:state', renderLocker);
  document.addEventListener('fb:complete', ()=>{ render(); $$('.lvl').forEach(l=>l.classList.add('in')); });
  render(); renderLocker(); observe();
})();
