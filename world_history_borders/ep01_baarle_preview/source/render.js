const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
const b64=f=>fs.readFileSync(f).toString('base64');
const topo=require('topojson-client'),w=require('world-atlas/countries-10m.json');
const other=topo.feature(w,w.objects.countries).features.filter(f=>['Germany','France','United Kingdom','Luxembourg','Denmark'].includes(f.properties.name));
const page_js=()=>{
const W=1280,H=720,c=document.querySelector('canvas'),x=c.getContext('2d');
const cl=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)},lerp=(a,b,t)=>a+(b-a)*t;
const Y='#FFE033';
// 사진 좌표계(1536x864)를 화면 창(cx,cy,폭)으로 보여준다
function view(cx,cy,w){const s=W/w;x.setTransform(s,0,0,s,W/2-cx*s,H/2-cy*s)}
function cam(a,b,t){t=ez(t)*.6+cl(t)*.4;const w=lerp(a[2],b[2],t),h=w*9/16;view(Math.max(w/2,Math.min(1536-w/2,lerp(a[0],b[0],t))),Math.max(h/2,Math.min(864-h/2,lerp(a[1],b[1],t))),w)}
function photo(k,br=1){x.filter=br!=1?`brightness(${br})`:'none';x.drawImage(I[k],0,0,1536,864);x.filter='none'}
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function plate(px,py,nl,n,g=0){const w=118,h=134;x.save();x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=10;x.shadowOffsetY=5;x.fillStyle='#d2cdc1';rr(px,py,w,h,6);x.fill();x.restore();
 const fx=px+8,fy=py+8,fw=w-16,fh=57;const cs=nl?['#a81f2d','#eeeae2','#234a8e']:['#161616','#e8b91d','#c22030'];
 cs.forEach((q,i)=>{x.fillStyle=q;nl?x.fillRect(fx,fy+fh/3*i,fw,fh/3+.5):x.fillRect(fx+fw/3*i,fy,fw/3+.5,fh)});
 x.fillStyle='#1b2540';x.font='900 60px P';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(n,px+w/2,py+h-14);
 const gr=x.createLinearGradient(0,py,0,py+h);gr.addColorStop(0,'rgba(20,24,38,.08)');gr.addColorStop(1,'rgba(20,24,38,.32)');x.fillStyle=gr;rr(px,py,w,h,6);x.fill();
 if(g>0){x.save();x.globalAlpha=g;x.strokeStyle=Y;x.lineWidth=5;x.shadowColor=Y;x.shadowBlur=18;rr(px-9,py-9,w+18,h+18,11);x.stroke();x.restore()}}
function plates(a=0,b=0){plate(480,224,0,'2',a);plate(941,224,1,'19',b)}
function reset(){x.setTransform(1,0,0,1,0,0)}
function shade(){reset();const g=x.createLinearGradient(0,470,0,720);g.addColorStop(0,'rgba(5,8,16,0)');g.addColorStop(1,'rgba(5,8,16,.82)');x.fillStyle=g;x.fillRect(0,470,W,250)}
function txt(s,a,b,sz,col='#fff',al='center',wt=900,o=1){x.save();x.globalAlpha*=o;x.font=`${wt} ${sz}px P`;x.textAlign=al;x.textBaseline='alphabetic';x.lineJoin='round';x.strokeStyle='rgba(6,10,20,.9)';x.lineWidth=sz*.17;x.strokeText(s,a,b);x.fillStyle=col;x.fillText(s,a,b);x.restore()}
function tag(s){x.save();x.font='700 20px P';x.textAlign='left';const w=x.measureText(s).width;x.fillStyle='rgba(6,10,20,.62)';rr(24,24,w+24,34,6);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.textBaseline='middle';x.fillText(s,36,42);x.restore()}
function borderLine(pts,p,wd=5){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
 let left=L*p;x.save();x.strokeStyle=Y;x.lineWidth=wd;x.lineCap='round';x.shadowColor='#ffcf20';x.shadowBlur=16;x.globalAlpha=.92;x.beginPath();x.moveTo(...pts[0]);
 for(let i=0;i<seg.length&&left>0;i++){const t=Math.min(1,left/seg[i]);x.lineTo(lerp(pts[i][0],pts[i+1][0],t),lerp(pts[i][1],pts[i+1][1],t));left-=seg[i]}x.stroke();x.restore()}
