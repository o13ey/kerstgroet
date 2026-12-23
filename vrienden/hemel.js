/* Render the star, its trail and the snow in units of 1/1000 of the screen height. */
function winter(c,w,t,age,automatic=false,reduced=false){
 const PI=Math.PI, tau=2*PI, {sin,cos,min,max,pow}=Math, mid=w/2, mob=w<920;
 const bound=x=>max(0,min(1,x)),ease=x=>bound(x)**2*(3-2*bound(x));
 const open=ease(age/.98), left=1-ease(age/.42), show=ease((age-.72)/.68);
 let seed=311;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const r=min(99,w*.177), centerY=mob?408:394;
 const sx=mid+sin(open*PI)*min(170,w*.26),sy=centerY-(centerY-105)*open+(reduced?0:sin(t*2.1)*4);
 function light(x,y,size,rgb,a){
   const g=c.createRadialGradient(x,y,0,x,y,size);
   for(const [p,v] of [[0,1],[.22,.58],[.55,.18],[1,0]])g.addColorStop(p,'rgba('+rgb+','+v*a+')');
   c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
 }
 function dot(x,y,d,col){c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,tau);c.fill()}
 function spark(x,y,s,alpha,rotation=0){
   c.save();c.translate(x,y);c.rotate(rotation);c.globalAlpha*=alpha;
   light(0,0,s*1.2,'255,187,57',.56);
   c.fillStyle='#fff9c6'; c.beginPath();c.moveTo(0,-s);
   c.quadraticCurveTo(0,0,.72*s,0);c.quadraticCurveTo(0,0,0,s);c.quadraticCurveTo(0,0,-.72*s,0);c.quadraticCurveTo(0,0,0,-s)
   c.fill();c.restore()
 }
 function star(x,y,size,rot){
   c.save();c.translate(x,y);c.rotate(rot);c.scale(size/100,size/100);
   light(0,0,237,'255,165,29',.45);light(0,0,135,'255,205,69',.94);
   for(let i=0;i<5;i++){
    c.rotate(tau/5);
    for(let side of [-1,1]){
     c.save();c.scale(side,1);
     const g=c.createLinearGradient(0,-100,19,2);
     let colors=side<0?['#ffffda','#fffab2','#ffdf55','#ffb531']:['#fff78e','#ffc027','#ec850c','#ffdf56'];
     colors.forEach((v,i)=>g.addColorStop([0,.4,.8,1][i],v));
     c.fillStyle=g;c.strokeStyle=g;c.lineWidth=.8;
     c.beginPath();c.moveTo(0,-100);c.lineTo(26.45,-36.41);c.lineTo(0,0);c.closePath();c.fill();c.stroke();
     c.strokeStyle='#fffcbe';c.lineWidth=2.2;c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(0,-100);c.lineTo(26.45,-36.41);c.stroke();
     c.restore()
    }
   }
   light(0,0,69,'255,251,179',.84);light(0,0,33,'255,255,226',.94);
   spark(0,-99,15+6*sin(t*4),.95);spark(-62,81,13+8*sin(t*3),.92);spark(95,-31,13+6*cos(t*3),1);
   c.restore()
 }
 // Snow moves in a periodic drift, at different depths.
 for(let i=0;i<min(265,w*.22);i++){
   let z=rnd()**2,phase=rnd()*tau;
   let x=w*rnd()+sin(phase+t*tau/11)*(10+20*z), y=(rnd()*1090+t*(1+Math.floor(z*2))*1090/22)%1090-45;
   let a=(.25+.55*rnd())*(Math.abs(x-mid)<min(395,w*.39)&&y<560?.35:1);
   dot(x,y,.7+z*2.55,'rgba(246,253,255,'+a+')');
 }
 for(let i=0;i<26;i++){
   let x=rnd()*w,y=rnd()*485+22,sz=4+8*rnd(),v=.5+.5*sin(t*2.28+i*4.3);
   if(Math.abs(x-mid)>min(w*.38,380))spark(x,y,sz*(.75+.4*v),.42+.56*v,.13)
 }
 if(left>0){
   c.save();c.globalAlpha=left;
   const span=min(358,w*.39);
   for(let i=0;i<195;i++){
     let f=(rnd()+t/5.5)%1, a=2.86+f*3.27;
     let x=mid+cos(a)*span*(.65+.35*f), y=centerY-sin(a)*49-(x-mid)*.19;
     let d=sin(f*PI),h=(rnd()-.5)*(rnd()*48+6);
     c.globalAlpha=left*d*(.42+.55*rnd());
     if(i%18===0)spark(x,y+h,5+7*rnd(),1,.22);
     else dot(x,y+h,.5+1.75*rnd(),'#ffe49a')
   }
   for(let i=0;i<14;i++){
     let a=i*2.4,rad=r*(1.14+.56*rnd());
     spark(mid+rad*cos(a),centerY+rad*.79*sin(a),6+10*rnd(),(.6+.38*sin(3*t+i))*left,a/12);
   }
   c.restore()
 }
 if(age>0&&age<2.45&&!reduced){
   for(let i=0;i<310;i++){
     let p=bound((age-rnd()*.86)/1.45);if(p<=0)continue;
     let q=ease((age-p*1.15)/.98),a=rnd()*tau,d=(50+310*rnd())*(1-(1-p)**3);
     let x=mid+sin(q*PI)*min(170,w*.26)+cos(a)*d,y=centerY-(centerY-105)*q+sin(a)*d*.58+160*p*p;
     c.save();c.globalAlpha=(1-p)**2;
     if(i%8)spark(x,y,2+5*rnd(),.94,a);else dot(x,y,1.5,'#fffab2');c.restore()
   }
 }
 star(sx,sy, r*(1-open)+42*open+(reduced?0:3*sin(t*2.1))+13*sin(open*PI),open*tau);
 if(!reduced&&age>0&&age<1.25)light(sx,sy,326,'255,231,139',.5*sin(PI*age/1.25)**2);
 function type(str,y,font,col,limit,alpha=1,spacing=0){
   c.save();c.textBaseline='alphabetic';c.textAlign='center';c.font=font;c.letterSpacing=spacing+'px';
   c.fillStyle=col;c.globalAlpha=alpha;c.shadowBlur=8;c.shadowOffsetY=2;c.shadowColor='#001439cc';
   c.fillText(str,mid,y,limit);c.restore()
 }
 function rule(y,dx,len,a){
   c.save();c.globalAlpha=a;
   for(let side of [-1,1]){
     let x=mid+side*dx;let g=c.createLinearGradient(x,y,x+side*len,y);g.addColorStop(0,'#ffdb86');g.addColorStop(1,'#ffdb8600');
     c.fillStyle=g;c.fillRect(Math.min(x,x+side*len),y,len,1.35);spark(x,y,8,.95)
   }
   c.restore()
 }
 const gold='#ffdb8c',white='#fff8e8';
 if(left>0){
   let cap=min(21,w*.042);
   type('VAN CORVIN',105,cap+'px Jost',gold,w*.63,left,5);rule(97,cap*4.56+14,min(82,w*.13),left);
   let fs=min(122,w*.132);
   c.save();c.globalAlpha=left;c.translate(mid,mob?230:233);c.fillStyle=white;c.textAlign='left';
   c.shadowColor='#041940';c.shadowBlur=10;c.shadowOffsetY=3;
   c.font=fs+'px Cormorant';let part=c.measureText('Voor mijn ').width;
   c.font='italic '+fs+'px Cormorant';let total=part+c.measureText('vrienden').width;
   c.scale(min(1,w*.93/total),1);c.font=fs+'px Cormorant';c.fillText('Voor mijn ',-total/2,0);
   c.font='italic '+fs+'px Cormorant';c.fillStyle=gold;c.fillText('vrienden',part-total/2,0);c.restore();
   if(!automatic)type('Tik op de gouden ster',mob?570:555,min(30,w*.055)+'px Jost',white,w*.8,left,1.1);
 }
 if(show>0){
   type('Fijne kerst, mannen!',208+10*(1-show),'italic '+min(96,w*.125)+'px Cormorant',gold,w*.905,show);
   let body=min(30,w*.049);
   const regels=["We moeten nog samen wat gaan drinken!","Ik blijf maar een uurtje, hoor…","Jullie weten hoe dat afloopt.","Wanneer kunnen jullie?"];
   regels.forEach((regel,i)=>type(regel,271+i*body*1.39+(i===3?9:0),body+'px Jost',i===3?gold:white,w*.925,ease((age-.86-i*.17)/.45)));
   const b=ease((age-1.65)/.63),ss=min(64,w*.1);
   c.save();c.translate(mid,500);c.rotate(-.055);c.translate(-mid,-500);
   type('Jullie maat, Corvin',500,ss+'px Hand',gold,w*.77,b);
   c.beginPath();c.moveTo(mid+ss*.88,518);c.quadraticCurveTo(mid+ss*2.1,506,mid+ss*3.35,515);c.strokeStyle='rgba(255,222,151,'+b+')';c.lineWidth=1.9;c.stroke();c.restore()
 }
}
if(typeof module!=='undefined')module.exports=winter;
