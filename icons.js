/* Line-icon set + emoji → icon renderer.
   Level files may still use emoji as shorthand in their data; at runtime every emoji in
   HTML text is replaced by a matching thin-line SVG icon (or removed), and emoji inside
   SVG <text> are stripped. Keeps the visual language sober and consistent. */
(function(){
  const P = {
    flag:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    alert:'<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4"/><path d="M12 17.5v.5"/>',
    check:'<path d="M4 12.5 9 17.5 20 6.5"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>',
    doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h7"/>',
    folder:'<path d="M3 6h6l2 2h10v11H3z"/>',
    box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
    ship:'<path d="M3 15h18l-2.5 5h-13z"/><path d="M6 15V10h12v5"/><path d="M10 10V6h4v4"/>',
    plane:'<path d="M2 13l8-2 4-7 2 1-2 6 6 1.5v2L14 15l-2 5-2-.5 .5-4.5L3 15z"/>',
    truck:'<path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.6"/><circle cx="16" cy="18" r="1.6"/>',
    coin:'<circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.1-.6-2.6-1.6M12 6.5v11"/>',
    factory:'<path d="M3 20V10l5 3V10l5 3V6h3v-3h3v17z"/><path d="M7 17h2M12 17h2"/>',
    tag:'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
    person:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.6-6 6-6s6 2.5 6 6"/><path d="M16 5.5a3 3 0 0 1 0 5.5M17.5 14c2 .8 3.5 3 3.5 6"/>',
    building:'<path d="M4 21V4h10v17M14 9h6v12"/><path d="M7 8h4M7 12h4M7 16h4M17 13h0M17 17h0"/>',
    bank:'<path d="M3 9 12 4l9 5"/><path d="M4 9h16M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
    lock:'<rect x="5" y="10" width="14" height="10" rx="1.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    satellite:'<path d="M8 8l8 8M5 11l6-6 3 3-6 6z"/><path d="M13 13l3 3M16 10l3-3 3 3-3 3"/><path d="M4 20a6 6 0 0 1 0-6"/>',
    mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    megaphone:'<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    news:'<path d="M4 5h13v14H5a1 1 0 0 1-1-1z"/><path d="M17 9h3v9a1 1 0 0 1-2 0"/><path d="M7 9h7M7 12h7M7 15h5"/>',
    link:'<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6L12 6.4"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
    network:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><path d="M12 7v3M10.5 13.3 6.5 16.7M13.5 13.3l4 3.4"/>',
    scale:'<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7 2.5 13h5zM19 7l-2.5 6h5z"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    calendar:'<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    up:'<path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/>',
    down:'<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
    chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    fire:'<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-6 4-10 2.5 1.5 3.5 4 3.5 6 1-.5 2-1.8 2-3 2 1.6 3.5 4.2 3.5 7 0 3.4-2.5 6-6.5 6z"/>',
    wave:'<path d="M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
    leaf:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
    shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    chain:'<rect x="2.5" y="9" width="9" height="6" rx="3"/><rect x="12.5" y="9" width="9" height="6" rx="3"/><path d="M9 12h6"/>',
    home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    pick:'<path d="M4 8c4-4 12-4 16 0"/><path d="M12 6v15"/>',
    wrench:'<path d="M14 4a5 5 0 0 0 5 7l-9 9a2 2 0 0 1-3-3l9-9a5 5 0 0 0-2-4z"/>',
    flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    pause:'<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>',
    mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>',
    sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    layers:'<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/><path d="M2 17.5l10 5 10-5" opacity=".5"/>',
    hydra:'<circle cx="12" cy="19" r="2"/><circle cx="5" cy="5" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="19" cy="5" r="2"/><path d="M12 17V6M12 14 6.5 6.5M12 14l5.5-7.5"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 16.5v.5"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    shirt:'<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c0 2-1.8 3-4 3S8 5 8 3z"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 6.5 12 13l9-6.5"/>',
    gold:'<path d="M6 9h12l3 9H3z"/><path d="M8.5 9 7 18M15.5 9 17 18" opacity=".5"/>',
    book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-4a3 3 0 0 0-2 1v15a2 2 0 0 1 2-2h4z"/>',
    eyeoff:'<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s3.5 6 10 6a10 10 0 0 0 4.4-1"/>',
  };
  const MAP = {
    '🚩':'flag','⚠':'alert','✅':'check','✔':'check','⛔':'x','✘':'x','❌':'x','✋':'x',
    '📄':'doc','🧾':'doc','📋':'doc','📜':'doc','🗒':'doc','🗳':'doc','📘':'book','✉':'mail','📁':'folder','🗂':'folder',
    '📦':'box','🚢':'ship','🦐':'ship','✈':'plane','🚚':'truck','🥇':'gold','🏅':'gold','💰':'coin','🪙':'coin','💵':'coin','💸':'coin','💳':'coin',
    '🏭':'factory','🧵':'factory','🧶':'factory','🎨':'factory','🏬':'building','🏷':'tag','🛒':'tag',
    '👤':'person','🧑':'person','👷':'person','🧒':'person','🎩':'person','✊':'users',
    '🏢':'building','🏛':'bank','🏦':'bank','🏫':'building','🔐':'lock','🔒':'lock','🔓':'lock','🚧':'lock',
    '🔍':'search','🛰':'satellite','🗣':'mic','🎙':'mic','📢':'megaphone','📞':'phone','☎':'phone',
    '📰':'news','🔗':'link','🕸':'network','⚖':'scale','⏱':'clock','⏰':'clock','📅':'calendar',
    '📈':'up','📉':'down','📊':'chart','🔻':'down','🔥':'fire','🌊':'wave','🌱':'leaf','🌾':'leaf',
    '🛡':'shield','🦺':'shield','🛂':'shield','🛃':'shield','📌':'pin','📍':'pin','🏝':'pin','🗺':'map',
    '⛓':'chain','🏚':'home','⛏':'pick','🛠':'wrench','🧹':'wrench','🧪':'flask','⏸':'pause',
    '🔇':'mute','🔊':'sound','🪜':'layers','🐍':'hydra','🐚':'layers','🫥':'eyeoff','🎭':'eyeoff','🕳':'eyeoff',
    '⚡':'bolt','🎯':'target','🔁':'refresh','🌍':'globe','❔':'help','❓':'help','🏥':'plus','👕':'shirt',
    '🪪':'person','🤝':'users','🔵':'','🔴':'','🟡':'','✂':'down','🍷':'','💥':'','👉':'','💀':'','🏆':'','👾':'','🎲':'','':'','☠':'','★':'','✦':'','✶':'','🎯':'target'
  };
  function icon(name, cls=''){ const p=P[name]; if(!p) return ''; return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`; }

  const RE = /(?:\p{Extended_Pictographic}|[★✦✶])️?‍?(?:\p{Extended_Pictographic})?️?/gu;
  const SKIP = new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','CANVAS']);
  function fixText(node){
    const t = node.data; RE.lastIndex = 0; if(!RE.test(t)) return; RE.lastIndex = 0;
    const parent = node.parentNode; if(!parent || SKIP.has(parent.nodeName)) return;
    if(parent.namespaceURI === 'http://www.w3.org/2000/svg'){ node.data = t.replace(RE,'').replace(/^\s+/, m=>m.includes('\n')?m:''); return; }
    const frag = document.createDocumentFragment(); let last = 0; let m;
    while((m = RE.exec(t))){
      if(m.index>last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
      const base = m[0].replace(/[️‍]/g,'');
      const name = MAP[base] ?? MAP[[...base][0]] ?? '';
      let end = m.index + m[0].length;
      if(name){ const s=document.createElement('span'); s.className='ico-w'; s.innerHTML=icon(name); frag.appendChild(s); }
      else if(t[end]===' ') end++;
      last = end;
    }
    if(last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    parent.replaceChild(frag, node);
  }
  function scan(root){
    if(root.nodeType===3){ fixText(root); return; }
    if(root.nodeType!==1 || SKIP.has(root.nodeName)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const list=[]; let n;
    while((n=w.nextNode())) list.push(n);
    list.forEach(fixText);
  }
  const mo = new MutationObserver(ms=>{ for(const m of ms){ if(m.type==='characterData') fixText(m.target); else m.addedNodes.forEach(scan); } });
  function start(){ scan(document.body); mo.observe(document.body,{childList:true,subtree:true,characterData:true}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.FBIcons = { icon, P };
})();
