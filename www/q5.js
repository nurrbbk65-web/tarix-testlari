const D=[
["🏺 Qadimgi davr",["Mil. avv. VI asrda Kir II Ahmoniylar davlatiga asos solgan va Markaziy Osiyoning katta qismi shu davlat tarkibiga kirgan.","Mil. avv. 329-327-yillarda Iskandar Zulqarnayn Sug'diyonaga yurish qilgan. Unga qarshi qo'zg'olonni Spitamen boshqargan.","Mil. avv. III asrda Yunon-Baqtriya podsholigi vujudga kelgan.","Milodiy I-III asrlarda Kushon podsholigi gullagan, eng mashhur hukmdori Kanishka davrida buddaviylik keng tarqalgan.","V-VI asrlarda Eftaliylar davlati mavjud bo'lgan."]],
["🕌 Arab istilosi va Somoniylar",["VII-VIII asrlarda arablar Movarounnahrni zabt etgan, sarkarda Qutayba ibn Muslim bo'lgan.","VIII asrda Muqanna qo'zg'oloni bo'lgan.","IX-X asrlarda Somoniylar davlati gullagan. Unga Ismoil Somoniy asos solgan, poytaxti Buxoro.","Bu davrda Beruniy, Ibn Sino, Al-Xorazmiy kabi buyuk olimlar yashagan."]],
["⚔️ Mo'g'ullar va Xorazmshohlar",["XII asr oxiri - XIII asr boshida Xorazmshohlar davlati eng qudratli bo'lgan.","1219-yilda Chingizxon Movarounnahrga bostirib kirgan, 1220-yilda Buxoro va Samarqand egallangan.","Jaloliddin Manguberdi mo'g'ullarga qarshi qahramonona kurashgan va Parvon jangida g'alaba qozongan."]],
["🏰 Temuriylar davri",["Amir Temur 1370-yilda hokimiyat tepasiga chiqib, Samarqandni poytaxt qilgan.","1402-yilda Ankara yaqinida Boyazid I ni mag'lub etgan. 1405-yilda O'trorda vafot etgan.","Mirzo Ulug'bek Samarqandda rasadxona qurgan va Ziji jadidi Ko'ragoniy asarini yaratgan.","Alisher Navoiy o'zbek adabiy tilini rivojlantirgan, Xamsa muallifi.","Bobur 1526-yilda Panipat jangida g'alaba qozonib, Hindistonda Boburiylar saltanatiga asos solgan."]],
["👑 Xonliklar davri",["XVI asrda Shayboniylar, XVII asrda Ashtarxoniylar hokimiyat tepasida bo'lgan.","XVIII asrga kelib uchta davlat shakllangan: Buxoro amirligi, Xiva xonligi va Qo'qon xonligi.","Qo'qon xonligi Farg'ona vodiysida joylashgan, Xudoyorxon o'rdasi shu yerda."]],
["🇷🇺 Chor Rossiyasi davri",["1865-yilda Toshkent Rossiya qo'shinlari tomonidan egallangan.","1867-yilda Turkiston general-gubernatorligi tashkil etilgan, birinchi boshlig'i K.P. fon Kaufman.","1868-yilda Buxoro amirligi, 1873-yilda Xiva xonligi Rossiyaga qaram bo'lgan, 1876-yilda Qo'qon xonligi tugatilgan.","1898-yilda Dukchi Eshon boshchiligida Andijon qo'zg'oloni bo'lgan.","Jadidlar (Behbudiy, Avloniy, Fitrat, Cho'lpon) xalqni ma'rifatga chaqirgan."]],
["☭ Sovet davri",["1917-yilda Turkiston Muxtoriyati e'lon qilingan va tez orada tugatilgan.","1924-yilda milliy-hududiy chegaralanish o'tkazilib, O'zbekiston SSR tashkil topgan.","Bu davrda paxta yakkahokimligi o'rnatilgan.","1939-1945-yillarda Ikkinchi jahon urushi bo'lgan, minglab o'zbek yigitlari unda qatnashgan.","1991-yilda SSSR tarqalgan."]],
["🇺🇿 Mustaqillik davri",["1991-yil 31-avgustda O'zbekiston mustaqilligi e'lon qilingan, 1-sentabr bayram sifatida nishonlanadi.","1992-yil 8-dekabrda Konstitutsiya qabul qilingan, shu yili BMTga a'zo bo'lingan.","1994-yilda milliy valyuta so'm muomalaga kiritilgan.","2016-yilda Shavkat Mirziyoyev Prezident bo'lgan.","2023-yilda Konstitutsiyaga yangi tahrir referendumi o'tkazilgan."]]
];
function books(){let h="<button class='back' onclick='home()'>← Orqaga</button><h1>📖 Darsliklar</h1>";
D.forEach((d,i)=>h+="<div class='card item' onclick='lesson("+i+")'><b class='tt'>"+(i+1)+". "+d[0]+"</b><span>›</span></div>");app.innerHTML=h;}
function lesson(i){const d=D[i];
let h="<button class='back' onclick='books()'>← Darsliklar</button><h1>"+d[0]+"</h1><div class='card' style='font-size:18px;line-height:1.5'>"+d[1].map(p=>"<p>"+p+"</p>").join("")+"</div>";
if(i<D.length-1)h+="<button class='btn p' onclick='lesson("+(i+1)+")'>Keyingi dars →</button>";
app.innerHTML=h;window.scrollTo(0,0);}
const CM={};
[[QA,"Qadimgi davr"],[QM,"O'rta asrlar"],[QS,"Yangi davr"],[Q,"Umumiy"]].forEach(p=>p[0].forEach(x=>CM[x[0]]=p[1]));
function gst(){try{return JSON.parse(localStorage.getItem("st")||"{}")}catch(e){return {}}}
function rec(q,ok){const c=CM[q];if(!c)return;const s=gst();s[c]=s[c]||[0,0];s[c][1]++;if(ok)s[c][0]++;
try{localStorage.setItem("st",JSON.stringify(s))}catch(e){}}
const _qn=qn;qn=function(){_qn();if(qi<qz.length)cur.q=qz[qi][0];};
const _pk=pk;pk=function(b,k){if(!lock&&cur.q)rec(cur.q,cur.o[k]==cur.c);_pk(b,k);};
const _exp=exp;exp=function(k){if(k>=0&&ex.l&&ex.l[ex.i]){const x=ex.l[ex.i];rec(x.q,x.o[k]===x.c);}_exp(k);};
function stats(){const s=gst();let h="<button class='back' onclick='home()'>← Orqaga</button><h1>📊 Bilim tahlili</h1>";
let tot=0,ok=0,worst=null,wp=101;
["Qadimgi davr","O'rta asrlar","Yangi davr","Umumiy"].forEach(c=>{const a=s[c]||[0,0],p=a[1]?Math.round(a[0]/a[1]*100):0;tot+=a[1];ok+=a[0];
if(a[1]>=3&&p<wp){wp=p;worst=c;}
h+="<div class='card'><div class='row'><b>"+c+"</b><span>"+(a[1]?p+"% ("+a[0]+"/"+a[1]+")":"hali yo'q")+"</span></div><div class='bar'><i style='width:"+p+"%'></i></div></div>";});
h+="<div class='card'>Jami javoblar: "+tot+"<br>To'g'ri: "+ok+(tot?" ("+Math.round(ok/tot*100)+"%)":"")+"</div>";
h+="<div class='card'>"+(worst?"💡 Eng zaif mavzu: <b>"+worst+"</b>. Darsliklardan takrorlang!":"Tahlil uchun avval bir nechta test yeching.")+"</div>";
h+="<button class='btn r' onclick='if(confirm(\"Statistika o'chirilsinmi?\")){localStorage.removeItem(\"st\");stats()}'>🗑 Statistikani tozalash</button>";
app.innerHTML=h;}
let chat=[{b:"Salom! Men Tarixchi. Shaxs, shahar yoki voqea nomini yozing, ilovadagi ma'lumotlardan javob topaman. Masalan: Amir Temur"}];
const SW=["qachon","qaysi","qayer","qayerda","kim","nima","qanday","haqida","bo'lgan","yilda","yili","menga","ayt","aytib","bilan","uchun","edi"];
function ans(q){
const st=nz(q).split(/[^a-z0-9']+/).filter(t=>t.length>=3&&!SW.includes(t)).map(t=>t.length>5?t.slice(0,t.length-2):t);
if(!st.length)return "Savolingizni aniqroq yozing, masalan: Samarqand yoki Bobur.";
const r=F.map(f=>{const a=nz(f.t),b=nz(f.x);let s=0;st.forEach(w=>{if(a.includes(w))s+=3;if(b.includes(w))s+=1;});return {f,s};})
.filter(o=>o.s>0).sort((x,y)=>y.s-x.s).slice(0,3);
if(!r.length)return "Bu haqda ma'lumotim topilmadi. Boshqacha yozib ko'ring (shaxs, shahar yoki voqea nomi).";
const f=r[0].f;let t=f.x.indexOf("✅")==0?"❓ "+f.t+"<br>"+f.x:"<b>"+f.t+"</b> ("+f.d+")<br>"+f.x;
if(r.length>1)t+="<br><br>Yana: "+r.slice(1).map(o=>o.f.t).join(" • ");
return t;}
function draw(){const e=document.getElementById("ch");if(!e)return;
e.innerHTML=chat.map(m=>m.u?"<div class='card' style='background:#3b82f6;margin-left:40px'>"+m.u+"</div>":"<div class='card' style='margin-right:20px'>🤖 "+m.b+"</div>").join("");window.scrollTo(0,document.body.scrollHeight);}
function ai(){app.innerHTML="<button class='back' onclick='home()'>← Orqaga</button><h1>🤖 Tarixchi AI</h1><div id='ch'></div><div style='display:flex;gap:8px'><input id='ai' style='margin:0' placeholder='Savol yozing...'><button class='chip on' onclick='ask()'>➤</button></div>";draw();}
function ask(){const i=document.getElementById("ai"),v=i.value.trim();if(!v)return;
chat.push({u:v.replace(/</g,"&lt;")});chat.push({b:ans(v)});ai();}
function home(){clearInterval(ex.iv);const r=F[Math.floor(Math.random()*F.length)];
const g="display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;min-height:96px;font-size:16px;text-align:center";
app.innerHTML="<h1>📜 Tarix Testlari</h1><div class='card'><b>💡 Kundalik fakt: "+r.t+"</b><p>"+r.x+"</p></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'>"
+"<button class='btn o' style='"+g+"' onclick='quiz()'><span style='font-size:28px'>▶</span>Test</button>"
+"<button class='btn p' style='"+g+"' onclick='cert()'><span style='font-size:28px'>🎓</span>Sertifikat</button>"
+"<button class='btn g' style='"+g+"' onclick='tf()'><span style='font-size:28px'>✅❌</span>Ha yoki Yo'q</button>"
+"<button class='btn b' style='"+g+"' onclick='facts()'><span style='font-size:28px'>📚</span>Ma'lumotlar</button>"
+"<button class='btn b' style='"+g+"' onclick='books()'><span style='font-size:28px'>📖</span>Darsliklar</button>"
+"<button class='btn p' style='"+g+"' onclick='stats()'><span style='font-size:28px'>📊</span>Bilim tahlili</button></div>"
+"<button class='btn r' onclick='ai()'>🤖 Tarixchi AI</button>"
+"<div class='card'>🏆 Rekord: Test "+bg('bq')+"/10 • Ha/Yo'q "+bg('bt')+"/10 • Imtihon "+bg('bc')+"%</div>";}
home();
