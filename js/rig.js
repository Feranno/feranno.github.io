// ================================================================
// RIG: the two original cutout figures of the chase (js/characters.js),
// drawn on a 2D canvas: the keeper, a field optician in a sea-green coat
// with a brass comb, folding lens, rope spool and folded ladder; and the
// extinguisher, a ferry's lamp tender with a white ceramic visor, an iron
// winch gauntlet and a furnace belly whose five-notch iris counts his meals.
// Shoulders, elbows, hips, knees, ankles, head and clothing pivot on their
// own; boots stay on the line and hands on the gear. Drawn by the design
// pass that made the characters; the art below is kept as it was approved.
//   rig(ctx, who, x, y, scale, face, act, tm, prog, belly, freq)
//     who   "keeper" | "maw"          x, y   where the soles touch the line
//     act   walk, ladder, rope, hook, brace, look, lift, put, relight, eat,
//           sleep, stun, or anything else to stand
//     prog  0…1 through a timed act    belly  meals in the extinguisher (0…5)
//     freq  steps per second while walking
//   → screen points of the eye, lens, belly port, grip and winch barrel
// ================================================================

// Original cutout drawings. All coordinates are model-space; sole is y=0.
const Art=(()=>{
const ink='#19232b', brass='#d79a50', brassHi='#ffe0a0', navy='#253849', jade='#31736f', sea='#78b5a5', cream='#f3e7c9', rust='#ad4e3c';
const cache=new Map(), sin=Math.sin, cos=Math.cos, tau=2*Math.PI, clamp=(x)=>Math.min(1,Math.max(0,x)), ease=(x)=>{x=clamp(x);return x*x*(3-2*x)};
let c;
function path(d,fill,stroke=ink,lw=1.4){let a=cache.get(d);if(!a){a=new Path2D(d);if(cache.size<380)cache.set(d,a)}if(fill){c.fillStyle=fill;c.fill(a)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke(a)}}
function line(d,color,lw=1){path(d,null,color,lw)}
function ring(x,y,r,fill,edge=ink,width=1.3){c.beginPath();c.arc(x,y,r,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}}
function at(x,y,ang,fn){c.save();c.translate(x,y);c.rotate(ang);fn();c.restore()}
// Two-bone solve to an ankle or wrist. Sculpted pieces overlap at the hinge.
function ik(a,b,l,m,bend){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(0.001,Math.hypot(dx,dy)),q=Math.max(Math.abs(l-m)+.001,Math.min(l+m-.001,d)),s=(l*l-m*m+q*q)/(2*q),h=Math.sqrt(Math.max(0,l*l-s*s))*bend;return [a[0]+(dx*s-dy*h)/d,a[1]+(dy*s+dx*h)/d]}
function link(a,b,shape,fill,trim,detail){const dx=b[0]-a[0],dy=b[1]-a[1];at(a[0],a[1],Math.atan2(-dx,dy),()=>{c.scale(1,Math.hypot(dx,dy)/20);path(shape,fill);if(trim)path(trim,detail,null)})}
const pants='M-4 -3 Q0 -5 5 -2 L6 5 4 18 1 22 -4 19 -6 7 Z',fold='M3 0 L4 5 0 16 2 19 4 17 6 5 Z',shin='M-3 -2 Q1 -4 4 0 L4 7 2.8 21 -3.5 20 -4.5 6 Z';
function leg(hip,foot,far,maw,ang){let knee=ik(hip,foot,maw?22:21,maw?22:20,-1);let body=far?'#283943':maw?'#515867':'#536b72';link(hip,knee,pants,body,fold,far?'#364950':'#839098');link(knee,foot,shin,far?'#29353e':maw?'#605660':'#6b554d','M-4 5 L4 3 4 6 -4 8Z',far?'#546267':brass);if(maw)ring(knee[0],knee[1],4,far?'#47525a':'#8f817d');at(foot[0],foot[1],ang,()=>{path(maw?'M-7 -6 L2 -7 5 -4 12 -3 14 0 13 2 -8 2 -9 0Z':'M-5 -6 L1 -7 4 -3 Q10 -3 11 0 L9 1 -5 1 -6 -1Z',far?'#26313a':maw?'#48434d':'#51423e');line(maw?'M-6 0 L12 0':'M-4 -1 Q1 0 8 -1',far?'#556064':'#baa27f',1.3)})}
function lens(x,y,ang,phase,lit){at(x,y,ang,()=>{path('M-2 1 L-1 10 1 10 2 1Z',brass);ring(0,-3,8.5,'#294a4b',brass,2.1);ring(0,-3,6.1,'#93cdc3','#173f43',1);path('M-4 -6 Q0 -10 4 -7 L-3 -1Z','#d5ede0',null);for(let i=0;i<3;i++)at(0,-3,i*tau/3+phase,()=>{line('M0 -7 L0 -4',brassHi,1.2)});if(lit)ring(0,-3,1.8,'#fff1ab',null)})}
function arm(shoulder,hand,far,maw,item,tilt){const elbow=ik(shoulder,hand,maw?19:17,maw?20:16,1);let upper=maw?'M-7 -2 Q-5 -7 3 -6 L8 -2 8 6 5 13 4 20 -6 21 -7 12 -9 8Z':'M-4 -4 Q1 -7 5 -2 L7 6 4 17 3 20 -5 19 -7 8Z';link(shoulder,elbow,upper,far?(maw?'#62413e':'#254d51'):maw?'#a65546':jade,'M-4 -2 Q1 -4 4 -1 L5 1 -5 5Z',far?'#536767':maw?'#d68862':sea);link(elbow,hand,maw?'M-5 -2 L4 -3 7 3 6 14 4 19 -5 21 -8 15Z':'M-3 -2 Q0 -3 4 -1 L4 7 2.5 18 -2 21 -4 16Z',far?'#35434a':maw?'#656575':cream,'M-4 12 L4 10 4 13 -4 15Z',far?'#6b7779':brass);
 at(hand[0],hand[1],tilt,()=>{if(maw&&item==='winch'){path('M-11 -5 L-6 -10 5 -10 11 -7 19 -9 21 -5 17 -3 7 -1 4 4 -8 5Z','#536673');path('M-5 -9 L4 -9 9 -6 -2 -5Z','#9eafb0',null);ring(-3,-1,5,'#28323b',brass,1.5);ring(-3,-1,2,brass,null);line('M11 -6 L17 -7',cream,1.4)}else if(maw){path('M-5 -4 L3 -5 7 -1 8 5 4 3 3 7 0 6 -3 4 -5 1Z','#50515b')}else{path('M-3 -3 L1 -4 3 -2 5 -2 6 0 3 2 2 4 -1 4 -3 2Z',far?'#9c7560':'#de9571');if(item==='lens')lens(4,-4,-.08,tilt,true)}})}
function faceK(nod,blink){at(0,-67,nod,()=>{
 // swept hair, brow, jaw, nose and ear form the profile; hair comb follows the skull.
 path('M-12 -4 Q-16 -13 -9 -19 Q-4 -25 4 -22 Q16 -22 16 -12 L13 -5 5 2 -8 6 -14 3Z','#293746');
 path('M-5 -14 Q0 -20 9 -16 L13 -13 12 -9 15 -5 12 -4 12 -1 8 3 4 4 3 8 -3 7 -3 1 -8 -4Z','#e7aa81');
 path('M-5 -10 L0 -7 -1 -2 3 1 8 3 4 4 3 8 -3 7 -3 1 -8 -4Z','#bd795f',null);
 path('M-12 -8 Q-17 -15 -10 -21 Q-4 -25 4 -24 Q12 -24 15 -18 L18 -17 13 -15 8 -16 3 -12 4 -17 -2 -12 -4 -6 -7 -9 -8 -3 -10 -1Z','#304354');
 path('M-12 -18 Q-3 -26 6 -21 Q-2 -21 -5 -15 L-4 -19 -10 -13Z','#597084',null);
 path('M-12 -6 Q-18 -8 -17 -3 L-15 0 -18 4 Q-12 6 -9 1 L-7 -3Z','#273846');
 path('M-7 -6 Q-10 -9 -10 -5 Q-10 -1 -7 0 L-5 -2Z','#e3a27c');ring(-8,1,1.8,brassHi,ink,.8);
 line('M5 -11 Q9 -13 12 -11',ink,1.25);if(blink)line('M6 -8 L11 -8',ink,1);else{path('M5 -8 Q8 -10 12 -9 Q10 -6 6 -7Z',cream,ink,.7);ring(9.8,-8,1.35,ink,null)}line('M9 -1 L12 -2','#955946',.8);
 path('M-13 -19 Q-20 -20 -20 -16 L-15 -13 -19 -11 -11 -10 -7 -15Z','#d6a05f');line('M-17 -16 L-11 -14','#ffe1a2',1);for(let j=0;j<3;j++)at(-12+j*2.7,-14-j*.7,-.5,()=>{path('M-1 0 L-1.2 -6 0 -7 1 -6 .6 1Z',j===1?brassHi:brass,ink,.65)});
 })}
function keeperBody(nod,flow,blink){
 // folded survey ladder and spool are recognizable back silhouettes.
 at(-16,-54,-.13,()=>{path('M-6 -19 L-4 -20 -4 15 -6 17Z',brassHi);path('M1 -21 L3 -21 3 14 1 16Z',cream);for(let i=-17;i<15;i+=6){line(`M-4 ${i} L1 ${i-1}`,brassHi,1.6);ring(-5,i,.75,cream,null)}});
 path('M-13 -58 Q-19 -57 -18 -44 L-17 -34 -9 -32 -7 -41 -8 -55Z','#985d42');ring(-15,-42,6.8,'#855a3e',ink,1.4);ring(-15,-42,4.8,null,brass,1.4);ring(-15,-42,2.5,null,brassHi,1);
 at(-7,-48,flow,()=>{path('M-1 -5 Q-11 2 -16 10 T-34 16 Q-29 23 -24 22 L-27 26 Q-12 21 -8 14 T3 1Z','#cc794f');path('M-24 19 Q-17 18 -14 12 Q-17 20 -26 23Z','#f1c27d',null);path('M-4 -10 Q-8 2 -13 10 L-20 16 -12 15 -13 20 Q-4 15 3 4 L4 -5Z','#e4ae64');path('M-3 -6 Q-9 8 -16 14',null,'#ae6746',1)});
 path('M-9 -65 L1 -67 8 -61 Q11 -54 7 -48 L6 -43 12 -35 14 -28 5 -31 0 -27 -3 -33 -10 -28 -15 -29 Q-9 -41 -10 -52Z',jade);path('M-8 -61 L-3 -64 -4 -46 -2 -37 -10 -30 -14 -30 Q-9 -44 -10 -54Z','#244e55',null);path('M5 -59 L9 -56 6 -47 8 -40 13 -30 9 -33 3 -41Z',sea,null);path('M-10 -44 Q-2 -41 6 -46 L7 -42 Q0 -38 -10 -40Z','#704e3c');path('M-3 -43 L2 -44 2 -40 -3 -40Z',brass,ink,.8);
 path('M-8 -55 L-3 -58 -1 -49 -4 -45 -8 -46Z','#366166',null);line('M-7 -34 L-5 -39 M4 -38 L9 -32','#c0caad',.9);at(-10,-47,.1,()=>{path('M-3 -1 L4 -2 5 4 3 6 -3 6Z','#926548');line('M-2 0 L3 -1',brassHi,.9)});path('M-9 -61 L2 -66 6 -63 0 -57 1 -53 -5 -57 -9 -56Z',cream);faceK(nod,blink);path('M-10 -64 Q-6 -66 2 -64 L5 -62 1 -59 -4 -59 -7 -56 -12 -58Z',sea);line('M-8 -60 L-2 -62',cream,.9);
}
function mawBody(nod,breath,charge,ap,tm){
 // kilnbelly: soot porcelain snout, pressure collar, iron-band bell and a five-notch iris.
 at(-16,-77,.06*sin(tm*2.2),()=>{path('M0 -2 Q-11 5 -12 16 T-22 35 L-17 34 -20 41 Q-9 35 -6 22 T5 5Z','#82453d');path('M-18 35 Q-11 29 -9 22 L-12 32Z','#d49169',null)});at(-12,-55,-.18,()=>{path('M-11 5 L-11 -22 -7 -24 -7 -31 -9 -31 -9 -36 -3 -37 1 -35 0 -30 -2 -30 -2 -22 3 -16 4 4Z','#464854');path('M-10 -22 L-6 -24 -2 -22 -1 -17 -10 -15Z','#a47857');line('M-8 -33 L-1 -34','#dfb77f',1)});
 path('M-14 -78 Q-22 -70 -23 -55 Q-28 -41 -24 -30 L-14 -32 -15 -25 -7 -31 1 -28 12 -32 18 -29 20 -39 Q25 -55 15 -69 L7 -78Z','#7f423e');path('M-20 -64 Q-19 -71 -14 -74 L-14 -45 -20 -34 -24 -32Z','#483844',null);path('M-8 -73 Q2 -78 10 -72 Q21 -64 20 -52 L16 -50 13 -63 3 -69Z','#d1895f',null);path('M-22 -37 Q-6 -30 18 -38 L18 -33 Q-1 -25 -24 -32Z','#393946');
 at(4,-49,0,()=>{c.scale(1+breath*.019,1+breath*.031);ring(0,0,15,'#483e45','#231f2a',2);ring(0,0,12,'#202c35','#b6855f',1.8);const radius=5.4+ap*4+Math.min(4,charge)*.35;ring(0,0,radius,charge||ap?'#b5683f':'#3b4248',null);if(charge||ap){ring(0,.5,radius*.68,'#ecab60',null);path('M0 -4 L2 -1 4 0 1 1 0 4 -1 1 -4 0 -2 -1Z','#fff0ac',null)}for(let j=0;j<5;j++)at(0,0,j*tau/5+.12,()=>{line('M-1 -10 L3 -7', '#8d7363',1.2);ring(0,-13.3,1.25,j<charge?'#ffe5a3':'#806e66',null)});});
 at(-.5,-77,nod,()=>{path('M-10 -25 L-14 -40 -10 -44 -6 -45 -3 -42 0 -29Z','#51434b');path('M-13 -40 L-11 -43 -6 -44 -5 -42 -10 -39Z','#d5a476');line('M-10 -37 L-8 -33','#b78265',1.1);path('M-15 -5 Q-19 -20 -11 -29 Q-6 -35 4 -34 Q16 -34 20 -24 L18 -15 14 -3 6 3 -6 0Z','#422f37');path('M-15 -19 Q-12 -33 1 -34 14 -34 20 -24 L15 -25 11 -28 -4 -27 -12 -15Z','#a95844');path('M-10 -21 Q-5 -29 6 -28 L15 -25 19 -20 16 -13 11 -9 9 -3 5 -1 0 -5 -4 -7 -8 -14Z','#ded4b9');path('M-9 -20 L-4 -24 -2 -17 3 -14 3 -7 -4 -9 -7 -14Z','#a69782',null);path('M1 -21 L17 -22 13 -16 5 -14 7 -17 2 -16Z','#25333b');line('M8 -18 L14 -19','#fbcc79',1.4);line('M8 -11 L11 -12 12 -14 M1 -11 l2 2 -1 3 M5 -8 l2 2', '#927c69',1.05);path('M-6 -22 L-2 -25 2 -24 -1 -21Z','#f9efdb',null);path('M-14 -28 L-11 -30 -8 -22 -12 -17 -14 -18Z',brass);ring(-12,-13,4,'#3e4650',brass,1);line('M-4 -27 L3 -30',cream,1.2)});
 path('M-23 -73 Q-18 -80 -11 -81 L0 -75 12 -77 19 -74 16 -67 7 -69 1 -66 -7 -70 -15 -68 -26 -64Z','#a55344');path('M-21 -73 Q-18 -78 -12 -78 L1 -73 13 -75 16 -74 7 -71 0 -70 -12 -75Z','#dd9166',null);for(let j=0;j<3;j++)line(`M${-19+j*2.8} ${-69-j*.7} l2 -4`,brassHi,.95)
}
function rig(ctx,who,x,y,scale,face,act,tm,prog=0,belly=0,freq=0){c=ctx;c.save();c.translate(x,y);c.scale(scale*face,scale);c.lineJoin='round';c.lineCap='round';const m=who==='maw',run=act==='walk',climb=act==='ladder',rope=act==='rope',hook=act==='hook',sleep=act==='sleep',eat=act==='eat',study=act==='look'||act==='lift'||act==='put'||act==='relight',p=clamp(prog),u=tm*(freq||(m?1.65:2.1)),cycle=u%1;let motion=run?1:0,bounce=run?sin(cycle*tau*2)*(m?2:1.6):0,lean=run?(m?.13:.17):.015,low=0,nod=sin(tm*2)*.025,flow=run?-.32+cos(cycle*tau)*.1:.03*cos(tm*2);
 if(study){let reach=act==='lift'?ease(p):act==='put'?1-ease(p):1;lean=.1+reach*.07;low=4+3*reach;nod=.14+.12*reach+.03*sin(tm*3)}
 if(eat){lean=.12+.19*sin(Math.PI*p);low=3+5*sin(Math.PI*p);nod=.18+.24*sin(Math.PI*p)}if(sleep||act==='stun'){low=m?12:15;lean=.17;nod=.29+.035*sin(tm*2)}if(hook){lean=-.17;low=7;nod=-.13}if(rope||climb){low=6;lean=rope?-.2:-.1;nod=climb?-.18:.16}if(act==='brace'){low=9;lean=.20;nod=.13}
 const off=bounce+low, hipY=(m?-39:-38)+off, hipFront=[2,hipY],hipBack=[-5,hipY-1];
 function foot(far){let v=(cycle+(far?.5:0))%1,station=far?[-10,1]:[7,0];if(run){let stride=m?36:30;station=v<.5?[stride*(.5-v*2),0]:[-stride*.5+stride*ease((v-.5)*2),-(m?8:10)*Math.sin((v-.5)*tau)]}else if(climb){station=[far?-5:7,-7+(far?-1:1)*8*sin(u*tau)]}else if(rope||hook){station=far?[-12,-9]:[10,-16]}else if(study)station=far?[-10,0]:[10,0];return station}
 const F=foot(false),B=foot(true);leg(hipBack,B,true,m,run?-.08*sin(cycle*tau):0);leg(hipFront,F,false,m,run?.1*sin(cycle*tau):0);
 c.translate(0,hipY);c.rotate(lean);c.translate(0,-(m?-39:-38));let s=m?[7,-70]:[1,-60],sb=m?[-10,-70]:[-5,-61];let swing=sin(cycle*tau);let h=m?[23,-37]:[11,-37],hb=m?[-16,-43]:[-9,-37];let tilt=0;
 if(run){h=m?[9+15*swing,-46-6*Math.max(0,swing)]:[8+14*swing,-40-6*Math.max(0,swing)];hb=[-2-14*swing,-42-7*Math.max(0,-swing)]}
 if(study){let f=act==='lift'?ease(p):act==='put'?1-ease(p):1;h=[21+2*(1-f),-45-25*f];hb=[15,-41-18*f];tilt=-.15*f}
 if(rope||climb){h=[12,-75+(climb?8*swing:0)];hb=[7,-68-(climb?8*swing:0)]}if(hook){h=[18,-89];hb=[15,-58];tilt=-.9}if(eat){const z=ease(p);h=[31-12*z,-57-4*sin(p*Math.PI)];hb=[6,-46];tilt=-.3*z}if(sleep){h=[9,-45];hb=[-3,-46]}if(act==='brace'){h=[20,-52];hb=[16,-60]}
 arm(sb,hb,true,m,'',0);if(m)mawBody(nod,sin(tm*2),belly,eat?sin(p*Math.PI):0,tm);else keeperBody(nod,flow,tm%3.85>.0&&tm%3.85<.1);arm(s,h,false,m,m?'winch':study?'lens':'',tilt);
 const pin=(px,py)=>{let dy=py+(m?39:38);return [x+face*scale*(px*cos(lean)-dy*sin(lean)),y+scale*(hipY+px*sin(lean)+dy*cos(lean))]};
 c.restore();return {eye:pin(9,m?-97:-76),lens:pin(h[0]+4,h[1]-7),port:pin(4,-49),grip:pin(h[0],h[1]),barrel:pin(h[0]+17*cos(tilt),h[1]+17*sin(tilt)-5)};}
return{rig,clamp,ease};})();

export const { rig, clamp, ease } = Art;
