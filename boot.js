/* files: from the folder when hosted, from inside the page when it is a single file */
const PK=window.__PK||null,PU={},F=p=>{if(!PK||!PK[p])return p;if(!PU[p])PU[p]=URL.createObjectURL(new Blob([UB(PK[p])],{type:{jpg:'image/jpeg',webp:'image/webp',mp3:'audio/mpeg'}[p.split('.').pop()]}));return PU[p]};
const UB=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u},FB=p=>PK&&PK[p]?Promise.resolve(UB(PK[p]).buffer):fetch(p).then(r=>r.arrayBuffer());
if(!Array.prototype.at)Array.prototype.at=function(i){return this[i<0?this.length+i:i]};
if(!(window.CSS&&CSS.supports&&CSS.supports('width','1cqw'))||window.__noq){const z=()=>document.querySelectorAll('.cd').forEach(e=>{const w=e.offsetWidth;if(w)e.style.setProperty('--q',w/100+'px')});new MutationObserver(z).observe(document.documentElement,{childList:true,subtree:true});addEventListener('resize',z)}
/* WeChat on Android enlarges page text by the phone's own setting and breaks the cards */
const wx=()=>{try{WeixinJSBridge.invoke('setFontSizeCallback',{fontSize:0});WeixinJSBridge.on('menu:setfont',()=>WeixinJSBridge.invoke('setFontSizeCallback',{fontSize:0}))}catch(e){}};if(window.WeixinJSBridge)wx();else document.addEventListener('WeixinJSBridgeReady',wx);
