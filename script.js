const R=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
let c,W=320,H=170,C;
const col=(a,b)=>getComputedStyle(document.body).getPropertyValue(a)||b;
const box=(x,y,w,h,f)=>{c.fillStyle=f||C.s;f?c.fillRect(x,y,w,h):(c.strokeStyle=C.i,c.strokeRect(x,y,w,h))};
const dot=(x,y,r,f)=>{c.fillStyle=f||C.a;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const line=(x,y,a,b,f)=>{c.strokeStyle=f||C.i;c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke();c.lineWidth=1};
const tx=(s,x,y)=>{c.fillStyle=C.i;c.font='13px Tahoma';c.textAlign='center';c.fillText(s,x,y)};
const m=(a,n)=>((a%n)+n)%n, lerp=(a,b,v)=>a+(b-a)*v, f=(x,d=2)=>x.toFixed(d);
const gas=(n,x,y,w,h,sp,t)=>{for(let i=0;i<n;i++){const p=(u,l)=>l-Math.abs(m(u,2*l)-l);dot(x+p(R(i)*2*w+t*sp*(R(i+7)-.5),w),y+p(R(i+3)*2*h+t*sp*(R(i+9)-.5),h),3)}};
const flow=(n,t,sp,y0,h,prof,wob=0)=>{for(let i=0;i<n;i++){const k=R(i+2),u=prof(k);dot(m(R(i)*W+t*sp*u,W),y0+k*h+wob*Math.sin(t*9+i)*(R(i+5)*18-9),3)}};
const wall=y=>box(0,y,W,8,C.i);
const eff=(n,a)=>(t,v)=>{const e=lerp(.3,1,v);box(20,60,90,50,C.a);tx(a,65,50);box(130,55,60,60);tx(n,160,90);box(210,60,90*e,50,C.g);box(150,115,20,40*(1-e),C.r);for(let i=0;i<6;i++)dot(m(t*60+i*20,110)+20,85,3,C.i);return `η = ${f(e*100,0)}% — من كل 100 kW داخلة يطلع ${f(e*100,0)} kW مفيدة و ${f(100-e*100,0)} kW تضيع حرارة`};
const S={
'Fluid Dynamics':['السرعة',(t,v)=>{box(20,30,280,120);flow(60,t,v*150,35,110,k=>1);return v<.03?'السرعة صفر: Fluid statics':'المائع بيتحرك: Fluid dynamics'}],
'What is a Fluid?':['قوة القص',(t,v)=>{const s=v*45;for(const[x,d,n]of[[30,s,'Solid'],[180,m(t*v*40,70),'Fluid']]){wall(145);for(let j=0;j<8;j++)box(x+d*(8-j)/8,45+j*12.5,90,11,C.a);tx(n,x+55,165);line(x+d,35,x+d+90,35,C.r)}return 'الصلب يميل لزاوية ثابتة ويقف، والمائع يفضل يتحرك طول ما فيه قوة'}],
'No-Slip Condition':['سرعة السريان',(t,v)=>{wall(150);flow(70,t,v*160,20,128,k=>Math.pow(1-k,.3));for(let y=20;y<=150;y+=18)line(40,y,40+80*v*Math.pow((150-y)/130,.3),y,C.r);return 'عند السطح السرعة = صفر، وبتزيد كل ما نبعد'}],
'Viscous vs Inviscid':['سرعة التيار',(t,v)=>{box(0,70,W,30,C.s);box(70,83,200,5,C.i);flow(90,t,40+v*120,10,150,k=>Math.min(1,.1+Math.abs(k*150-75)/20));return 'الشريط المظلل جنب اللوح: viscous، وبعيد عنه: inviscid'}],
'Internal vs External':['داخلي ← خارجي',(t,v)=>{if(v<.5){wall(30);wall(130);flow(60,t,100,42,86,k=>4*k*(1-k)+.1);return 'Internal: المائع محاط بالكامل'}flow(70,t,90,10,150,k=>1);dot(160,85,30,C.i);return 'External: المائع بيعدي حوالين جسم'}],
'Compressible vs Incompressible':['Mach number',(t,v)=>{const M=v*2,x=190;for(let i=1;i<7;i++){const a=m(t*.8+i,6);c.strokeStyle=C.a;c.beginPath();c.arc(x+a*M*25,85,a*25,0,7);c.stroke()}dot(x,85,6,C.r);return `Ma = ${f(M)} : ${M<.3?'subsonic (incompressible)':M<.97?'subsonic (compressible)':M<=1.03?'sonic':'supersonic'}`}],
'Laminar vs Turbulent':['السرعة',(t,v)=>{wall(15);wall(150);flow(110,t,40+v*150,30,115,k=>1,v<.4?0:v-.3);return v<.4?'Laminar: طبقات منتظمة':v<.65?'Transitional':'Turbulent: حركة عشوائية'}],
'Natural vs Forced':['natural ← forced',(t,v)=>{box(60,20,200,130);for(let i=0;i<40;i++){const a=R(i)*7+t*(v<.5?1:3),r=25+R(i+1)*35;dot(v<.5?160+(i%2?1:-1)*(45+r*.6*Math.cos(a)):m(a*40,196)+62,v<.5?85+r*Math.sin(a)*(i%2?-1:1):30+R(i+3)*110,3,v<.5&&Math.sin(a)>0?C.r:C.a)}box(120,152,80,8,v<.5?C.r:C.i);return v<.5?'Natural: السخن الخفيف يطلع والبارد ينزل':'Forced: مروحة أو مضخة بتزق المائع'}],
'Steady vs Unsteady':['steady ← unsteady',(t,v)=>{const s=v<.5?90:90+70*Math.sin(t*2);wall(30);wall(140);flow(50,v<.5?t:t-35/90*Math.cos(t*2),90,45,90,k=>1);line(160,85,160+s*.7,85,C.r);return v<.5?'Steady: السرعة عند النقطة ثابتة':'Unsteady: السرعة عند النقطة بتتغير مع الزمن'}],
'1D, 2D, 3D Flows':['المسافة من مدخل الماسورة',(t,v)=>{wall(20);wall(150);for(let j=1;j<10;j++){const k=j/10,p=lerp(1,1.5*4*k*(1-k),v);line(100,28+k*122,100+80*p,28+k*122,C.a);dot(m(t*60*p+j*30,W),28+k*122,3)}return v<.9?'Developing: السرعة تتغير مع r و z يعني 2D':'Fully developed: تتغير مع r بس يعني 1D'}],
'System و Control Volume':['closed ← open',(t,v)=>{box(80,30,160,110);if(v<.5){gas(30,88,38,144,94,80,t);return 'Closed: الكتلة محبوسة، والطاقة تعدي'}flow(40,t,80,40,90,k=>1);return 'Control volume: الكتلة والطاقة تدخل وتخرج'}],
'Intensive و Extensive':['قسّم النظام',(t,v)=>{const g=v*60;box(70-g/2,35,90,100);box(160+g/2,35,90,100);gas(18,75-g/2,40,80,90,40,t);gas(18,165+g/2,40,80,90,40,t);return v<.1?'النظام كامل: m, V, T':'كل نصف: m و V اتقسموا على 2، لكن T و P و ρ زي ما هما'}],
'Continuum':['Zoom out ← Zoom in',(t,v)=>{box(60,15,200,140);if(v<.3){box(61,16,198,138,C.a);return 'من بعيد: مادة متصلة من غير فراغات'}gas(Math.round(lerp(700,12,(v-.3)/.7)),65,20,190,130,30,t);return 'كل ما نقرب تظهر الجزيئات والفراغات بينها'}],
'Density, SG, Specific Weight':['عدد الجزيئات',(t,v)=>{const r=lerp(100,2000,v);box(90,15,140,140);gas(Math.round(r/15),95,20,130,130,25,t);return `ρ = ${f(r,0)} kg/m³ , SG = ${f(r/1000)} , γ = ${f(r*9.81,0)} N/m³`}],
'Ideal Gas':['درجة الحرارة',(t,v)=>{const T=lerp(200,600,v);box(90,15,140,140);gas(35,95,20,130,130,T/3,t);return `T = ${f(T,0)} K , ρ = 1.2 → P = ρRT = ${f(1.2*.287*T,0)} kPa`}],
'Cavitation':['ضغط المية',(t,v)=>{const P=lerp(.5,8,v);box(0,40,W,90);flow(30,t,90,45,80,k=>1);if(P<2.34)for(let i=0;i<25;i++){const x=m(R(i)*200+t*70,220)+60;dot(x,50+R(i+4)*70,x<220?3+(2.34-P)*4:2,C.g)}return `P = ${f(P)} kPa (Pv = 2.34 عند 20°C) : ${P<2.34?'فيه cavitation':'أمان'}`}],
'Enthalpy':['ساكن ← بيسري',(t,v)=>{box(30,55,260,60);if(v<.5){gas(30,35,60,250,50,30,t);return 'مائع ساكن: الطاقة المجهرية = u'}flow(35,t,100,62,46,k=>1);line(20,85,60,85,C.r);return 'مائع بيسري: u + P/ρ = h'}],
'Coefficient of Compressibility':['الضغط',(t,v)=>{for(const[x,h,n]of[[50,110/(1+2*v),'Gas'],[190,110-3*v,'Liquid']]){box(x,30,80,120);box(x,142-h,80,8,C.r);gas(22,x+4,154-h,72,h-10,50,t);tx(n,x+40,167)}return 'نفس الضغط: الغاز ينضغط كتير (κ صغير) والسائل تقريباً لأ (κ كبير)'}],
'Coefficient of Volume Expansion':['التسخين',(t,v)=>{const h=70+v*55;box(100,20,120,135);box(100,147-h,120,8,C.i);gas(25,104,160-h,112,h-10,30+v*90,t);box(110,158,100,8,v>.05?C.r:C.s);return 'P ثابت: لما T تزيد، الحجم يزيد والكثافة تقل'}],
'Viscosity':['اللزوجة μ',(t,v)=>{const mu=lerp(.001,.3,v);wall(25);wall(150);flow(70,t,90,36,110,k=>1-k);line(30,15,90,15,C.r);return `μ = ${f(mu,3)} , V = 1 m/s , h = 1 cm , A = 1 m² → F = ${f(100*mu,1)} N`}],
'مثال 2-3: Viscometer':['rpm',(t,v)=>{const n=v*600;dot(160,85,75,C.s);dot(160,85,50,C.i);for(let i=0;i<60;i++){const r=53+R(i)*19,a=R(i+1)*7+t*n/60*(75-r)/25;dot(160+r*Math.cos(a),85+r*Math.sin(a),3)}return `n = ${f(n,0)} rpm → T = ${f(1.8*n/300)} N·m`}],
'Surface Tension':['طول السلك b',(t,v)=>{const b=lerp(.02,.2,v),h=b*600,x=200+Math.sin(t*2)*4;box(60,85-h/2,x-60,h,C.s);line(60,85-h/2,280,85-h/2);line(60,85+h/2,280,85+h/2);line(x,80-h/2,x,90+h/2,C.r);line(x,85,x+50,85,C.r);return `b = ${f(b)} m → F = 2bσ = ${f(2*b*.073*1000,1)} mN (ماء)`}],
'Mechanical Efficiency':['الكفاءة',eff('device','in')],
'Pump و Turbine Efficiency':['الكفاءة',eff('pump','shaft')],
'Motor, Generator, Overall':['الكفاءة',eff('motor','electric')]};
const E=(e,x,y,z=30)=>{const r=z/2;c.beginPath();
if(e==='🔥'){c.fillStyle='#f26a1b';c.moveTo(x,y-r);c.quadraticCurveTo(x+r,y,x,y+r*.7);c.quadraticCurveTo(x-r,y,x,y-r)}
else if(e==='⚡'){c.fillStyle='#f5b301';c.moveTo(x+r*.2,y-r);c.lineTo(x-r*.6,y+r*.15);c.lineTo(x,y+r*.15);c.lineTo(x-r*.2,y+r);c.lineTo(x+r*.6,y-r*.2);c.lineTo(x,y-r*.2)}
else{c.fillStyle='#e8892b';c.ellipse(x,y,r*.8,r*.45,0,0,7);c.moveTo(x-r*.7,y);c.lineTo(x-r*1.3,y-r*.45);c.lineTo(x-r*1.3,y+r*.45)}
c.fill()};
const blue='#2b9fd9';
const wave=(y,t,a)=>{c.fillStyle='#2b9fd988';c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=8)c.lineTo(x,y+a*Math.sin(x/22-t*4));c.lineTo(W,H);c.fill()};
['What is a Fluid?','Compressible vs Incompressible','1D, 2D, 3D Flows'].forEach(k=>delete S[k]);
Object.assign(S,{
'Fluid Dynamics':['سرعة المية',(t,v)=>{wave(95,t*v,v*14);const x=v<.03?160:m(t*v*120,W+40)-20;E('⛵',x,80+v*10*Math.sin(t*4),40);E('🐟',v<.03?100:m(t*v*160+90,W+40)-20,135,24);return v<.03?'بحيرة ساكنة: Fluid statics (السرعة صفر)':'نهر بيجري: Fluid dynamics'}],
'No-Slip Condition':['سرعة المية',(t,v)=>{box(0,148,W,22,'#8b6b4a');[['🚀',30,1],['🏃',70,.75],['🚶',108,.45],['🧍',136,0]].forEach(([e,y,u])=>{E(e,u?m(t*v*170*u,W+30)-15:160,y,26);if(u)line(8,y+14,8+90*u*v,y+14,blue)});tx('لازق في القاع: V = 0',240,164);return 'كل طبقة مية زي عدّاء: اللي فوق أسرع، واللي ملامسة القاع واقفة'}],
'Viscous vs Inviscid':['سرعة الهوا',(t,v)=>{c.fillStyle='#e4572e55';c.beginPath();c.moveTo(60,100);c.quadraticCurveTo(160,100-30/(.6+v),280,100-40/(.6+v));c.lineTo(280,100);c.fill();box(60,100,220,7,C.i);for(let i=0;i<5;i++){const y=20+i*18,x=m(t*(30+v*150)*(i==4?.3:1)+i*47,W);line(x,y,x+22,y,blue);dot(x+22,y,3,blue)}tx('Inviscid: ولا كأن فيه لوح',160,14);tx('Viscous (Boundary layer)',170,130);return 'الاحتكاك محسوس بس في المنطقة الحمرا الرفيعة جنب اللوح'}],
'Internal vs External':['ماسورة ← عربية',(t,v)=>{if(v<.5){box(0,45,W,80,'#2b9fd966');box(0,35,W,12,C.i);box(0,123,W,12,C.i);for(let i=0;i<6;i++)E('💧',m(t*70+i*55,W),65+i%3*22,18);return 'Internal: المية محبوسة جوه ماسورة'}for(let i=0;i<5;i++){c.strokeStyle=blue;c.beginPath();for(let x=0;x<=W;x+=6){const y=25+i*16-(i<4?i*9:0)*Math.exp(-(((x-160)/55)**2))+m(x-t*90,30)/15;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}E('🚗',160,108,64);box(0,140,W,6,C.i);return 'External: الهوا بيعدي من برّه حوالين العربية'}],
'Laminar vs Turbulent':['افتح الحنفية',(t,v)=>{E('🚰',160,28,48);const T=v>.55,w=5+v*22;for(let y=50;y<150;y+=3){const j=T?Math.sin(y/7-t*18)*v*9+(R(y+Math.floor(t*12))-.5)*12:0;box(150-w/2+j,y,w,3,blue)}E('🪣',150,154,30);if(T)for(let i=0;i<14;i++)dot(150+(R(i)-.5)*90,140-m(t*60+i*13,30),2,blue);return T?'Turbulent: الحنفية على الآخر، المية بتبقبق وتطرطش':'Laminar: خيط مية رايق وشفاف'}],
'Natural vs Forced':['سيبه ← شغّل المروحة',(t,v)=>{E('☕',170,125,64);const F=v>.5;for(let i=0;i<12;i++){const k=m(t*.5+i/12,1);dot(F?175+k*130:165+Math.sin(k*9+i)*10,F?92-k*20+R(i)*14:95-k*85,3+k*4,'#9aa')}if(F){E('🌀',55,90,50);for(let i=0;i<3;i++){const x=90+m(t*120+i*25,60);line(x,75+i*15,x+15,75+i*15,blue)}}return F?'Forced: المروحة بتزق الهوا بالعافية':'Natural: البخار السخن خفيف فبيطلع لوحده'}],
'Steady vs Unsteady':['ثابت ← متغير',(t,v)=>{const U=v>.5,q=s=>U?.55+.4*Math.sin(s*3):.6;E('🚿',45,40,44);for(let i=0;i<14;i++){const k=m(t*1.5+i/14,1);if(R(i)<q(t))dot(35+R(i+2)*30,62+k*90,3,blue)}line(100,150,310,150);line(100,20,100,150);c.strokeStyle=C.r;c.lineWidth=3;c.beginPath();for(let x=0;x<=200;x+=4){const y=150-q(t-(200-x)/60)*120;x?c.lineTo(100+x,y):c.moveTo(100,y)}c.stroke();c.lineWidth=1;tx('السرعة',130,16);tx('الزمن',290,166);return U?'Unsteady: الخط طالع نازل مع الزمن':'Steady: الخط مستقيم، مفيش تغير'}],
'System و Control Volume':['حلّة ضغط ← سخان',(t,v)=>{const O=v>.5;box(95,40,130,95,'#2b9fd933');box(95,40,130,95);for(let i=0;i<3;i++)E('🔥',125+i*35,154,24+3*Math.sin(t*9+i));for(let i=0;i<8;i++)E('💧',O?m(t*60+i*40,W):110+R(i)*100,O?(m(t*60+i*40,W)>75&&m(t*60+i*40,W)<245?60+R(i)*60:88):55+R(i+3)*65+4*Math.sin(t*3+i),16);if(!O)box(85,28,150,12,C.i);else{tx('داخل',45,70);tx('خارج',275,70)}return O?'سخان مية (Control volume): مية داخلة وخارجة + حرارة':'حلّة مقفولة (Closed system): الحرارة تدخل والمية ما تخرجش'}]});
const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const rr=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill()};
const pipe=(y,h)=>rr(-5,y,W+10,h,4,grad(y,y+h,'#dfe6ea','#5d6f7a'));
const water=(y,h)=>box(0,y,W,h,grad(y,y+h,'#8fd8f5','#1478b0'));
const car=(x,y)=>{c.fillStyle=grad(y-40,y,'#ff7a59','#c23616');c.beginPath();c.moveTo(x-70,y);c.quadraticCurveTo(x-72,y-20,x-42,y-22);c.quadraticCurveTo(x-20,y-48,x+18,y-42);c.lineTo(x+40,y-22);c.quadraticCurveTo(x+72,y-20,x+70,y);c.fill();rr(x-18,y-38,42,15,6,'#cdeeff');for(const d of[-42,42]){dot(x+d,y,13,'#222');dot(x+d,y,5,'#ccc')}};
const stream=(t,s,bend)=>{c.setLineDash([14,8]);c.lineDashOffset=-t*(40+s*140);for(let i=0;i<6;i++){c.strokeStyle='#1478b0';c.lineWidth=2;c.beginPath();for(let x=0;x<=W;x+=6){const y=18+i*22-bend(i)*Math.exp(-(((x-160)/58)**2));x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.setLineDash([]);c.lineWidth=1};
const gear=(x,y,a)=>{for(let i=0;i<6;i++){const q=a+i*1.047;line(x,y,x+28*Math.cos(q),y+28*Math.sin(q),'#33505f')}dot(x,y,8,'#33505f')};
const P={
'Fluid Dynamics':['السرعة',['Fluid Statics','Fluid Dynamics'],(t,s,b)=>{const y=b?80:85;water(y,90);if(b){wave(y,t*(.5+s),4+s*9)}const x=b?m(t*(30+s*100),W+80)-40:160,h=y+(b?Math.sin(t*4)*4:0);c.fillStyle='#8b5a2b';c.beginPath();c.moveTo(x-38,h-12);c.lineTo(x+38,h-12);c.lineTo(x+22,h+6);c.lineTo(x-22,h+6);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(x,h-65);c.lineTo(x+30,h-18);c.lineTo(x,h-18);c.fill();line(x,h-70,x,h-12);E('🐟',b?m(t*(40+s*130),W):90,135,26);return b?'المية بتتحرك وواخدة المركب معاها':'المية ساكنة: السرعة صفر'}],
'Viscous vs Inviscid':['سرعة الهوا',['Viscous: جنب السطح','Inviscid: بعيد عنه'],(t,s,b)=>{pipe(140,20);for(let i=0;i<5;i++){const y=b?20+i*24:132-i*16,u=b?1:.15+i*.21,len=20+u*(40+s*50),x=m(t*u*(40+s*120),W);line(x,y,x+len,y,'#1478b0');dot(x+len,y,4,'#1478b0')}return b?'كل الطبقات بنفس السرعة، الاحتكاك مهمل':'كل ما تقرب من السطح الطبقة تبطأ بسبب اللزوجة'}],
'Internal vs External':['السرعة',['Internal: جوه ماسورة','External: حوالين عربية'],(t,s,b)=>{if(!b){pipe(20,20);water(40,90);pipe(130,20);for(let i=0;i<30;i++){const k=R(i+2);dot(m(R(i)*W+t*(40+s*140)*(.15+3*k*(1-k)),W),45+k*80,3,'#fff')}return 'المية محاطة بالكامل بجدار الماسورة'}stream(t,s,i=>i<5?44-i*6:0);box(0,148,W,22,'#555');car(160,135);return 'الهوا مفتوح وبيلف من برّه حوالين الجسم'}],
'Laminar vs Turbulent':['سرعة المية',['Laminar: فتحة صغيرة','Turbulent: على الآخر'],(t,s,b)=>{rr(60,8,110,18,8,'#9fb0ba');rr(145,8,26,44,8,'#9fb0ba');rr(92,0,30,10,4,'#c23616');for(let y=52;y<150;y+=2){const j=b?Math.sin(y/7-t*16)*(3+s*7)+(R(y+Math.floor(t*14))-.5)*10:0,w=b?20+s*14:7+s*5;rr(158-w/2+j,y,w,4,2,b?'#6cc5ea':'#2b9fd9')}rr(100,148,116,20,8,'#1478b0');if(b)for(let i=0;i<24;i++){const k=m(t*1.6+i/24,1);dot(158+(R(i)-.5)*130*k,148-Math.sin(k*3.14)*40*R(i+4),2.5,'#2b9fd9')}return b?'المية متكسرة وعشوائية':'خيط ناعم شفاف وطبقاته منتظمة'}],
'Natural vs Forced':['قوة الحركة',['Natural: من غير أي حاجة','Forced: بمروحة'],(t,s,b)=>{box(0,150,W,20,'#a9744f');rr(135,95,70,56,12,'#d94f30');c.strokeStyle='#d94f30';c.lineWidth=8;c.beginPath();c.arc(207,120,15,-1.5,1.5);c.stroke();c.lineWidth=1;rr(140,97,60,8,4,'#5a3418');for(let i=0;i<18;i++){const k=m(t*(.3+s*.6)+i/18,1);dot(b?170+k*140:170+Math.sin(k*9+i%3*2)*12*k+(i%3-1)*14,b?88-k*30+(i%3)*10:92-k*88,3+k*7,`rgba(130,140,150,${.7-k*.65})`)}if(b){rr(46,100,10,50,3,'#33505f');for(let i=0;i<4;i++){const a=t*(6+s*14)+i*1.57;c.fillStyle='#2b9fd9';c.beginPath();c.ellipse(51+18*Math.cos(a),80+18*Math.sin(a),18,8,a,0,7);c.fill()}dot(51,80,7,'#33505f')}return b?'مروحة خارجية بتزق البخار':'البخار السخن أخف فبيطلع لوحده (buoyancy)'}],
'Steady vs Unsteady':['متوسط السرعة',['Steady','Unsteady'],(t,s,b)=>{const q=u=>(.3+s*.35)+(b?.25*Math.sin(u*3):0),v=q(t);dot(65,90,48,'#fff');c.strokeStyle='#33505f';c.lineWidth=4;c.beginPath();c.arc(65,90,48,0,7);c.stroke();const a=2.4+v*4.6;line(65,90,65+38*Math.cos(a),90+38*Math.sin(a),'#c23616');dot(65,90,6,'#33505f');tx('عداد السرعة',65,160);line(135,145,310,145);line(135,20,135,145);c.strokeStyle='#c23616';c.lineWidth=3;c.beginPath();for(let x=0;x<=170;x+=3){const y=145-q(t-(170-x)/50)*120;x?c.lineTo(135+x,y):c.moveTo(135,y)}c.stroke();c.lineWidth=1;tx('الزمن',285,162);return b?'العداد بيروح وييجي والخط متموج':'العداد ثابت والخط مستقيم'}],
'System و Control Volume':['شدة النار',['Closed system','Control volume'],(t,s,b)=>{rr(90,45,140,90,18,grad(45,135,'#dfe6ea','#7b8d98'));rr(102,70,116,55,10,'#6cc5ea');for(let i=0;i<14;i++)dot(110+R(i)*100,m(R(i+3)*50-t*(10+s*50),50)+73,2.5,'#fff');for(let i=0;i<4;i++)E('🔥',112+i*32,153,14+s*18+2*Math.sin(t*11+i));if(!b){rr(82,32,156,16,8,'#33505f');rr(145,20,30,14,5,'#222');return 'مقفول: كتلة ثابتة، والحرارة بس بتعدي'}rr(0,100,92,16,3,'#9fb0ba');rr(228,60,92,16,3,'#9fb0ba');for(let i=0;i<4;i++){dot(m(t*60+i*23,92),108,5,'#1478b0');dot(228+m(t*60+i*23,92),68,5,'#c23616')}tx('بارد داخل',45,95);tx('سخن خارج',275,52);return 'مفتوح: مية داخلة وخارجة + حرارة'}],
'Intensive و Extensive':['درجة الحرارة',['قبل التقسيم','بعد التقسيم'],(t,s,b)=>{const T=20+s*80;for(const x of b?[45,185]:[90]){const w=b?90:140;rr(x,35,w,100,8,'#bfe6f7');gas(b?14:28,x+5,40,w-10,90,20+T,t);tx(`${b?5:10} kg , ${f(T,0)}°C`,x+w/2,155)}return b?'الكتلة والحجم اتقسموا (Extensive)':'الحرارة والكثافة هتفضل زي ما هي (Intensive)'}],
'Pump و Turbine Efficiency':['الكفاءة',['Pump: يدي المية طاقة','Turbine: ياخد طاقة المية'],(t,s,b)=>{pipe(62,8);water(70,40);pipe(110,8);dot(160,90,42,'#cfd9df');gear(160,90,t*(2+s*7));for(let i=0;i<8;i++){const x=m(t*70+i*40,W),fast=b?x<160:x>160;if(Math.abs(x-160)>45){line(x,90,x+(fast?24:8),90,'#fff')}}E('⚡',b?270:50,30,20+s*18);tx(b?'كهربا طالعة':'كهربا داخلة',b?265:60,155);return `η = ${f(30+s*70,0)}% : `+(b?'المية بتلف التوربينة وتبطأ':'الموتور بيلف المضخة فالمية تطلع أقوى')}]};
S['No-Slip Condition']=['سرعة المية',(t,v)=>{box(0,140,W,30,'#7b8d98');
[[35,1],[70,.85],[105,.55],[137,0]].forEach(([y,u])=>{const x=u?m(t*u*(30+v*120),230):40,L=u*(30+v*40);if(u){line(x,y,x+L,y,'#1478b0');line(x+L,y,x+L-8,y-5,'#1478b0');line(x+L,y,x+L-8,y+5,'#1478b0')}dot(x,y,u?5:7,u?'#1478b0':'#c23616')});
c.fillStyle='#fff';c.font='bold 14px Tahoma';c.textAlign='center';c.fillText('سطح ثابت',160,160);tx('واقفة: V = 0',95,133);return 'النقطة الحمرا لازقة في السطح ومبتتحركش، وكل ما نبعد عنه السرعة تزيد'}];
['Mechanical Efficiency','Pump و Turbine Efficiency','Motor, Generator, Overall'].forEach(k=>{delete S[k];delete P[k]});
document.querySelectorAll('article').forEach(a=>{const k=a.querySelector('h3').textContent,p=P[k],s=S[k];if(!p&&!s)return;
const b=document.createElement('button'),d=document.createElement('div');b.textContent='شوف الرسمة';b.className='play';d.hidden=true;
d.innerHTML=`<div class="pair">${(p?p[1]:['']).map(n=>`<figure>${n?`<figcaption>${n}</figcaption>`:''}<canvas dir="ltr"></canvas><p class="cap"></p></figure>`).join('')}</div><label>${(p||s)[0]}<input type="range" min="0" max="1" step="0.01" value="0.4"></label>`;a.append(b,d);
const cv=d.querySelectorAll('canvas'),out=d.querySelectorAll('.cap'),r=d.querySelector('input'),z=Math.min(devicePixelRatio||1,3);cv.forEach(x=>{x.width=W*z;x.height=H*z});
const draw=ms=>{if(d.hidden)return;if(a.offsetParent)cv.forEach((x,i)=>{c=x.getContext('2d');c.setTransform(z,0,0,z,0,0);C={i:'#17303d',a:'#08657d',s:'#bfe6f7',r:'#e4572e',g:'#2fa66a'};box(0,0,W,H,grad(0,H,'#fbfeff','#e3f1f8'));const q=p?p[2](ms/1000,+r.value,i):s[1](ms/1000,+r.value);if(out[i].textContent!==q)out[i].textContent=q});requestAnimationFrame(draw)};
b.onclick=()=>{d.hidden=!d.hidden;b.textContent=d.hidden?'شوف الرسمة':'اقفل الرسمة';requestAnimationFrame(draw)}});
;
document.querySelectorAll('section').forEach(s=>{const a=s.querySelectorAll('article'),bar=document.createElement('div');bar.className='bar';
const up=()=>{const n=s.querySelectorAll('.done input:checked').length;const t=s.querySelectorAll("article").length,q=Math.round(n/t*100),m=q===0?'ابدأ ذاكر عشان تملا التانك':q<40?'بدأ السريان، كمّل':q<75?'الضغط بيعلى، عاش':q<100?'قرّب يفيض':'الخزان مليان، إنت جاهز';
if(!bar.firstChild)bar.innerHTML='<div class="tank"><div class="water"></div><b></b></div><span></span>';
bar.querySelector('.water').style.height=q+'%';bar.querySelector('b').textContent=q+'%';bar.querySelector('span').textContent=q===0?m:'خزان الفهم: '+m};
a.forEach(x=>{const l=document.createElement('label');l.className='done';l.innerHTML='<input type="checkbox">فهمتها';l.firstChild.onchange=up;x.append(l)});s.querySelector('h2').after(bar);up()});
;
if('IntersectionObserver'in window){document.body.classList.add('js');const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('article').forEach(a=>{a.querySelectorAll('li').forEach((l,i)=>l.style.setProperty('--i',i));o.observe(a)})}
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'},{passive:true});
;
document.querySelectorAll('section').forEach(s=>{const all=()=>s.querySelectorAll('article');
all().forEach(a=>{const d=a.querySelector('details');if(d&&a.querySelector('h3').textContent==='Ideal Gas'){const n=document.createElement('article');n.className='in';n.innerHTML='<h3><span>مثال 2-1</span></h3>';const l=a.querySelector('.done'),m=l&&l.cloneNode(true);n.append(d);if(m){m.firstChild.checked=false;m.firstChild.onchange=l.firstChild.onchange;n.append(m)}a.after(n)}});
const isQ=a=>/^(مسألة|مثال)/.test(a.querySelector('h3').textContent),box=document.createElement('div');box.className='modes';
box.innerHTML='<button aria-pressed="false">النظري</button><button aria-pressed="false">المسائل</button>';if(s.querySelector('[data-proof]'))box.insertAdjacentHTML('beforeend','<button aria-pressed="false">الإثبات<small class="vip">مهم جداً جداً</small></button>');s.querySelector('h2').after(box);
const top=document.createElement('div');top.className='subtop';top.innerHTML='<button type="button">رجوع</button><strong></strong>';s.prepend(top);top.firstChild.onclick=()=>show(-1);
const show=m=>{s.classList.toggle('inmode',m>=0);if(m>=0){const h=s.querySelector('h2').textContent.split(':')[0];top.lastChild.textContent=['النظري','المسائل','الإثبات'][m]+' | '+h;s.classList.remove('slide');void s.offsetWidth;s.classList.add('slide')}scrollTo(0,0);all().forEach(a=>a.hidden=(a.dataset.proof?2:isQ(a)?1:0)!==m);[...box.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===m))};
[...box.children].forEach((b,i)=>b.onclick=()=>show(i));show(-1);
const first=all()[0];const done=first.querySelector('.done input');if(done)done.onchange();
document.getElementById('r0').addEventListener('change',()=>show(-1))});
;
document.querySelectorAll('.test').forEach(b=>{const a=b.closest('article');b.onclick=()=>{const on=a.classList.toggle('testing');a.querySelectorAll('.f').forEach(f=>f.classList.remove('show'));b.textContent=on?'اظهر كل الخطوات':'اختبر حفظك'};a.querySelectorAll('.f').forEach(f=>f.onclick=()=>f.classList.toggle('show'))});
;
(()=>{
/* [السؤال، الإجابة الصح، غلط، غلط] */
const Q=[[
['المائع هو المادة في الحالة…','السائلة أو الغازية','السائلة بس','الصلبة أو السائلة'],
['في المائع، إجهاد القص يتناسب مع…','معدل الانفعال (strain rate)','الانفعال (strain)','الكتلة'],
['سبب الـ No-Slip Condition هو…','اللزوجة','الجاذبية','التوتر السطحي'],
['مجرى مليان جزئياً وله سطح حر يبقى…','Open-channel flow','Internal flow','External flow'],
['نعتبر الغاز incompressible لو…','Ma < 0.3','Ma > 1','Ma = 1'],
['لما Ma > 1 السريان يبقى…','Supersonic','Subsonic','Sonic'],
['المعيار بين Laminar و Turbulent هو…','Reynolds number','Mach number','Specific gravity'],
['Natural convection سبب الحركة فيه…','Buoyancy','Pump','Fan'],
['Steady flow معناه…','مفيش تغير مع الزمن عند نقطة','مفيش تغير مع المكان','تذبذب حول متوسط ثابت'],
['الـ fully developed flow في ماسورة يعتبر…','1D','2D','3D'],
['الـ Closed system اسمه كمان…','Control mass','Control volume','Continuum'],
['غرفة 6×6×8 m والكثافة 1.16 kg/m³، كتلة الهوا تقريباً…','334 kg','288 kg','3277 kg'],
['سرعة الصوت في الهوا تقريباً…','346 m/s','100 m/s','1000 m/s'],
['تانك كتلته 6 kg وحجمه 0.18 m³ مليان مية، وزن المجموعة تقريباً…','1825 N','1766 N','186 N']
],[
['أنهي خاصية من دول Intensive؟','الكثافة','الكتلة','الحجم'],
['فرض الـ Continuum صالح لما حجم النظام يكون…','كبير مقارنة بالمسافة بين الجزيئات','صغير مقارنة بالمسافة بين الجزيئات','مساوي للمسافة بين الجزيئات'],
['الـ Specific weight يساوي…','ρg','ρ/g','ρ / ρ water'],
['في معادلة الغاز المثالي، P و T لازم يكونوا…','ضغط مطلق وكلفن','ضغط مقاس وكلفن','ضغط مطلق وسيلزيوس'],
['الـ Cavitation بيحصل لما ضغط السائل…','ينزل تحت ضغط البخار','يزيد فوق ضغط البخار','يساوي الضغط الجوي دايماً'],
['الـ Enthalpy (h) تساوي…','u + P/ρ','u − P/ρ','u + Pρ'],
['للغاز المثالي، Coefficient of compressibility (κ) يساوي…','P','1/T','RT'],
['للغاز المثالي، معامل التمدد الحجمي β يساوي…','1/T','P','1/P'],
['وحدة الـ Surface tension هي…','N/m','N/m²','Pa·s'],
['في فيلم سائل على إطار سلك، القوة F تساوي…','2bσ','bσ','σ / 2b'],
['في مثال الـ Viscometer، عند 300 rpm تكون ṅ…','5 s⁻¹','300 s⁻¹','50 s⁻¹'],
['في معادلة Bernoulli، المقدار الثابت هو…','P + ½ρv² + ρgy','P − ½ρv² + ρgy','P + ρv + gy'],
['الـ SG يساوي…','ρ / ρ H₂O','ρ H₂O / ρ','ρg'],
['الـ Coefficient of compressibility بيتسمى كمان…','Bulk modulus of elasticity','Coefficient of volume expansion','Specific weight']
],[
['الـ Mechanical efficiency تساوي…','E out / E in','E in / E out','E loss / E in'],
['كفاءة 74% معناها إن الضايع حرارة…','26%','74%','100%'],
['في كفاءة التوربينة، طاقة المية تكون…','في المقام','في البسط','مش داخلة في القانون'],
['الـ Generator بيحوّل…','حركة إلى كهربا','كهربا إلى حركة','حرارة إلى ضغط'],
['موتور كفاءته 0.9 ومضخة 0.8، الكفاءة الكلية…','0.72','1.7','0.85'],
['معدل الكتلة ṁ يساوي…','ρQ','Q / ρ','ρgQ'],
['لو الارتفاع بس هو اللي اتغير، ΔĖ تساوي…','ṁgh','ṁcΔT','QΔP/h'],
['ارتفاع الحرارة بسبب الفقد: ΔT تساوي…','E loss / (ṁc)','E loss × ṁc','ṁ / (E loss c)'],
['توربينة فيها فقد في المواسير: h turbine تساوي…','z₁ − h L','z₁ + h L','z₁ × h L'],
['مضخة: موتور 15 kW بكفاءة 0.9، و ΔĖ = 10 kW. كفاءة المضخة…','74.1%','66.7%','90%'],
['سد: z = 120 m و h L = 35 m، الـ h turbine تساوي…','85 m','155 m','120 m'],
['ضخ 70 L/s لارتفاع 18 m، فرق الضغط تقريباً…','176.6 kPa','12.36 kPa','20.4 kPa'],
['كفاءة الـ Pump تساوي…','ΔĖ fluid / Ẇ shaft,in','Ẇ shaft,in / ΔĖ fluid','ΔĖ fluid × Ẇ shaft,in'],
['مثال السد: 100 m³/s و h = 85 m وكفاءة 0.8، القدرة الكهربية تقريباً…','66.7 MW','83.4 MW','85 MW']
]];
const $=id=>document.getElementById(id),N=['الأول','التاني','التالت'],total=Q.flat().length;
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let right,done;
let got,sent,sure,cards;
const progress=()=>{done=cards.filter(x=>x.pick).length;$('qscore').textContent=`جاوبت ${done} من ${total}`;$('qscale').firstChild.style.width=done/total*100+'%';sure=false;$('qsend').textContent='سلّم الامتحان'};
function build(){got=[0,0,0];sent=false;cards=[];$('qlist').textContent='';$('qres').hidden=true;$('qsend').hidden=false;let n=0;
Q.forEach((ch,c)=>mix([...ch]).forEach(([q,...o])=>{const d=document.createElement('div');d.className='qc';
d.innerHTML='<small></small><h4></h4>';d.firstChild.textContent='الباب '+N[c];d.lastChild.textContent=++n+'. '+q;
const card={c,d,pick:null};
const bs=mix(o.map((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed','false');if(!i)card.good=b;return b}));
bs.forEach(b=>{b.onclick=()=>{if(sent)return;card.pick=b;bs.forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)});progress()};d.append(b)});
cards.push(card);$('qlist').append(d)}));progress()}
$('qsend').onclick=()=>{const left=total-done;
if(left&&!sure){sure=true;$('qsend').textContent=`لسه ${left} سؤال من غير إجابة، دوس تاني عشان تسلّم`;return}
sent=true;right=0;
cards.forEach(({c,d,pick,good})=>{d.querySelectorAll('button').forEach(x=>{x.disabled=true;x.classList.remove('sel')});good.classList.add('ok');
if(pick===good){right++;got[c]++}else if(pick)pick.classList.add('no');else d.firstChild.textContent+=' | ما جاوبتش'});
const pc=Math.round(right/total*100),g=pc>=85?'ممتاز':pc>=75?'جيد جداً':pc>=65?'جيد':pc>=50?'مقبول':'محتاج تراجع تاني',r=$('qres');
r.innerHTML=`<h4>نتيجتك</h4><b>${pc}%</b><p>${right} من ${total} | ${g}</p><div class="g"><i style="left:${pc}%"></i></div>`+Q.map((q,i)=>`<p>الباب ${N[i]}: ${got[i]} من ${q.length}</p>`).join('')+'<p>اطلع فوق عشان تراجع إجاباتك</p>';
r.hidden=false;$('qsend').hidden=true;$('qscore').textContent=`نتيجتك ${right} من ${total}`;r.scrollIntoView({behavior:'smooth',block:'center'})};
const open=document.createElement('button');open.id='qbtn';open.type='button';open.textContent='أسئلة على الأبواب التلاتة';
const bigs=document.querySelectorAll('#home .big');bigs[bigs.length-1].after(open);
open.onclick=()=>{$('quiz').hidden=false;document.body.style.overflow='hidden'};
$('qclose').onclick=()=>{$('quiz').hidden=true;document.body.style.overflow=''};
$('qagain').onclick=()=>{build();$('quiz').scrollTop=0};
build();
})();