// 지도
const K=Math.cos(51.44*Math.PI/180);
function rings(rs,s,cx,cy){const p=new Path2D();for(const r of rs){r.forEach((q,i)=>{const a=W/2+(q[0]-cx)*K*s,b=300-(q[1]-cy)*s;i?p.lineTo(a,b):p.moveTo(a,b)});p.closePath()}return p}
const NL='#3d5f94',BE='#b98a2c';
function map(t){reset();const z=ez((t-.2)/2.3),span=Math.exp(lerp(Math.log(4.4),Math.log(.067),z)),s=H/span,cx=lerp(5.0,4.893,ez(z*1.4)),cy=lerp(51.7,51.4335,ez(z*1.4));
 x.fillStyle='#0d1830';x.fillRect(0,0,W,H);
 const fill=(p,q)=>{x.fillStyle=q;x.strokeStyle=q;x.lineWidth=1.2;x.fill(p,'evenodd');x.stroke(p)};
 if(span>.5){for(const r of O)fill(rings([r],s,cx,cy),'#26324a');for(const r of G.far.be)fill(rings([r],s,cx,cy),BE);for(const r of G.far.nl)fill(rings([r],s,cx,cy),NL)}
 else{x.fillStyle=BE;x.fillRect(0,0,W,H);for(const r of G.near.be)fill(rings([r],s,cx,cy),BE);for(const r of G.near.nl)fill(rings([r],s,cx,cy),NL)}
 for(const r of G.bh)fill(rings([r],s,cx,cy),BE);
 x.fillStyle=BE;x.fill(rings([G.outer],s,cx,cy));x.fillStyle=NL;x.fill(rings([G.outer,...G.holes],s,cx,cy),'evenodd');for(const r of G.nlin)fill(rings([r],s,cx,cy),NL);
 if(z>.6){x.save();x.globalAlpha=ez((z-.6)/.4);x.strokeStyle='#fff';x.lineWidth=1.6;x.stroke(rings(G.nlin,s,cx,cy));
  G.holes.forEach((h,i)=>{const p=rings([h],s,cx,cy),on=ez((t-2.4-i*.055)/.25);x.strokeStyle=Y;x.lineWidth=1+2.2*on;x.stroke(p);if(on>0){x.globalAlpha=.42*on;x.fillStyle=Y;x.fill(p);x.globalAlpha=ez((z-.6)/.4)}});
  for(const r of G.nlin){x.fillStyle=NL;x.fill(rings([r],s,cx,cy))}x.restore()}
 if(z<.35){const o=1-z/.35,a=(lo,la)=>[W/2+(lo-cx)*K*s,300-(la-cy)*s];txt('네덜란드',...a(5.75,52.25),46,'#fff','center',900,o);txt('벨기에',...a(4.55,50.75),46,'#fff','center',900,o);const q=a(4.93,51.44);x.save();x.globalAlpha=o;x.strokeStyle=Y;x.lineWidth=5;x.beginPath();x.arc(q[0],q[1],13+3*Math.sin(t*6),0,7);x.stroke();x.restore();txt('바를러',q[0]+26,q[1]-14,34,Y,'left',900,o)}
 if(t>2.4){const n=Math.min(22,Math.max(1,Math.floor((t-2.4)/.055)+1));txt(`벨기에 땅 ${n}조각`,330,140,64,Y,'center',900,cl((t-2.4)/.2));
 }
 if(z>.97){txt('네덜란드',470,330,44,'#dbe8ff','center',900,cl((z-.97)/.03));txt('벨기에',1180,500,44,'#fff0c8','center',900,cl((z-.97)/.03))}
 x.globalAlpha=.55;shade();x.globalAlpha=1;tag('지도: geoBoundaries (CC BY 4.0)')}
