// Traços das plantas 2D: móveis, jardim e textos. Metros, x para a direita, y para baixo.
window.PL=(()=>{
const Q=(c,x0,x1,y0,y1,s='')=>`<rect class="${c}" x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" ${s}/>`,O=(c,x,y,r,s='')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}" ${s}/>`,L=(c,x0,y0,x1,y1)=>`<path class="${c}" d="M${x0} ${y0}L${x1} ${y1}"/>`,fill=(v,...a)=>Q('',...a,`fill="var(--${v})"`),
T=(x,y,t,c='',rot=0)=>t.split('|').map((s,i)=>`<text class="${i&&c=='b'?'':c}" transform="translate(${x} ${y})${rot?` rotate(${rot})`:''}" data-dy="${i*16}">${s}</text>`).join(''),
dim=(x0,y0,x1,y1,t)=>{const h=y0==y1,s=.18;return L('d',x0,y0,x1,y1)+(h?L('d',x0,y0-s,x0,y0+s)+L('d',x1,y1-s,x1,y1+s)+T((x0+x1)/2,y0-.17,t,'dt'):L('d',x0-s,y0,x0+s,y0)+L('d',x1-s,y1,x1+s,y1)+T(x0-.17,(y0+y1)/2,t,'dt',-90))},n1=x=>String(Math.round(x*100)/100).replace('.',',');
const door=([hx,hy,w,a0,a1])=>{const p=a=>[hx+w*Math.cos(a*Math.PI/180),hy+w*Math.sin(a*Math.PI/180)];return`<path class="l" d="M${hx} ${hy}L${p(a0)}A${w} ${w} 0 0 ${a1>a0?1:0} ${p(a1)}"/>`};
// móveis e jardim, vistos de cima
const F={drum:(x,z)=>O('f',x-.75,z+.35,.24)+O('f',x+.68,z+.35,.23)+O('f',x,z+.35,.3)+O('f',x-.4,z,.18)+O('f',x+.4,z,.18)+O('f',x,z-.45,.17),amp:(x,z)=>Q('f',x-.27,x+.27,z-.35,z+.35),keys:(x,z)=>Q('f',x-.75,x+.75,z-.17,z+.17)+L('n',x-.7,z-.02,x+.7,z-.02),mic:(x,z)=>O('f',x,z,.12)+L('n',x,z,x+.2,z-.2),
desk:(x,z,l,f)=>Q('f',x,x+.7,z,z+l)+[.08,.54].map(a=>Q('n',x+(f?.52:.1),x+(f?.6:.18),z+l*a,z+l*(a+.38))).join(''),deskh:(x,z,l)=>Q('f',x,x+l,z,z+.65)+[.08,.54].map(a=>Q('n',x+l*a,x+l*(a+.38),z+.1,z+.18)).join(''),chair:(x,z)=>O('f',x,z,.23),
wc:(x,z)=>Q('f',x-.2,x+.2,z+.25,z+.42)+`<ellipse class="f" cx="${x}" cy="${z}" rx=".19" ry=".25"/>`,sink:(x,z)=>Q('f',x,x+.45,z-.1,z+.35)+O('n',x+.22,z+.12,.13),
grill:(x,z)=>Q('g',x,x+1,z,z+.9)+Q('n',x+.15,x+.85,z+.18,z+.75)+[.35,.5,.65].map(a=>L('n',x+a,z+.18,x+a,z+.75)).join(''),counter:(a,b,c,d)=>Q('f',a,b,c,d),pia:(a,b,c,d)=>Q('f',a,b,c,d)+Q('n',a+.2,a+.65,c+.12,d-.12)+[0,.28].map(k=>O('n',b-.6+k,(c+d)/2,.11)).join(''),low:(a,b,c,d)=>Q('f',a,b,c,d),
sofa:(a,b,c,d,s)=>Q('f',a,b,c,d)+({l:L('n',a+.2,c,a+.2,d),r:L('n',b-.2,c,b-.2,d),t:L('n',a,c+.2,b,c+.2),b:L('n',a,d-.2,b,d-.2)})[s],
bench:(x,z,l)=>Q('wd',x,x+l,z-.35,z+.35)+Q('wd',x,x+l,z-.75,z-.5)+Q('wd',x,x+l,z+.5,z+.75),benchv:(x,z,l)=>Q('wd',x-.35,x+.35,z,z+l)+Q('wd',x-.75,x-.5,z,z+l)+Q('wd',x+.5,x+.75,z,z+l),table:(x,z,l)=>[-.3,.3].map(a=>O('f',x+a,z-.58,.16)+O('f',x+a,z+.58,.16)).join('')+Q('f',x-l/2,x+l/2,z-.35,z+.35),round:(x,z,n=4)=>Array.from({length:n},(_,i)=>O('f',x+.75*Math.cos(i*6.283/n+.6),z+.75*Math.sin(i*6.283/n+.6),.19)).join('')+O('f',x,z,.45),
tree:(x,y,r)=>{let p='';const n=9;for(let i=0;i<n;i++){const a=i*6.2832/n,b=(i+1)*6.2832/n;p+=(i?'':`M${x+r*Math.cos(a)} ${y+r*Math.sin(a)}`)+`A${r*.42} ${r*.42} 0 0 1 ${x+r*Math.cos(b)} ${y+r*Math.sin(b)}`}return`<path class="tr" d="${p}Z"/>`+O('wd',x,y,.13)},
bed:(a,b,c,d)=>{let h=Q('',a,b,c,d,'fill="var(--soil)" rx=".12"'),i=0;const w=b-a,e=d-c,P=['#d8436b','#f0b429','#a45bc4','#f2f2ee','#e8722c'];for(let x=a+.28;x<b-.26;x+=.42)for(let y=c+.26;y<d-.2;y+=.42){const k=i++;h+=O('bu',x+(k%2)*.07,y+(k%3)*.05,.2)+O('',x+(k%3)*.06-.03,y-.03,.085,`fill="${P[k*7%5]}"`)}return h},
hedge:(a,b,c,d)=>{let h='';const v=d-c>b-a,m=v?(a+b)/2:(c+d)/2,s=v?c:a,e=v?d:b,r=Math.min(b-a,d-c)/2;for(let t=s+r;t<=e-r+.01;t+=r*1.15)h+=v?O('bu',m,t,r):O('bu',t,m,r);return h},
seat:(a,b,c,d)=>Q('wd',a,b,c,d,'rx=".06"')+(b-a>d-c?L('n',a+.05,(c+d)/2,b-.05,(c+d)/2):L('n',(a+b)/2,c+.05,(a+b)/2,d-.05)),
fire:(x,y,r=1.55,gap=.5)=>O('st',x,y,r+.55)+[0,1,2,3].map(i=>{const a=i*1.5708+gap/2,b=(i+1)*1.5708-gap/2,q=(R,t)=>[x+R*Math.cos(t),y+R*Math.sin(t)];return`<path class="wd" d="M${q(r,a)}A${r} ${r} 0 0 1 ${q(r,b)}L${q(r+.4,b)}A${r+.4} ${r+.4} 0 0 0 ${q(r+.4,a)}Z"/>`}).join('')+O('g',x,y,.5)+O('',x,y,.3,'fill="#ee7a24"')+O('',x,y,.15,'fill="#ffd24a"'),
stones:(...p)=>p.map(([x,y],i)=>`<ellipse class="st" cx="${x}" cy="${y}" rx="${.3+(i%2)*.05}" ry=".23"/>`).join(''),path:(a,b,c,d)=>Q('st',a,b,c,d),
rede:(x0,y0,x1,y1)=>{const mx=(x0+x1)/2,my=(y0+y1)/2,a=Math.atan2(y1-y0,x1-x0)*57.3,l=Math.hypot(x1-x0,y1-y0);return L('l',x0,y0,x1,y1)+`<ellipse cx="${mx}" cy="${my}" rx="${l*.36}" ry=".36" transform="rotate(${a} ${mx} ${my})" fill="var(--tint)" stroke="var(--acc)" stroke-width=".04"/>`},
horta:(a,b,c,d)=>{let h=Q('wd',a,b,c,d);for(let x=a+.25;x<b-.1;x+=.36)for(let y=c+.25;y<d-.1;y+=.36)h+=O('bu',x,y,.13);return h},perg:(a,b,c,d)=>{let h=Q('',a,b,c,d,'fill="var(--deck)"')+Q('l da',a,b,c,d);for(let x=a+.4;x<b;x+=.45)h+=L('n',x,c,x,d);return h},
ring:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--soil)" stroke-width=".4"/>`+O('n',x,y,r+.2)+O('n',x,y,r-.2),luz:(x0,y0,x1,y1)=>{let h=`<path class="n" d="M${x0} ${y0}L${x1} ${y1}"/>`;for(let i=1;i<8;i++)h+=O('',x0+(x1-x0)*i/8,y0+(y1-y0)*i/8,.09,'fill="#f3b92f"');return h}};
const stair=(W,zs)=>{const ze=zs-4.76,zl=ze-1.3;let h=fill('stone',W+.1,W+1.1,zl,zs);for(let i=0;i<=17;i++)h+=L('l',W+.1,zs-i*.28,W+1.1,zs-i*.28);return h+Q('l',W+.1,W+1.1,ze,zs)+Q('l',W,W+1.1,zl,ze)+L('r',W+.6,zs-.3,W+.6,ze+.35)+`<path class="r" d="M${W+.45} ${ze+.6}L${W+.6} ${ze+.35}L${W+.75} ${ze+.6}"/>`};

// versões mais detalhadas dos móveis
const C=(x,y,r,s)=>`<circle cx="${x}" cy="${y}" r="${r}" ${s}/>`,sofaC=(a,b,c,d,s)=>{const v=s=='l'||s=='r',n=Math.max(1,Math.round((v?d-c:b-a)/.75)),e=.16,k=.22,[x0,x1,y0,y1]=v?[s=='l'?a+k:a,s=='l'?b:b-k,c+e,d-e]:[a+e,b-e,s=='t'?c+k:c,s=='t'?d:d-k];let h=Q('f',a,b,c,d,'rx=".12"');for(let i=0;i<n;i++)h+=v?Q('f',x0,x1,y0+(y1-y0)*i/n,y0+(y1-y0)*(i+1)/n,'rx=".09"'):Q('f',x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n,y0,y1,'rx=".09"');return h};
Object.assign(F,{
drum:(x,z)=>C(x-.72,z+.28,.27,'class="pr"')+C(x+.72,z+.3,.25,'class="pr"')+C(x-.82,z-.3,.2,'class="pr"')+[[-.72,.28],[.72,.3],[-.82,-.3]].map(p=>O('n',x+p[0],z+p[1],.04)).join('')+Q('f',x-.29,x+.29,z+.12,z+.58,'rx=".06"')+L('n',x-.29,z+.5,x+.29,z+.5)+[[-.24,-.02,.17],[.22,-.02,.18],[.6,-.22,.22],[-.48,-.28,.18]].map(p=>O('f',x+p[0],z+p[1],p[2])+O('n',x+p[0],z+p[1],p[2]-.04)).join('')+C(x,z-.55,.17,'class="dk"'),
amp:(x,z)=>Q('f',x-.27,x+.27,z-.35,z+.35,'rx=".04"')+Q('dk',x-.2,x+.2,z-.2,z+.3)+[-.15,-.05,.05,.15].map(a=>O('n',x+a,z-.275,.025)).join(''),
keys:(x,z)=>{let h=Q('f',x-.75,x+.75,z-.18,z+.18);for(let a=-.68;a<.7;a+=.085)h+=L('n',x+a,z-.02,x+a,z+.15);return h+L('n',x-.7,z-.02,x+.7,z-.02)},
mic:(x,z)=>L('n',x-.14,z-.1,x,z)+L('n',x+.15,z-.08,x,z)+L('n',x,z+.17,x,z)+C(x,z,.055,'class="dk"'),
guit:(x,z)=>`<g transform="translate(${x} ${z})"><ellipse class="dk" cx="0" cy=".2" rx=".17" ry=".19"/><ellipse class="dk" cx="0" cy="-.03" rx=".13" ry=".13"/><path class="l" d="M0 .1V-.58M-.06 -.5H.06M-.06 -.57H.06"/></g>`,
chair:(x,z)=>O('f',x,z,.24)+O('n',x,z,.15),sofa:sofaC,sofab:(a,b,c,d)=>sofaC(a,b,c,d,'b'),sofat:(a,b,c,d)=>sofaC(a,b,c,d,'t'),
tapete:(a,b,c,d)=>{let h=Q('tp',a,b,c,d);for(let t=.22;t<b-a+d-c;t+=.22){const x0=Math.min(b,a+t),y0=c+Math.max(0,t-(b-a)),x1=Math.max(a,a+t-(d-c)),y1=Math.min(d,c+t);h+=L('tl',x0,y0,x1,y1)}return h},
vaso:(x,z,r=.34)=>{let h=O('f',x,z,r*.45);for(let i=0;i<8;i++)h+=`<ellipse class="lf" cx="0" cy="${-r*.58}" rx="${r*.17}" ry="${r*.45}" transform="translate(${x} ${z}) rotate(${i*45+10})"/>`;return h},
rack:(a,b,c,d)=>{const v=d-c>b-a,n=Math.max(2,Math.round((v?d-c:b-a)/.27));let h=Q('f',a,b,c,d);for(let i=0;i<n;i++)h+=v?Q(i%2?'n':'dk',a+.07,b-.07,c+.06+(d-c-.1)*i/n,c+(d-c-.1)*(i+1)/n):Q(i%2?'n':'dk',a+.06+(b-a-.1)*i/n,a+(b-a-.1)*(i+1)/n,c+.08,d-.08);return h},
tecl:(x,z)=>{let h=Q('f',x-.15,x+.15,z-.62,z+.62);for(let a=-.54;a<.6;a+=.09)h+=L('n',x-.13,z+a,x+.03,z+a);return h+L('n',x+.04,z-.6,x+.04,z+.6)},caixa:(x,z)=>Q('dk',x-.17,x+.17,z-.17,z+.17)+O('f',x-.02,z,.09),polt:(x,z,r)=>`<g transform="translate(${x} ${z}) rotate(${-r})">`+Q('f',-.4,.4,-.38,.38,'rx=".14"')+Q('f',-.27,.27,-.2,.38,'rx=".09"')+'</g>',
criado:(x,z)=>O('f',x,z,.2),lixo:(x,z)=>O('f',x,z,.16)+O('n',x,z,.11),apar:(a,b,c,d)=>Q('wd',a,b,c,d),
churr:(a,b,c,d)=>Q('g',a,b,c,d)+Q('dk',a+.12,b-.12,c+.14,d-.14)+[.3,.5,.7].map(k=>L('n',a+(b-a)*k,c+.14,a+(b-a)*k,d-.14)).join(''),
low:(a,b,c,d)=>Q('wd',a,b,c,d,'rx=".05"'),table:(x,z,l)=>{const n=Math.max(2,Math.round(l/.6));let h='';for(let i=0;i<n;i++){const u=x-l/2+l*(i+.5)/n;h+=Q('f',u-.17,u+.17,z-.66,z-.36,'rx=".06"')+Q('f',u-.17,u+.17,z+.36,z+.66,'rx=".06"')}return h+Q('wd',x-l/2,x+l/2,z-.35,z+.35,'rx=".04"')},
counter:(a,b,c,d)=>{const v=d-c>b-a;return Q('f',a,b,c,d)+(v?Q('n',a+.1,b-.1,c+.18,c+.58):Q('n',a+.18,a+.58,c+.1,d-.1))+(v?[.25,.5].map(k=>O('n',(a+b)/2,d-k,.09)):[.25,.5].map(k=>O('n',b-k,(c+d)/2,.09))).join('')},
cad:(x,z)=>Q('wd',x-.3,x+.3,z-.3,z+.3,'rx=".04"')+Q('wd',x+.22,x+.34,z-.3,z+.3),foam:(a,b,c,d)=>{const v=d-c>b-a;let h='';for(let t=(v?c:a)+.1;t<(v?d:b)-.5;t+=.62)h+=v?Q('fo',a,b,t,t+.5):Q('fo',t,t+.5,c,d);return h},
ombr:(x,y,r)=>{let h=C(x,y,r,'class="pr" fill-opacity=".8"');for(let i=0;i<8;i++)h+=L('n',x,y,x+r*Math.cos(i*.785),y+r*Math.sin(i*.785));return h},
posts:(...p)=>p.map(([x,z])=>Q('w',x-.08,x+.08,z-.08,z+.08)).join('')});
const fit=(s,vb,html)=>{s.setAttribute('viewBox',vb.join(' '));s.innerHTML=html;const f=()=>{const k=vb[2]/(s.clientWidth||760);s.style.setProperty('--k',k);s.querySelectorAll('[data-dy]').forEach(t=>t.setAttribute('dy',t.dataset.dy*k))};s._ro&&s._ro.disconnect();(s._ro=new ResizeObserver(f)).observe(s);f()};
const n2=x=>x.toFixed(2).replace('.',',');
const abre=(r,g)=>g?Q('g',...r)+(r[1]-r[0]>r[3]-r[2]?L('l',r[0],(r[2]+r[3])/2,r[1],(r[2]+r[3])/2):L('l',(r[0]+r[1])/2,r[2],(r[0]+r[1])/2,r[3])):fill('room',...r);
// escada a partir do mesmo dado do 3D; seta = subindo ou descendo
const escada=(e,sobe)=>{let {x0,x1,zs,tr=.28,ln=1.3,rot}=e;const run=17*tr;let h=fill('stone',x0,x1,zs-run-ln,zs);for(let i=0;i<=17;i++)h+=L('l',x0,zs-i*tr,x1,zs-i*tr);const ze=zs-run,c=(x0+x1)/2,a=sobe?[zs-.3,ze+.35,.25]:[ze+.35,zs-.3,-.25];h+=Q('l',x0,x1,ze,zs)+Q('l',x0,x1,ze-ln,ze)+L('r',c,a[0],c,a[1])+`<path class="r" d="M${c-.15} ${a[1]+a[2]}L${c} ${a[1]}L${c+.15} ${a[1]+a[2]}"/>`;return rot?`<g transform="${rot==2?'rotate(180)':'matrix(0 1 -1 0 0 0)'}">${h}</g>`:h};
// planta da laje, a partir do dado do 3D
const laje=(o,x)=>{let h=[...o.cover,...o.body].map(r=>fill('stone',...r)+Q('l',...r)).join('')+o.deck.map(r=>fill('deck',...r)).join('');
 const J=o.jard||(()=>{const b=o.body[0],z1=o.fim||o.deck[0][3],q=[[20.6,22,o.fim&&o.cover[0][2]<b[2]?o.cover[0][2]:b[2],z1]];if(!b[2])q.push([b[0],20.6,0,1.4]);if(o.fim)q.push([b[0],20.6,o.deck[0][3]+.1,z1]);return q})();
 h+=J.map(r=>fill('soil',...r.slice(0,4))+F.hedge(r[0]+.12,r[1]-.12,r[2]+.1,r[3]-.1)).join('');
 h+=escada(o.stair,0)+o.rail.map(r=>`<path class="rl" d="M${r[0]} ${r[1]}L${r[2]} ${r[3]}"/>`).join('');
 if(o.perg){const [a,c,w,l]=o.perg;h+=F.sofa(a+w-.8,a+w-.1,c+.2,c+l-.2,'r')+F.low(a+w-1.7,a+w-1.1,c+.7,c+l-.7)+Q('l da',a,a+w,c,c+l);for(let q=a+.3;q<a+w;q+=.42)h+=L('n',q,c,q,c+l);h+=F.posts([a,c],[a+w,c],[a,c+l],[a+w,c+l])}
 h+=(o.deckf||[]).map(([k,...a])=>F[k](...a)).join('')+o.cad.map(c=>F.cad(...c)).join('');
 {const [a,c,ry,k]=o.sign,s=2.5*k,v=Math.abs(Math.sin(ry))>.5;h+=`<path class="neon" d="${v?`M${a} ${c-s}V${c+s}`:`M${a-s} ${c}H${a+s}`}"/>`}
 return h+(x||'')};
return{Q,O,L,fill,T,dim,n1,n2,door,F,stair,fit,abre,escada,laje}})();
