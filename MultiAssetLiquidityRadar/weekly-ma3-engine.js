/* PIONEX weekly scanner: same UTC Monday aggregation and actual-close SMA as chart4h.js. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PionexWeeklyMA3=api;})(globalThis,function(){'use strict';
 const DAY=86400000,WEEK=7*DAY;
 const monday=t=>Math.floor((t+3*DAY)/WEEK)*WEEK-3*DAY;
 const pct=(a,b)=>(a-b)/b*100;
 function maState(s){return s < -3?'steep-down':s < -1?'down':s<=0?'flat':s<1?'slight-up':s<=3?'up':'steep-up';}
 // Same numeric thresholds as the original regime, explicitly applied to one WEEK, not one day.
 function midState(s,prev){return s>=.12?'rising':s>-.25?'flat':s>=-.65&&Number.isFinite(prev)&&s-prev>=.12?'flattening':'falling';}
 function calculate(raw,quote,stamp,Engine){
   const day=Math.floor(stamp/DAY)*DAY,week=monday(day);
   if(!quote||![quote.close,quote.open,quote.high,quote.low].every(v=>Number.isFinite(v)&&v>0)||quote.high<Math.max(quote.close,quote.open)||quote.low>Math.min(quote.close,quote.open))throw Error('缺少有效 Scanner 即時行情');
   const days=[...new Map(Engine.normalizeKlines(raw).filter(b=>b.time%DAY===0&&b.time<=day&&b.high>=Math.max(b.open,b.close)&&b.low<=Math.min(b.open,b.close)).map(b=>[b.time,b])).values()];
   if(!days.length||days.at(-1).time<day-DAY)throw Error('歷史日 K 過期或缺口，拒絕以舊資料接上現價');
   const live={time:day,open:quote.open,high:quote.high,low:quote.low,close:quote.close,volume:days.at(-1).time===day?days.at(-1).volume:0};
   if(days.at(-1).time===day)days[days.length-1]=live;else days.push(live);
   const weeks=[];
   for(const b of days){const t=monday(b.time),w=weeks.at(-1);if(!w||w.time!==t)weeks.push({...b,time:t,firstDay:b.time,days:1});else{w.high=Math.max(w.high,b.high);w.low=Math.min(w.low,b.low);w.close=b.close;w.volume+=b.volume;w.days++;}}
   if(weeks.length&&weeks[0].firstDay!==weeks[0].time)weeks.shift();
   if(weeks.length<21)throw Error('周 K 不足 21 根，無法計算 BB20 斜率');
   const recent=weeks.slice(-22);if(recent.some((w,i)=>i>0&&w.time!==recent[i-1].time+WEEK))throw Error('歷史周 K 缺口');
   const last=weeks.at(-1);if(last.time!==week||last.firstDay!==week)throw Error('本周起始日 K 缺口，周開盤價無法確認');
   const required=weeks.slice(-21),gap=required.some(w=>w.days<(w.time===week?Math.floor((day-week)/DAY)+1:7));
   const bb=Engine.rollingBollinger(weeks,20),mid=bb.at(-1).mid,oldMid=bb.at(-2).mid,olderMid=bb.at(-3)?.mid;
   const maAt=i=>(weeks[i].close+weeks[i-1].close+weeks[i-2].close)/3;
   const i=weeks.length-1,ma3=maAt(i),maPrev=maAt(i-1),maSlope=pct(ma3,maPrev),midSlope=pct(mid,oldMid),prevMidSlope=Number.isFinite(olderMid)&&olderMid>0?pct(oldMid,olderMid):NaN;
   return {price:last.close,pct:pct(last.close,last.open),weekOpen:last.open,weekTime:week,ma3,mid,maSlope,midSlope,maState:maState(maSlope),midState:midState(midSlope,prevMidSlope),maAbove:ma3>mid,priceAbove:last.close>ma3,gap};
 }
 return {calculate,monday,maState,midState};
});