// 집 평면
function plan(t){reset();x.fillStyle='#0f1a2e';x.fillRect(0,0,W,H);x.save();x.strokeStyle='rgba(255,255,255,.035)';x.lineWidth=1;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let i=0;i<H;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke()}x.restore();
 const L=300,T=130,Rr=980,B=500,m=700;const a=ez(t/.6);x.save();x.globalAlpha=a;
 x.fillStyle='rgba(185,138,44,.34)';x.fillRect(0,0,m,H);x.fillStyle='rgba(61,95,148,.42)';x.fillRect(m,0,W-m,H);
 x.fillStyle='rgba(240,234,220,.94)';x.fillRect(L,T,Rr-L,B-T);x.fillStyle='rgba(214,168,70,.38)';x.fillRect(L,T,m-L,B-T);x.fillStyle='rgba(74,112,170,.36)';x.fillRect(m,T,Rr-m,B-T);
 x.strokeStyle='#1a2235';x.lineWidth=14;x.strokeRect(L,T,Rr-L,B-T);x.lineWidth=9;x.beginPath();x.moveTo(760,T);x.lineTo(760,330);x.moveTo(760,430);x.lineTo(760,B);x.stroke();
 x.fillStyle='#8b7a63';rr(345,330,190,86,16);x.fill();x.fillStyle='#a49278';rr(357,318,166,52,12);x.fill();x.fillStyle='#6f5a42';rr(585,250,84,84,10);x.fill();x.restore();
 borderLine([[m,20],[m,560]],ez((t-.3)/.8),6);
 const d=ez((t-2)/.5);x.fillStyle='#f0eadc';x.fillRect(835,B-9,96,18);x.save();x.strokeStyle=d>0?Y:'#1a2235';x.lineWidth=8;x.shadowColor=Y;x.shadowBlur=20*d;x.beginPath();x.moveTo(835,B);x.lineTo(835,B-92);x.stroke();x.lineWidth=3;x.beginPath();x.arc(835,B,92,-Math.PI/2,0);x.stroke();x.restore();
 txt('벨기에',150,300,44,'#f3cf78');txt('네덜란드',1128,200,44,'#a9c6f5');txt('거실',430,215,44,'#fff');txt('현관문',885,B+52,38,d>0?Y:'#fff');
 const e=ez((t-3.7)/.4);if(e>0){x.save();x.globalAlpha=e;x.fillStyle='#234a8e';rr(1010,250,236,112,10);x.fill();x.strokeStyle=Y;x.lineWidth=4;x.stroke();x.restore();txt('네덜란드',1128,300,38,'#fff','center',900,e);txt('주소',1128,346,38,Y,'center',900,e)}
 shade();tag('이해를 돕는 그림')}
