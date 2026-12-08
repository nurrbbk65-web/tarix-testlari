(function(){
const add=(a,c)=>a.forEach(x=>F.push({t:x[0],d:c,c:c,x:"✅ To'g'ri javob: "+x[1]}));
add(QA,"Qadimgi davr");add(QM,"O'rta asrlar");add(QS,"Yangi davr");add(Q,"Umumiy");
})();
const CS=["Barchasi","❤️ Sevimlilar","Shaxslar","Shaharlar","Voqealar","Davrlar","Qadimgi davr","O'rta asrlar","Yangi davr","Umumiy"];
function nz(s){return s.toLowerCase().replace(/[ʻʼ’‘`]/g,"'");}
function facts(){
let h=`<button class='back' onclick='home()'>← Orqaga</button><h1>📚 Ma'lumotlar</h1><div style='display:flex;gap:8px;margin-bottom:10px'><input id='s' style='margin:0' placeholder='🔍 Qidirish...' value="${qs.replace(/"/g,"&quot;")}" oninput='qs=this.value;list()'><button class='chip on' onclick='document.getElementById("s").blur();list()'>🔍</button></div><div class='chips'>`;
CS.forEach((c,i)=>h+=`<button class='chip${c==cat?" on":""}' onclick='cat=CS[${i}];facts()'>${c}</button>`);
app.innerHTML=h+"</div><div id='cnt' style='margin:8px 0'></div><div id='l'></div>";list();}
function list(){const e=document.getElementById("l");if(!e)return;
const q=nz(qs.trim());
let r=F.map((f,i)=>({f,i})).filter(o=>cat==CS[0]||(cat==CS[1]?favs.includes(o.i):o.f.c==cat));
if(q){const a=r.filter(o=>nz(o.f.t).includes(q));r=a.length?a:r.filter(o=>nz(o.f.x).includes(q));}
document.getElementById("cnt").textContent="Topildi: "+r.length+" ta";
e.innerHTML=r.length?r.map(o=>`<div class='card item' onclick='det(${o.i})'><div><b class='tt'>${o.f.t}</b><br><small>${o.f.d}</small></div><span class='heart' onclick='event.stopPropagation();fav(${o.i})'>${favs.includes(o.i)?"❤️":"🤍"}</span></div>`).join(""):"<div class='card'>Hech narsa topilmadi</div>";}
const mu={on:false,ctx:null,iv:null,n:0};
const ML=[261.63,293.66,329.63,392,440,392,329.63,293.66,220,261.63,329.63,440,392,329.63,293.66,261.63];
const MB=[130.81,130.81,110,110];
function mnote(f,t,d,ty,v){const o=mu.ctx.createOscillator(),g=mu.ctx.createGain();o.type=ty;o.frequency.value=f;
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+d);
o.connect(g);g.connect(mu.ctx.destination);o.start(t);o.stop(t+d+.05);}
function mbeat(){const t=mu.ctx.currentTime+.05;mnote(ML[mu.n%16],t,.9,"triangle",.08);
if(mu.n%4==0)mnote(MB[Math.floor(mu.n/4)%4],t,3.2,"sine",.07);mu.n++;}
function mplay(){try{if(!mu.ctx)mu.ctx=new (window.AudioContext||window.webkitAudioContext)();mu.ctx.resume();
clearInterval(mu.iv);mu.iv=setInterval(mbeat,500);mu.on=true;}catch(e){}mbtn();}
function mstop(){clearInterval(mu.iv);mu.on=false;mbtn();}
function mbtn(){document.getElementById("mb").textContent=mu.on?"🎵":"🔇";}
let mpref=true;try{mpref=localStorage.getItem("mu")!=="0"}catch(e){}
const mb=document.createElement("button");mb.id="mb";
mb.style.cssText="position:fixed;top:10px;right:10px;z-index:9;font-size:22px;border:0;border-radius:50%;width:44px;height:44px;background:rgba(255,255,255,.2)";
mb.textContent=mpref?"🎵":"🔇";
mb.onclick=function(e){e.stopPropagation();mpref=!mu.on;try{localStorage.setItem("mu",mpref?"1":"0")}catch(x){}mpref?mplay():mstop();};
document.body.appendChild(mb);
document.addEventListener("touchstart",function f(){if(mpref&&!mu.on)mplay();document.removeEventListener("touchstart",f);},{passive:true});
document.addEventListener("visibilitychange",function(){if(!mu.ctx)return;if(document.hidden)mu.ctx.suspend();else if(mu.on)mu.ctx.resume();});
