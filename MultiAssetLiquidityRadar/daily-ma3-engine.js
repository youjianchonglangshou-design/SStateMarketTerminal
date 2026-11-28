/* Daily MA3 scanner: original monitor BB20 and five-day midline regime. */
(function(root,factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PionexDailyMA3=api;})(globalThis,function(){'use strict';
 const DAY=86400000, pct=(a,b)=>(a-b)/b*100;
 function calculate(raw,quote,stamp,Engine){
   const day=Math.floor(stamp/DAY)*DAY;
   if(!quote||![quote.close,quote.open,quote.high,quote.low].every(v=>Number.isFinite(v)&&v>0)||quote.high<Math.max(quote.close,quote.open)||quote.low>Math.min(quote.close,quote.open))throw Error('缺少有效 Scanner 即時行情');
   const days=[...new Map(Engine.normalizeKlines(raw).filter(b=>b.time%DAY===0&&b.time<=day&&[b.open,b.high,b.low,b.close].every(Number.isFinite)&&b.high>=Math.max(b.open,b.close)&&b.low<=Math.min(b.open,b.close)).map(b=>[b.time,b])).values()];
   if(!days.length||days.at(-1).time<day-DAY)throw Error('歷史日 K 過期或缺口');
   const live={time:day,...quote,volume:days.at(-1).time===day?days.at(-1).volume:0};
   if(days.at(-1).time===day)days[days.length-1]=live;else days.push(live);
   if(days.length<140)throw Error('日 K 不足 140 根，無法計算前120根寬度百分位');
   const bb=Engine.rollingBollinger(days,20), points=bb.slice(19).map(x=>({mid:x.mid}));
   const regime=Engine.midlineRegime(points.slice(-10));
   let flatDays=0;
   for(let i=points.length-1;i>=9;i--){if(Engine.midlineRegime(points.slice(i-9,i+1)).state!=='flat')break;
     if(flatDays>0&&days[i+20].time-days[i+19].time!==DAY)break;
     flatDays++;
   }
   const width=x=>(x.upper-x.lower)/x.mid*100, currentWidth=width(bb.at(-1)), history=bb.slice(-121,-1).map(width);
   const compression=history.filter(x=>x<=currentWidth).length/120*100;
   const maAt=i=>(days[i].close+days[i-1].close+days[i-2].close)/3;
   const i=days.length-1, ma3=maAt(i),mid=bb[i].mid,maGap=pct(ma3,mid),priceGap=pct(quote.close,ma3),prevGap=pct(maAt(i-1),bb[i-1].mid);
   const gap=days.slice(-140).some((x,k,a)=>k>0&&x.time-a[k-1].time!==DAY);
   return {price:quote.close,ma3,mid,midState:regime.state,midSlope:regime.recent_5d_slope_pct_per_day,flatDays,flatCapped:flatDays===points.length-9,compression,currentWidth,maGap,priceGap,crossUp:prevGap<=0&&maGap>0,gap};
 }
 function priorityCompare(a,b){const rank={flat:0,rising:1,flattening:2,falling:3};return rank[a.midState]-rank[b.midState]||b.flatDays-a.flatDays||a.compression-b.compression||a.base.localeCompare(b.base,'zh-Hant',{numeric:true});}
 return {calculate,priorityCompare};
});
