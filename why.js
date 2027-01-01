/* why one side is favoured: level one difference, replay the fight, and see how far the odds move */
const WF=['mass','n','atk','def','mob','grit','sk','land'];
const WC={},reasons=(A,B,L,N=90)=>{const a=A[0].c,b=B[0].c,na=A[0].n||a.n,nb=B[0].n||b.n,key=[a.id,na,b.id,nb,L].join();if(WC[key])return WC[key];
const mk=off=>{const av=k=>(a[k]+b[k])/2,g=Math.sqrt(a.kg*b.kg),m=Math.max(1,Math.round(Math.sqrt(na*nb)));return[[a,na],[b,nb]].map(([z,n])=>{const c={...z};for(const k of['atk','def','mob','grit'])if(off.has(k))c[k]=av(k);if(off.has('mass'))c.kg=g;if(off.has('sk'))c.sk='';if(off.has('land')){c.home=[];c.bad=[]}return[{c,n:off.has('n')?m:n}]})};
const run=(off,s)=>{const[x,y]=mk(off),q=seeded(s);let w=0;for(let i=0;i<5;i++)q();for(let i=0;i<N;i++)w+=battle(x,y,L,q).w===0;return w/N};
const base=run(new Set,4711),o=[],same={mass:a.kg===b.kg,n:na===nb,land:land(a,L)===land(b,L)};
for(const f of WF){if(same[f])continue;const d=((base-run(new Set([f]),4711))+(run(new Set(WF.filter(z=>z!==f)),977)-.5))/2*100,p=d>0?a:b,q=d>0?b:a;if(Math.abs(d)<6||['atk','def','mob','grit'].includes(f)&&p[f]<=q[f])continue;
const r=(p.kg/q.kg),pn=d>0?na:nb,qn=d>0?nb:na,t={mass:r>1?`${p.name}单只重 ${r>=10?Math.round(r):r.toFixed(1)} 倍`:`${p.name}个头小，更灵便`,n:pn>qn?`${p.name}多 ${pn-qn} ${p.unit}`:`${p.name}少而精，不怕折损`,atk:`${p.name}攻击更狠，${p.atk} 对 ${q.atk}`,def:`${p.name}更抗打，${p.def} 对 ${q.def}`,mob:`${p.name}更敏捷，${p.mob} 对 ${q.mob}`,grit:`${p.name}更凶，${p.grit} 对 ${q.grit}`,sk:`${p.name}的“${SK[p.sk][0]}”`,land:land(p,L)>1?`${LAND[L].s}是${p.name}的主场`:`${q.name}在${LAND[L].s}水土不服`}[f];o.push([d,t])}
return WC[key]=o.sort((x,y)=>Math.abs(y[0])-Math.abs(x[0])).slice(0,4)};
