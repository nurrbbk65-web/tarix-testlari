let LS=[],LP=0,LT="",LN="";
const LCSS="<style>.ds{background:#1f3d2e;color:#f4f1e1;border:6px solid #8b6b3e;border-radius:12px;padding:14px;margin:10px 0;font-size:18px;line-height:1.5;min-height:200px}.ds .z{margin:0 0 12px;animation:lf .6s}@keyframes lf{from{opacity:0;transform:translateY(6px)}to{opacity:1}}.ds svg{border:2px solid #f4f1e1}</style>";
function lampo(){app.innerHTML=bk+LCSS+`<h1>🎓 Lampo ustoz</h1><div class='card'>Men doskada tushuntiraman. Mavzuni tanlang yoki savol yozing.</div><input id='lq' placeholder="Masalan: Ankara jangi, Temur, Satrapiya"><button class='btn o' onclick='lask()'>🎓 Tushuntir</button><button class='btn r' onclick='llist("j")'>⚔️ Janglar</button><button class='btn p' onclick='llist("p")'>👤 Shaxslar</button><button class='btn b' onclick='llist("g")'>📘 Atamalar</button>`;}
function llist(t){const a=t=="j"?JB:t=="p"?PH:GL,n=t=="j"?"⚔️ Janglar":t=="p"?"👤 Shaxslar":"📘 Atamalar";
app.innerHTML=`<button class='back' onclick='lampo()'>← Lampo</button><h1>${n}</h1>`+a.map((x,i)=>`<div class='card item' onclick='lgo("${t}",${i})'><b class='tt'>${x[0]}</b><span>›</span></div>`).join("");}
function lask(){const q=nz(document.getElementById("lq").value.trim());if(q.length<3)return;
const hit=(a,t)=>{for(let i=0;i<a.length;i++){const n=nz(a[i][0]);if(q.includes(n)||n.includes(q)||q.includes(n.split(" ")[0]))return[t,i];}return null;};
const r=hit(JB,"j")||hit(PH,"p")||hit(GL,"g");
if(r)lgo(r[0],r[1]);else app.insertAdjacentHTML("beforeend","<div class='card'>🤔 Bu mavzuni topa olmadim. Ro'yxatdan tanlang yoki nomini qisqaroq yozing.</div>");}
function lgo(t,i){LT=t;LN=i;LS=[];LP=0;
if(t=="j"){const b=JB[i],m=JM[i];
LS.push(`📅 <b>${b[0]}</b> — ${b[1]}<br>📍 ${b[2]}`);
LS.push(`🛡 <b>Kim kimga qarshi?</b><br>${b[3]}`);
LS.push(`❓ <b>Nega boshlandi?</b><br>${b[4]}`);
if(m){LS.push(`🗺 <b>Xaritaga qarang</b><br>${mp(m[6])}<small>Ko'k — ${m[0]}<br>Qizil — ${m[1]}</small>`);
LS.push(`👥 <b>Qo'shin soni (taxminiy)</b><br>${m[0]}: ${m[2]}<br>${m[1]}: ${m[3]}`);
LS.push(`🎯 <b>Jang qanday bo'ldi?</b><br>${m[4]}`);
LS.push(`🧭 <b>Strategik yurish</b><br>${m[5]}`);}
LS.push(`🏆 <b>Natija</b><br>${b[5]}`);}
else if(t=="p"){const p=PH[i];LS.push(`👤 <b>${p[0]}</b><br>📅 ${p[1]}`);LS.push(`🎖 <b>Kim edi?</b><br>${p[2]}`);
p[3].split(/(?<=\.)\s+/).forEach(s=>LS.push("📝 "+s));}
else{const g=GL[i];LS.push(`📘 <b>${g[0]}</b>`);LS.push(g[1]);}
LS.push("✅ <b>Tushundingizmi?</b><br>Tekshiruv savoliga o'tamiz.");lb();}
function lb(){app.innerHTML=`<button class='back' onclick='lampo()'>← Lampo</button>`+LCSS+`<div class='ds'>${LS.slice(0,LP+1).map(s=>`<div class='z'>${s}</div>`).join("")}</div><small>${LP+1} / ${LS.length}</small><div style='display:flex;gap:8px'><button class='btn b' onclick='lpv()'>◀</button>`+(LP<LS.length-1?`<button class='btn o' onclick='lnx()'>Keyingi ▶</button>`:`<button class='btn g' onclick='lqz()'>🧪 Tekshirish</button>`)+`</div>`;window.scrollTo(0,document.body.scrollHeight);}
function lnx(){if(LP<LS.length-1)LP++;lb();}
function lpv(){if(LP>0)LP--;lb();}
function lqz(){let q,c,o=[];
if(LT=="j"){q=JB[LN][0]+" qachon bo'lgan?";c=JB[LN][1];o=JB.map(b=>b[1]);}
else if(LT=="p"){q=PH[LN][0]+" kim bo'lgan?";c=PH[LN][2];o=PH.map(p=>p[2]);}
else{q=GL[LN][0]+" nima?";c=GL[LN][1];o=GL.map(g=>g[1]);}
o=o.filter((x,i,a)=>x!=c&&a.indexOf(x)==i).sort(()=>Math.random()-.5).slice(0,3);o.push(c);o.sort(()=>Math.random()-.5);
window._lo=o;window._lc=c;
app.innerHTML=`<button class='back' onclick='lb()'>← Doskaga</button><h1>🧪 Tekshiruv</h1><div class='card'><b>${q}</b></div>`+o.map((x,i)=>`<button class='btn b' style='text-align:left' onclick='lck(${i})'>${x}</button>`).join("")+`<div id='lr'></div>`;}
function lck(i){const ok=window._lo[i]==window._lc;document.getElementById("lr").innerHTML=ok?"<div class='card'>🎉 To'g'ri! Barakalla.</div><button class='btn o' onclick='lampo()'>Yana mavzu</button>":`<div class='card'>❌ Noto'g'ri. To'g'ri javob:<br><b>${window._lc}</b></div><button class='btn r' onclick='lb()'>🔁 Doskada qayta ko'rish</button>`;}
const _h10=home;
home=function(){_h10();app.insertAdjacentHTML("beforeend","<button class='btn p' style='margin-top:12px;width:100%' onclick='lampo()'>🎓 Lampo ustoz — doskada tushuntiradi</button>");};
home();
