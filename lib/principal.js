// Planta principal, enviada pelo José. Uma lista só alimenta as plantas e as maquetes.
// x da esquerda para a direita, z do fundo do estúdio para o lobby. Ambientes com as medidas da planta; as paredes somam por fora.
window.PRI=(()=>{
const W=6.5,T=13.85,RET={tapete:1,sofa:1,sofab:1,rack:1,low:1,apar:1,counter:1,churr:1},LARG={desk:.7,sink:.45};
const walls=[[0,6.5,0,.25],[0,.25,.25,13.6],[6.25,6.5,.25,13.6],[0,6.5,13.6,13.85],[.25,6.25,5.25,5.5],[1.45,1.6,5.5,9.15],[1.6,6.25,7.5,7.65],[.25,6.25,9.15,9.3]],
 open=[{r:[.4,1.3,5.25,5.5],k:'p'},{r:[1.45,1.6,6.1,6.9],k:'p'},{r:[1.8,2.6,9.15,9.3],k:'p'},{r:[.4,1.3,9.15,9.3],k:'p'},{r:[0,.25,12.1,13.05],k:'p'},{r:[0,.25,10.1,11.6],k:'v',y:[1.1,2.2]}],
 doors=[[.4,5.25,.9,-90,0],[1.6,6.1,.8,0,90],[1.8,9.15,.8,-90,0],[.4,9.15,.9,-90,0],[.25,13.05,.95,0,-90]],
 f=[['tapete',3.7,5.8,.75,2.35],['drum',4.75,1.4],['amp',1.95,.68],['amp',2.65,.68],['guit',3.3,.98],['vaso',.7,.75],['sofa',.35,1.15,1.7,4.2,'l'],['tapete',1.3,2.3,1.75,4.3],['desk',5.5,2.8,1.75,1],['tecl',5.72,3.68],['chair',5.1,3.68,1],['caixa',5.95,2.55],['caixa',5.95,4.8],
 ['rack',5.5,6.15,5.7,7.35,1.9],['rack',2.5,3.6,6.95,7.42,.75],['rack',4.2,4.75,6.95,7.42,.6],['sink',3.1,8.76],['wc',4.7,8.66],['lixo',5.5,8.92],
 ['apar',.33,.68,10.1,11.6],['vaso',5.75,10.15],['tapete',1.75,4.7,11,13],['polt',1.75,11.3,45],['polt',4.6,11.3,-45],['low',2.6,3.8,11.45,12.05],['sofab',2.15,4.25,12.6,13.45],['criado',5,12.4],['apar',5.2,6.15,13.15,13.5]];
// s = espelhar na horizontal, dx = deslocar
const faz=(s,dx)=>{const X=x=>Math.round((s?W-x:x+dx)*1e3)/1e3,R=r=>s?[X(r[1]),X(r[0]),...r.slice(2)]:[X(r[0]),X(r[1]),...r.slice(2)],
 mv=([k,...a])=>RET[k]?[k,...R(a).map(v=>s&&v=='l'?'r':s&&v=='r'?'l':v)]:LARG[k]?[k,s?X(a[0]+LARG[k]):X(a[0]),a[1],...a.slice(2).map((v,i)=>k=='desk'&&i==1?(s?0:1):v)]:k=='chair'?[k,X(a[0]),a[1],s?0:1]:k=='polt'?[k,X(a[0]),a[1],s?-a[2]:a[2]]:[k,X(a[0]),...a.slice(1)];
 return{X,R,walls:walls.map(R),open:open.map(o=>({...o,r:R(o.r)})),doors:doors.map(d=>s?[X(d[0]),d[1],d[2],180-d[3],180-d[4]]:[X(d[0]),...d.slice(1)]),f:f.map(mv),sala:R([.25,6.25,.25,5.25]),body:[R([0,W,0,T])],cover:[R([-1.3,0,11.6,T])],
  rooms:[['Estúdio','6,00 × 5,00 m',X(3.4),3.3,1],['Área técnica','4,65 × 2,00 m',X(3.6),6.15,1],['Banheiro','4,65 × 1,50 m',X(4.1),8,1],['Corredor','1,20 m',X(.85),7.2],['Lobby','6,00 × 4,30 m',X(3.3),10.1,1]]}};
const t='Estúdio de 6 × 5 m, corredor com a área técnica, e um lobby na entrada com o banheiro. A laje vira a área de festa, com churrasqueira, mesa, pergolado e cadeiras para o pôr do sol.';
const A=faz(1,0),B=faz(0,15.5),b=x=>x+15.5;
const frente={n:'Planta principal',t,...A,gen:1,W,C:T,T,x:.12,vf:5,park:9.9,zs:11.7,m:[90,3,67],mv:'Entrada coberta',posts:[],luz:[3.25,2.7,11.4],campo:1.3,
 open:[...A.open,{r:[1.6,4.9,13.6,13.85],k:'v',y:[.9,2.3]}],stair:{x0:6.5,x1:7.6,zs:11.7,out:'r'},deck:[[1.5,6.4,.1,13.75]],rail:[[1.5,.1,6.4,.1],[1.5,.1,1.5,13.75],[1.5,13.75,6.4,13.75],[6.4,13.75,6.4,6.95],[6.4,5.64,6.4,.1]],jard:[[0,1.4,0,T]],
 perg:[2.2,2,3.2,2.8],cad:[[2.4,10.6],[2.4,11.6],[2.4,12.6]],deckf:[['bench',2.2,7.2,2.6],['counter',5.8,6.35,8.2,10.05],['churr',5.45,6.35,10.1,11],['vaso',5.9,5],['vaso',5.9,13.2]],sign:[3.25,T,0,1],gente:[[7.3,13.2]],laje:[[9.2,8,15.6],[3,3.3,6]],cam:[[17.2,8.4,3.2],[5.4,1.9,-10.8]]};
const fundo={n:'Planta principal',t,...B,gen:1,back:true,mv:'Entrada coberta',m:[90,3,4.8,16],semArv:1,alto:19,posts:[],luz:[b(3.25),2.7,11.4],
 stair:{x0:b(-1.1),x1:b(0),zs:7.4,ln:1.1,out:'l'},deck:[[b(.1),b(5),1.5,12.3]],rail:[[b(.1),1.5,b(5),1.5],[b(5),1.5,b(5),12.3],[b(5),12.3,b(.1),12.3],[b(.1),12.3,b(.1),2.65]],jard:[[b(5.1),22,0,T],[b(0),b(5.1),0,1.4],[b(0),b(5.1),12.4,T,1]],
 perg:[b(1.6),2.9,3.1,2.8],cad:[[b(1.1),9.4],[b(1.1),10.4],[b(1.1),11.4]],deckf:[['bench',b(1.8),7.2,2.6],['counter',b(4.35),b(4.9),8.2,10.05],['churr',b(4),b(4.9),10.1,11],['vaso',b(.5),8.1]],sign:[b(0),9.3,-Math.PI/2,1],laje:[[b(7.2),8.2,15.2],[b(1.2),3.4,5.2]],
 g:[['cerca',9.4,22,17.55,18.5],['fire',11.4,10.7],['tree',12.3,15.5,1],['bed',16,21.4,14.9,16.1],['stone',13.6,12.9],['stone',12.9,13.4],['stone',12,13.4],['stone',11.1,13.5]],gente:[[14.8,12.9],[10.2,8.9],[12.9,11.8]],
 cam:[[45.5,8.5,-34],[59.5,1.4,-44.5]]};
// desenho do térreo
const terreo=(o,cotas=1)=>{const {Q,L,T:X,fill,dim,n2,door,F,abre,escada}=PL,[x0,x1]=o.body[0],c=o.cover[0];
 let h=fill('deck',...c)+fill('room',...o.body[0])+fill('tint',...o.sala)+o.walls.map(w=>Q('w',...w)).join('')+o.open.map(q=>abre(q.r,q.k!='p')).join('')+o.doors.map(door).join('')+F.foam(x0+.6,x1-.6,.25,.33)+(x0?F.foam(x1-.33,x1-.25,.4,5.1):F.foam(.25,.33,.4,5.1))+o.f.map(([k,...a])=>F[k](...a)).join('')+Q('l da',...c)+escada(o.stair,1);
 h+=o.rooms.map(q=>q[0]=='Corredor'?X(q[2],q[3],'Corredor','',-90)+X(q[2]+.38,q[3],'1,20 × 3,65','',-90):X(q[2],q[3],q[0]+'|'+q[1].replace(' m',''),'b')).join('');
 if(cotas){const e=x0?x1+.55:-.35;h+=dim(x0,-.35,x1,-.35,n2(W));for(const [a,z,t] of [[.25,5.25,'5,00'],[5.5,7.5,'2,00'],[7.65,9.15,'1,50'],[9.3,13.6,'4,30']])h+=dim(e,a,e,z,t);h+=dim(e+(x0?.75:-.7),0,e+(x0?.75:-.7),T,n2(T))}
 return h};
const laje=(o,cotas=1)=>{const {T:X,dim,n2}=PL,[a,b2,c,d]=o.deck[0],p=o.perg,s=o.stair;return PL.laje(o)+X(p[0]+1.1,p[1]+.5,'Pergolado','b')+X((a+b2)/2+(o.back?-.2:-.5),8.65,'Laje|'+n2(b2-a)+' × '+n2(d-c),'b')+X(o.back?b2-1.5:b2-1.6,10.6,'Churrasco','')+X(o.cad[1][0]+(o.back?.2:.3),o.cad[2][1]+.72,'pôr do sol','at')+X((s.x0+s.x1)/2+(o.back?-.85:.95),s.zs-2.4,'desce','at',-90)+(cotas?dim(o.body[0][0],-.35,o.body[0][1],-.35,n2(W))+(o.back?dim(22.55,0,22.55,T,n2(T)):dim(-.35,0,-.35,T,n2(T))):'')};
return{W,T,frente,fundo,terreo,laje}})();
