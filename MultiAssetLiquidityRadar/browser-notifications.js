/* Browser Notification Monitor v1.0 — page-lifetime only, no Push/Worker/API polling. */
(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const button=$('browserNotifyButton'),panel=$('browserNotifyPanel');
 if(!button||!panel)return;
 const PREF='SStateLiquidityRadar.browserNotify.prefs.v1';
 const LOG='SStateLiquidityRadar.browserNotify.events.v1';
 const WEEK=7*86400000,MAX_LOG=3500;
 const defaultPrefs={radar:false};
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch(_){return fallback;}};
 const store=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}};
 const prefs={radar:!!read(PREF,defaultPrefs).radar};
 
 let journal=read(LOG,{events:[],minutes:[]});
 if(!Array.isArray(journal.events))journal.events=[];
 delete journal.minutes;
 let viewing=false;
 const todayKey=ms=>new Date(ms+8*3600000).toISOString().slice(0,10);
 const tpeTime=ms=>new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(ms));
 const tracked=s=>!window.LIQ_CHART_API?.hasSymbol||window.LIQ_CHART_API.hasSymbol(s);
 const recent=()=>{const min=Date.now()-WEEK;journal.events=journal.events.filter(e=>e?.type==='radar'&&e.at>=min).slice(-MAX_LOG);delete journal.minutes;};
 const save=()=>{recent();store(LOG,journal);if(viewing)render();};
 const allowed=()=>typeof window.Notification==='function'&&Notification.permission==='granted';
 const permission=()=>typeof window.Notification!=='function'?'unsupported':Notification.permission;
 function updatePermission(){const p=permission();$('browserNotifyPermission').textContent=p==='granted'?'已允許系統通知':p==='denied'?'瀏覽器已封鎖通知，請到網址列網站設定解除':p==='unsupported'?'此瀏覽器不支援系統通知':'尚未授權（點「允許通知」才會詢問）';$('browserNotifyPermissionButton').hidden=p==='granted'||p==='unsupported';$('browserNotifyPermissionButton').disabled=p==='denied';$('browserNotifyTest').disabled=p!=='granted';}
 function notification(title,body,tag,kind){if(!allowed()||!prefs[kind])return false;
  try{const n=new Notification(title,{body,tag});n.onclick=()=>{try{window.focus();n.close();}catch(_){}};return true;}catch(err){console.warn('[BrowserNotify] OS notification unavailable',err);return false;}
 }
 function record(type,info){const old=read(LOG,{events:[],minutes:[]});if(Array.isArray(old.events))journal.events=old.events;const row={...info,type,at:Date.now()};journal.events.push(row);save();return row;}
 async function coordinated(fn){
  if(navigator.locks?.request){try{return await navigator.locks.request('liq-browser-notify-v1',()=>fn());}catch(err){console.warn('[BrowserNotify] lock fallback',err);}}
  return fn();
 }
 function onRadar(event){
  if(!event?.eventId||!tracked(event.symbol)||event.status==='retracted'||event.eventType!=='NEW')return;
  // Event ID is persisted by Signal Spotlight; browser monitor keeps its own seven-day audit.
  void coordinated(()=>{
   const seen=read('SStateLiquidityRadar.browserNotify.radarIds.v1',{});
   if(seen[event.eventId])return;
   const now=Date.now();seen[event.eventId]=now;
   for(const [id,t] of Object.entries(seen))if(t<now-WEEK)delete seen[id];
   store('SStateLiquidityRadar.browserNotify.radarIds.v1',seen);
   const attempt=notification(`${event.symbol}｜智慧雷達新事件`,
      `#${event.primaryRuleId} ${event.primaryTitle}\n注意分數：${event.attentionScore}\n台灣時間 ${tpeTime(now)}`,
      `liq-spotlight-${event.eventId}`,'radar');
   record('radar',{symbol:event.symbol,eventId:event.eventId,score:event.attentionScore,ruleId:event.primaryRuleId,attempt});
  });
 }
 function stats(){const key=todayKey(Date.now()),today=journal.events.filter(e=>e.type==='radar'&&todayKey(e.at)===key);
   return {radar:today.length,attempts:today.filter(e=>e.attempt).length};
 }
 function render(){if(!viewing)return;recent();
  $('browserNotifyRadar').checked=prefs.radar;
  updatePermission();const s=stats();
  $('browserNotifyRadarCount').textContent=String(s.radar);
  $('browserNotifyAttemptCount').textContent=String(s.attempts);
  const list=$('browserNotifyEvents');list.replaceChildren();
  const rows=journal.events.slice().reverse().slice(0,18);
  for(const e of rows){const row=document.createElement('div');row.className='browser-notify-event';
   const when=`${todayKey(e.at)} ${tpeTime(e.at)}`;
   row.textContent=`${when} · ${e.symbol||''} · 雷達 #${e.ruleId}`;
   list.append(row);
  }
  if(!rows.length)list.textContent='尚無事件；首次載入只建立基準，不補發舊訊號。';
 }
 function show(on){viewing=on;panel.hidden=!on;button.setAttribute('aria-expanded',String(on));if(on)render();}
 button.addEventListener('click',e=>{e.stopPropagation();show(!viewing);});
 $('browserNotifyClose').addEventListener('click',()=>show(false));
 document.addEventListener('pointerdown',e=>{if(viewing&&!panel.contains(e.target)&&!button.contains(e.target))show(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&viewing)show(false);});
 $('browserNotifyRadar').addEventListener('change',e=>{prefs.radar=e.target.checked;store(PREF,prefs);render();});
 $('browserNotifyPermissionButton').addEventListener('click',async()=>{
   if(typeof Notification==='function'&&Notification.permission==='default'){
    try{await Notification.requestPermission();}catch(err){console.warn('[BrowserNotify] permission',err);}
   }render();
 });
 $('browserNotifyTest').addEventListener('click',()=>{
   if(!allowed())return;
   try{new Notification('MultiAssetLiquidityRadar｜測試通知',{body:'瀏覽器通知已啟用。正式事件僅在訊號狀態發生變化時通知。',tag:'liq-notify-test'});}catch(err){console.warn('[BrowserNotify] test',err);}
 });
 // Every separate tab maintains its own baseline; localStorage claims deduplicate cross-tab events.
 window.addEventListener('storage',ev=>{if(ev.key===PREF){const latest=read(PREF,{});prefs.radar=!!latest.radar;}if(ev.key===LOG){journal=read(LOG,{events:[]});if(!Array.isArray(journal.events))journal.events=[];recent();}if(viewing)render();});
 recent();store(PREF,prefs);store(LOG,journal);
 updatePermission();
 window.LIQ_BROWSER_NOTIFICATIONS=Object.freeze({onRadar,isMonitoring:()=>prefs.radar,inspect:()=>({prefs:{...prefs},journal:JSON.parse(JSON.stringify(journal)),stats:stats()}),show});
})();
