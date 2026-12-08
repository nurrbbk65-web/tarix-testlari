const QS=[
["Toshkent Rossiya qo'shinlari tomonidan qaysi yilda egallangan?","1865","1867","1876","1881"],
["Turkiston general-gubernatorligi qaysi yilda tashkil etilgan?","1867","1865","1873","1898"],
["Turkiston general-gubernatorligining birinchi boshlig'i kim?","K.P. fon Kaufman","M.G. Chernyayev","M.D. Skobelev","P. Stolypin"],
["Buxoro amirligi Rossiyaga qaram (protektorat) bo'lgan yil?","1868","1865","1881","1898"],
["Xiva xonligi Rossiya protektorati ostiga qaysi yilda tushgan?","1873","1868","1876","1865"],
["Qo'qon xonligi qaysi yilda tugatilgan?","1876","1865","1873","1898"],
["Go'ktepa jangi qaysi yilda bo'lgan?","1881","1865","1876","1898"],
["1898-yilgi Andijon qo'zg'olonini kim boshqargan?","Dukchi Eshon","Spitamen","Muqanna","Jaloliddin"],
["Jadidchilik harakatining yetakchilaridan biri kim?","Mahmudxo'ja Behbudiy","Amir Temur","Bobur","Muqanna"],
["Padarkush dramasining muallifi kim?","Behbudiy","Fitrat","Cho'lpon","Avloniy"],
["O'tkan kunlar romani muallifi kim?","Abdulla Qodiriy","Cho'lpon","Fitrat","Oybek"],
["Turkiston Muxtoriyati qaysi yilda e'lon qilingan?","1917","1924","1905","1991"],
["O'zbekiston SSR qaysi yilda tashkil topgan?","1924","1917","1929","1936"],
["Milliy-hududiy chegaralanish qaysi yilda o'tkazilgan?","1924","1917","1936","1991"],
["Rossiyada Oktyabr to'ntarishi qaysi yilda bo'lgan?","1917","1905","1924","1941"],
["Ikkinchi jahon urushi qaysi yillarda bo'lgan?","1939-1945","1914-1918","1941-1950","1936-1939"],
["Birinchi jahon urushi qaysi yillarda bo'lgan?","1914-1918","1939-1945","1905-1907","1917-1922"],
["Buyuk Fransuz inqilobi qaysi yilda boshlangan?","1789","1776","1815","1848"],
["AQSh mustaqilligi qaysi yilda e'lon qilingan?","1776","1789","1812","1861"],
["Napoleon Vaterloo jangida qaysi yilda mag'lub bo'lgan?","1815","1789","1812","1848"],
["Sanoat inqilobi qaysi mamlakatda boshlangan?","Angliya","Fransiya","Rossiya","Yaponiya"],
["SSSR qaysi yilda tashkil topgan?","1922","1917","1924","1936"],
["SSSR qaysi yilda tarqab ketgan?","1991","1985","1989","1993"],
["O'zbekiston mustaqilligi qachon e'lon qilingan?","1991-yil 31-avgust","1991-yil 1-sentabr","1992-yil 8-dekabr","1990-yil 20-iyun"],
["O'zbekiston BMTga qaysi yilda a'zo bo'lgan?","1992","1991","1994","1996"],
["Milliy valyuta so'm qaysi yilda muomalaga kiritilgan?","1994","1991","1992","1996"],
["O'zbekiston davlat gerbi qaysi yilda qabul qilingan?","1992","1991","1994","1995"],
["O'zbekiston davlat madhiyasi qaysi yilda qabul qilingan?","1992","1991","1994","1996"],
["Konstitutsiya kuni qaysi sanada nishonlanadi?","8-dekabr","31-avgust","1-sentabr","18-noyabr"],
["Navro'z bayrami qaysi sanada nishonlanadi?","21-mart","1-yanvar","1-sentabr","8-dekabr"],
["O'zbekistonning birinchi Prezidenti kim?","Islom Karimov","Shavkat Mirziyoyev","Mustafo Cho'qay","Sharof Rashidov"],
["Shavkat Mirziyoyev Prezident bo'lgan yil?","2016","2010","2005","1991"],
["Konstitutsiyaga yangi tahrir referendumi qaysi yilda o'tkazilgan?","2023","2016","2010","2019"],
["Berlin devori qaysi yilda qulagan?","1989","1961","1991","1945"],
["Amerikani Yevropa uchun 1492-yilda kim kashf etgan?","Kristofor Kolumb","Vasko da Gama","Magellan","Marko Polo"],
["Vasko da Gama Hindistonga dengiz yo'lini qaysi yilda ochgan?","1498","1492","1519","1453"],
["Paxta yakkahokimligi qaysi davrda o'rnatilgan?","Sovet davrida","Temuriylar davrida","Somoniylar davrida","Ibtidoiy davrda"],
["Abdulla Avloniyning mashhur asari qaysi?","Turkiy guliston yohud axloq","Padarkush","O'tkan kunlar","Boburnoma"],
["Mustafo Cho'qay qaysi hukumatga rahbarlik qilgan?","Turkiston Muxtoriyati","Buxoro amirligi","Xiva xonligi","O'zbekiston SSR"],
["Ulug'bek, Navoiy va Bobur qaysi davr vakillari?","Temuriylar davri","Somoniylar davri","Sovet davri","Qadimgi davr"]
];
const CT={"🏺 Qadimgi davr":QA,"🏰 O'rta asrlar":QM,"🏭 Yangi davr va mustaqillik":QS,"📖 Dastlabki savollar":Q};
const CK=Object.keys(CT);
let ex={};
function home(){clearInterval(ex.iv);const r=F[Math.floor(Math.random()*F.length)];
app.innerHTML=`<h1>📜 Tarix Testlari</h1><div class='card'><b>💡 Kundalik fakt: ${r.t}</b><p>${r.x}</p></div><button class='btn o' onclick='quiz()'>▶ Test boshlash</button><button class='btn p' onclick='cert()'>🎓 Sertifikat tayyorlov</button><button class='btn g' onclick='tf()'>✅❌ Ha yoki Yo'q</button><button class='btn b' onclick='facts()'>📚 Ma'lumotlar</button><div class='card'>🏆 Rekord: Test ${bg('bq')}/10 • Ha/Yo'q ${bg('bt')}/10 • Imtihon ${bg('bc')}%</div>`;}
function cert(){clearInterval(ex.iv);
let h="<button class='back' onclick='home()'>← Orqaga</button><h1>🎓 Sertifikat tayyorlov</h1><button class='btn r' onclick='exStart(\"all\")'>⏱ Imtihon rejimi<br><small>30 savol, 40 daqiqa</small></button><div class='card'>Mavzu bo'yicha mashq (20 savol, vaqtsiz):</div>";
CK.forEach((k,i)=>h+="<button class='btn b' onclick='exStart("+i+")'>"+k+"</button>");
app.innerHTML=h;}
function fmt(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2);}
function exStart(m){const all=m==="all";
const pool=all?Q.concat(QA,QM,QS):CT[CK[m]];
ex={e:all,l:sh(pool).slice(0,all?30:20).map(x=>({q:x[0],c:x[1],o:sh(x.slice(1))})),i:0,a:[],t:all?2400:0,iv:null};
if(all)ex.iv=setInterval(tick,1000);exq();}
function tick(){ex.t--;const e=document.getElementById("tm");if(e)e.textContent=fmt(ex.t);if(ex.t<=0)exend();}
function exq(){if(ex.i>=ex.l.length)return exend();const x=ex.l[ex.i];
let h="<div class='bar'><i style='width:"+(ex.i/ex.l.length*100)+"%'></i></div><div class='row'><span>Savol "+(ex.i+1)+"/"+ex.l.length+"</span><span id='tm'>"+(ex.e?"⏱ "+fmt(ex.t):"")+"</span></div><div class='card big'>"+x.q+"</div>";
x.o.forEach((t,k)=>h+="<button class='opt' onclick='exp("+k+")'>"+t+"</button>");
app.innerHTML=h+"<button class='back' onclick='exp(-1)'>O'tkazib yuborish →</button>";}
function exp(k){ex.a[ex.i]=k;ex.i++;exq();}
function exend(){clearInterval(ex.iv);let s=0,w="";
ex.l.forEach((x,j)=>{const a=ex.a[j],g=(a!==undefined&&a>=0);
if(g&&x.o[a]===x.c)s++;else w+="<div class='card'>"+x.q+"<br>❌ "+(g?x.o[a]:"javob berilmagan")+"<br>✅ "+x.c+"</div>";});
const p=Math.round(s/ex.l.length*100);if(ex.e)bs("bc",p);
app.innerHTML="<h1>🎓 Natija</h1><div class='card big'>"+s+" / "+ex.l.length+" ("+p+"%)</div><div class='card'>"+(p>=85?"Ajoyib! Sertifikatga tayyorsiz! 🌟":p>=65?"Yaxshi, yana biroz mashq qiling 👍":"Mavzularni takrorlab, qayta urinib ko'ring 💪")+"<br>Imtihon rekordi: "+bg("bc")+"%</div><button class='btn o' onclick='cert()'>🔄 Qayta boshlash</button><button class='btn b' onclick='home()'>🏠 Bosh sahifa</button>"+(w?"<h1>Xatolar ustida ishlash</h1>"+w:"");}
home();