const S=[
[0,3.55,t=>{cam([768,330,1360],[768,300,1000],t/3.8);photo('door',1.38);plates()}],
[3.55,5.35,t=>{cam([600,300,520],[575,295,440],t/1.8);photo('door',1.38);plates(ez((t-.4)/.4),0)}],
[5.35,7.25,t=>{cam([940,300,520],[965,295,440],t/1.9);photo('door',1.38);plates(0,ez((t-.3)/.4))}],
[7.25,9.6,t=>{cam([768,300,560],[768,290,500],t/2.4);photo('door',1.3);plates()}],
[9.6,13.75,t=>{cam([768,560,900],[768,330,1180],t/3.2);photo('door',1.38);plates();borderLine([[757,864],[768,540],[768,0]],ez((t-.1)/2.4))}],
[13.75,18.2,t=>{cam([768,330,1180],[768,310,1080],t/4.5);photo('door',1.25);const a=ez((t-.2)/.4),b=ez((t-1.6)/.4);
 x.save();x.globalAlpha=.30*a;x.fillStyle='#d79a1e';x.fillRect(0,0,768,864);x.globalAlpha=.34*b;x.fillStyle='#2b5fb5';x.fillRect(768,0,768,864);x.restore();plates(a,b);borderLine([[757,864],[768,540],[768,0]],1);
 txt('벨기에',539,205,62,'#ffd873','center',900,a);txt('네덜란드',1000,205,62,'#bcd4ff','center',900,b)}],
[18.2,21.4,t=>{cam([768,470,1500],[768,430,1180],t/3.4);photo('street',1.12);reset();txt('바를러',W/2,150,96,'#fff','center',900,ez((t-.3)/.5));txt('Baarle',W/2,196,34,Y,'center',900,ez((t-.5)/.5))}],
[21.4,26.75,t=>map(t),1],
[26.75,30.6,t=>{cam([768,470,1500],[768,360,900],t/4);photo('hall',1.3)}],
[30.6,36.6,t=>plan(t),1],
[36.6,41.85,t=>{cam([762,720,560],[768,300,760],(t-.3)/4.4);photo('door',1.38);plates()}],
[41.85,45.1,t=>{cam([790,440,1480],[790,470,1240],t/3.4);photo('letters',1.1);
 const f=(cx,cy,rot,nl,a)=>{x.save();x.globalAlpha=.86*a;x.translate(cx,cy);x.rotate(rot);const cs=nl?['#a81f2d','#eeeae2','#234a8e']:['#161616','#e8b91d','#c22030'];cs.forEach((q,i)=>{x.fillStyle=q;nl?x.fillRect(-48,-32+64/3*i,96,21.6):x.fillRect(-48+32*i,-32,32.3,64)});x.fillStyle='#20273a';x.font='900 46px P';x.textAlign='center';x.fillText('세금 고지서',0,98);x.fillStyle='rgba(32,39,58,.35)';for(let i=0;i<3;i++)x.fillRect(-120,142+i*26,240-(i==2?90:0),7);x.restore()};
 f(572,398,-.035,0,ez((t-.2)/.4));f(1062,418,.075,1,ez((t-.7)/.4))}],
[45.1,48.35,t=>{cam([800,330,1250],[840,330,1200],t/3.3);photo('door',1.2);borderLine([[757,864],[768,540],[768,0]],1);const p=ez((t-.7)/1.5),dx=292*p;x.save();x.fillStyle=`rgba(255,224,51,${.16+.1*p})`;x.strokeStyle='#fff';x.lineWidth=7;x.setLineDash([22,13]);x.beginPath();x.rect(645+dx,14,248,486);x.fill();x.stroke();x.restore();if(p>.02&&p<1){x.save();x.fillStyle=Y;x.beginPath();x.moveTo(925+dx,250);x.lineTo(975+dx,290);x.lineTo(925+dx,330);x.fill();x.restore()}
 txt('벨기에',540,150,54,'#ffd873','center',900,.95);txt('네덜란드',1300,190,54,'#bcd4ff','center',900,.95)}],
[48.35,52.45,t=>{cam([800,420,1500],[850,360,1150],t/4.2);photo('police',1.02+.22*Math.pow(Math.max(0,Math.sin(t*7.2)),3))}],
[52.45,55.2,t=>{reset();const s=1+.02*t/2.7;x.setTransform(s,0,0,s,-(s-1)*640,-(s-1)*360);x.drawImage(I.thumb,0,0,W,H)},2],
[55.2,60.2,t=>{cam([768,330,1100],[768,280,300],t/4.2);photo('door',1.3);plates();borderLine([[757,864],[768,540],[768,0]],1,3)}]
];
const SUB=[[0,3.6,'이 집 현관문에는 번지판이 두 개 붙어 있습니다'],[4.45,7.5,'하나는 2번, 하나는 19번입니다'],[8.1,10.1,'집주인이 둘이라서가 아닙니다'],[10.3,14.0,'문 한가운데로 국경이 지나가기 때문입니다'],[14.6,18.5,'2번은 벨기에, 19번은 네덜란드 번지입니다'],[19.0,21.6,'이곳은 바를러라는 마을입니다'],[22.2,23.5,'네덜란드 땅 안에'],[23.5,26.8,'벨기에 땅이 스물두 조각 흩어져 있습니다'],[27.4,30.9,'이 마을에서는 현관문이 집의 나라를 정합니다'],[31.3,33.3,'거실이 벨기에에 있어도'],[33.3,36.9,'문이 네덜란드 땅에 있으면 네덜란드 주소를 받습니다'],[37.3,40.35,'그런데 문 한가운데로 국경이 지나가면'],[40.35,42.2,'이 원칙이 통하지 않습니다'],[42.6,45.6,'그럼 이런 집은 세금을 어느 나라에 낼까요'],[45.8,48.7,'문을 옆으로 옮기면 나라도 바뀔까요'],[49.05,50.95,'집 안에서 사건이 나면'],[50.95,52.6,'어느 나라 경찰이 올까요'],[55.35,58.0,'그 문 안쪽으로 들어가 보겠습니다']];
const D=15/30;
window.frame=T=>{const t=T; // 화면은 음성보다 0.35초 늦게 시작한 시간축을 쓴다
 const a=t-.35+0;let i=S.findIndex(s=>a<s[1]);if(i<0)i=S.length-1;const s=S[i];x.globalAlpha=1;reset();x.fillStyle='#05080f';x.fillRect(0,0,W,H);
 s[2](Math.max(0,a-s[0]));reset();if(!s[3]){shade();tag('AI로 만든 연출 이미지')}
 const fi=i&&a-s[0]<.2?1-(a-s[0])/.2:0;if(fi>0){x.fillStyle=`rgba(5,8,15,${fi*.75})`;x.fillRect(0,0,W,H)}
 if(s[3]!=2)for(const q of SUB)if(t>=q[0]&&t<q[1]){txt(q[2],W/2,656,46,'#fff','center',800)}
 if(t<.4){x.fillStyle=`rgba(5,8,15,${1-t/.4})`;x.fillRect(0,0,W,H)}
 if(t>58.4){x.fillStyle=`rgba(5,8,15,${cl((t-58.4)/1)})`;x.fillRect(0,0,W,H)}
};
window.grab=(q)=>c.toDataURL('image/jpeg',q);
};
(async()=>{const mode=process.argv[2];const b=await chromium.launch();
const FPS=30,N=Math.round(59.6*FPS);
async function mk(){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.setContent(`<style>@font-face{font-family:P;font-weight:900;src:url(data:font/woff2;base64,${b64('/tmp/th/package/dist/web/static/woff2/Pretendard-Black.woff2')})}@font-face{font-family:P;font-weight:800;src:url(data:font/woff2;base64,${b64('/tmp/th/package/dist/web/static/woff2/Pretendard-ExtraBold.woff2')})}@font-face{font-family:P;font-weight:700;src:url(data:font/woff2;base64,${b64('/tmp/th/package/dist/web/static/woff2/Pretendard-Bold.woff2')})}</style><canvas width=1280 height=720></canvas>`);
const g=JSON.parse(fs.readFileSync('geo.json'));const O=[];for(const f of other){const P=f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;P.forEach(q=>O.push(q[0]))}
const im={};for(const k of['door','street','hall','letters','police','thumb'])im[k]=b64(k+'.png');
await p.evaluate(async([g,O,im])=>{window.G=g;window.O=O;window.I={};for(const k in im){const e=new Image();e.src='data:image/png;base64,'+im[k];await e.decode();I[k]=e}for(const w of[700,800,900])await document.fonts.load(w+' 40px P','가')},[g,O,im]);
await p.evaluate('('+page_js.toString()+')()');return p}
if(mode=='still'){const p=await mk();const ts=process.argv.slice(3).map(Number);for(const t of ts){const d=await p.evaluate(t=>{frame(t);return grab(.92)},t);fs.writeFileSync(`s_${t}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}
else{const J=4;fs.mkdirSync('fr',{recursive:true});await Promise.all([...Array(J)].map(async(_,j)=>{const p=await mk();for(let i=j;i<N;i+=J){const d=await p.evaluate(t=>{frame(t);return grab(.93)},i/FPS);fs.writeFileSync(`fr/${String(i).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}}));console.log(N)}
await b.close()})()
