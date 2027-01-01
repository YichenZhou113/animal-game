/* ---------- league rules: pool, worth, bids, line-ups ---------- */
const TM=[{k:'A',n:'铁笼',d:'见到大块头就加价',c:'#6fa8dc'},{k:'B',n:'你',d:'',c:'#ffd24a'},{k:'C',n:'狼烟',d:'最爱成群的',c:'#7fc98a'},{k:'D',n:'老猎人',d:'算得精，很少冲动',c:'#c79be0'}];
const ri=n=>Math.floor(Math.random()*n),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const NP=24,score=id=>Math.round(60+.39*RT[id]),tier=id=>RT[id]>=78?0:RT[id]>=55?1:RT[id]>=30?2:3,TN=['霸主','猛将','能打','冷门'];
/* 24 packs: 9 herds, 10 loners, 5 giants, one from each strength band */
const drawPool=seen=>{const out=[];for(const[k,n]of[['P',9],['S',10],['G',5]]){const l=AN.filter(a=>a.kind===k).sort((a,b)=>RT[b.id]-RT[a.id]);for(let i=0;i<n;i++){const b=l.slice(Math.floor(i*l.length/n),Math.floor((i+1)*l.length/n)),f=b.filter(a=>!seen.includes(a.id)),p=f.length?f:b;out.push(p[ri(p.length)].id)}}return shuf(out)};
/* chance in its own event on this edition's ground, against everyone else of its kind */
const PC={},form=(id,L)=>{const k=id+L;if(PC[k]!=null)return PC[k];const a=byId[id],l=AN.filter(b=>b!==a&&(a.kind==='G'||b.kind===a.kind));return PC[k]=Math.round(l.reduce((w,b)=>w+odds(whole(id),whole(b.id),L,10),0)/l.length*100)};
/* weight in the big brawl: logits, moved by the ground */
const might=(id,L)=>BR[id]*(byId[id].home.includes(L)?1.2:byId[id].bad.includes(L)?.72:1)+.15,rumble=id=>Math.round(40+59*Math.pow(BR[id]/2.6,.7)),bondV=ids=>bonds(ids).reduce((t,b)=>t+(b.n>2?1:.42)+(b.f==='bear'?.25:0),0);
const bestOf=(ids,k,L)=>ids.filter(i=>byId[i].kind===k).sort((a,b)=>form(b,L)-form(a,L))[0]||null;
const p2=d=>1/(1+Math.exp(-.95*d));
/* the ring rewards depth: every loner adds its weight, moved by the ground */
const ringW=(id,L)=>RG_[id]*(byId[id].home.includes(L)?1.2:byId[id].bad.includes(L)?.72:1);
const worth=(ids,L,exp=0)=>{const p=bestOf(ids,'P',L),s=ids.filter(i=>byId[i].kind==='S'),a=p?form(p,L)/100:exp?.22:.02,c=s.length?1/(1+Math.exp(-.75*(s.reduce((t,i)=>t+ringW(i,L),0)-5))):exp?.16:.02,b=p2(ids.reduce((t,i)=>t+might(i,L),0)+bondV(ids)+(5-ids.length)*exp-5.4);return a*b+c*(a+b-2*a*b)};
const need=t=>5-t.ros.length,room=t=>need(t)?t.money-(need(t)-1):0;
const limit=(S,ti,id)=>{const t=S.teams[ti],n=need(t);if(!n)return 0;const a=byId[id],ids=t.ros.map(x=>x.id),E=1.1,g=worth(ids.concat(id),S.land,E)-worth(ids,S.land,E),left=NP-S.i,taste=ti===0&&a.kind==='G'?1.1:ti===2&&a.kind==='P'?1.18:1,noise=1+(Math.random()-.5)*(ti===3?.16:.42);
let v=20*Math.pow(Math.max(0,g)/.098,1.1)*taste*noise*cap(t.money/n/20,.45,2.4);const lack=k=>a.kind===k&&!ids.some(i=>byId[i].kind===k)&&S.order.slice(S.i+1).filter(i=>byId[i].kind===k).length<=4;if(lack('P')||lack('S'))v=v*1.5+4;if(left<=n+2)v=Math.max(v*1.4,2);if(g>.004)v=Math.max(v,1);return cap(Math.round(Math.min(v,46+ri(14))),0,room(t))};
const crew=ids=>ids.map(id=>({c:byId[id]}));
const autoLine=(ids,L)=>{const P=bestOf(ids,'P',L);return{P,f:P?byId[P].forte:null,S:lineOrder(ids.filter(i=>byId[i].kind==='S'),i=>form(i,L))}};
/* computer's formation: half the time what it is best at, a third of the time the answer to your best, else anything */
const beatOf=f=>Object.keys(FM).find(k=>FM[k].beat===f),bluff=(me,foe)=>{const x=Math.random();return x<.45||!foe?byId[me].forte:x<.8?beatOf(byId[foe].forte):Object.keys(FM)[ri(3)]};
/* three events: herds, everyone, the loners' ring. First to two. A side with nobody to send loses that event. */
const EV=[{k:'P',n:'群战',d:'各派一群，暗中选阵型，互相克'},{k:'A',n:'大乱斗',d:'五张全上，同族凑两张就有羁绊'},{k:'S',n:'擂台',d:'独行轮流上，赢的带伤留下，输的换人'}];
const none=(a,b,x={})=>({w:a?0:b?1:ri(2),why:'none',rd:0,A:[],B:[],...x});
const playEv=(e,m,L)=>{if(e===2){const A=m.x.S,B=m.y.S;if(!A.length||!B.length)return none(A.length,B.length);const R=ringNew(A,B);let g=0;while(ringOver(R)<0&&g++<20){[0,1].forEach(s=>{if(!R.on[s])ringSet(R,s,live(R,s)[0].id)});leg(R,L,Math.random)}return ringEv(R,A,B,L)}
const f=x=>e===1?crew(x.ids):x.P?whole(x.P):[],A=f(m.x),B=f(m.y);if(!A.length||!B.length)return none(A.length,B.length);const opt=e===0?{f:formF(m.x.P,m.x.f,m.y.P,m.y.f)}:{};return{...battle(A,B,L,Math.random,1,opt),A:A.map(z=>z.c.id),B:B.map(z=>z.c.id),p:odds(A,B,L,e===1?80:200,opt),...(e===0?{fm:[m.x.f,m.y.f],p0:odds(A,B,L,200)}:{})}};
const ringEv=(R,A,B,L)=>({w:ringOver(R)<0?0:ringOver(R),why:'ko',rd:R.log.reduce((t,l)=>t+l.rd,0),A,B,p:gOdds(A,B,L),log:R.log,st:R.q.map(l=>l.map(f=>({id:f.id,n:1,left:f.out?0:1,k:f.k,dm:f.dm})))});
const tally=m=>m.ev.reduce((t,e)=>{t[e.w]++;return t},[0,0]),over=m=>Math.max(...tally(m))>1;
const lockCode=s=>{let h=2166136261;for(const c of s+Math.random()){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,'0').slice(0,4)};
