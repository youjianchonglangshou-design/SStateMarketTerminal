/* Multi-Asset Liquidity Radar v1.0.0 — watchlist from user's chosen symbols. */
(function(g){ 'use strict';
const crypto=["AAVE","ADA","AIXBT","ALGO","APT","ARB","ASTER","ATOM","AVAX","BCH","BNB","BONK","BTC","CRV","DOGE","ENA","ETC","ETH","ETHFI","FARTCOIN","FIL","FLOKI","GRASS","HBAR","HYPE","ICP","INJ","JTO","JUP","KAITO","LDO","LIGHTER","LINK","LTC","MON","MOODENG","NEAR","ONDO","OP","PENDLE","PENGU","PEPE","PNUT","POL","POPCAT","PUMP","RENDER","S","SOL","STX","SUI","TAO","TIA","TRUMP","UNI","VIRTUAL","WIF","WLD","XLM","XPL","XRP","ZEC","ZRO"];
// CRMX deliberately excluded. SOXLX explicitly called out in user's CoinGlass example.
const tokenized=[];
const cgOverrides={CL:['CL'],MUX:['MU'],XAU:['XAU'],PEPE:['1000PEPE']};
const all=[...crypto.map(id=>({id,group:'crypto'})),...tokenized.map(id=>({id,group:'stock'}))].map(s=>({
 ...s,pionex:(s.id==='CL'?'WTI':s.id)+'_USDT_PERP',tv:'PIONEX:'+s.id+'USDT.P',cg:cgOverrides[s.id]||[s.group==='stock'?s.id.replace(/X$/,''):s.id]
}));
g.LIQ_SYMBOLS=Object.freeze(all);
g.LIQ_VERSION='2.2.0-rc.1';
})(window);
