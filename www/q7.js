const S=[
{n:"🏛️ Somoniylar",y:"875–999",p:"Buxoro",sh:"Somonxudot → Asad → Ahmad → Nasr I va Ismoil Somoniy",r:[["Nasr I (Samarqand hokimi)","864–892"],["Ismoil Somoniy","892–907"],["Ahmad ibn Ismoil","907–914"],["Nasr II","914–943"],["Nuh I","943–954"],["Abdumalik I","954–961"],["Mansur I","961–976"],["Nuh II","976–997"],["Mansur II","997–999"]]},
{n:"⚔️ Xorazmshohlar",y:"1097–1231",p:"Gurganj (Urganch)",sh:"Anushtegin G'archai avlodi: Takash → Alouddin Muhammad → Jaloliddin Manguberdi",r:[["Qutbiddin Muhammad","1097–1127"],["Otsiz","1127–1156"],["Il-Arslon","1156–1172"],["Takash","1172–1200"],["Alouddin Muhammad","1200–1220"],["Jaloliddin Manguberdi","1220–1231"]]},
{n:"🏰 Temuriylar",y:"1370–1507",p:"Samarqand va Hirot",sh:"Amir Temur → Shohrux → Ulug'bek\nAmir Temur → Mironshoh → Sulton Muhammad → Abu Said → Umarshayx → Bobur\nAmir Temur → Umarshayx → Bayqaro → Mansur → Husayn Bayqaro",r:[["Amir Temur","1370–1405"],["Xalil Sulton","1405–1409"],["Shohrux (Hirot)","1409–1447"],["Ulug'bek","1447–1449"],["Abu Said","1451–1469"],["Husayn Bayqaro (Hirot)","1469–1506"]]},
{n:"🐎 Shayboniylar",y:"1500–1599",p:"Samarqand, keyin Buxoro",sh:"Chingizxon → Jo'chi → Shibon → ... → Abulxayrxon → Shoh Budoq → Muhammad Shayboniyxon. Ko'chkunchixon Abulxayrxonning o'g'li.",r:[["Muhammad Shayboniyxon","1500–1510"],["Ko'chkunchixon","1512–1530"],["Ubaydulloxon","1533–1540"],["Iskandarxon","1561–1583"],["Abdullaxon II","1583–1598"]]},
{n:"🌙 Ashtarxoniylar",y:"1599–1785",p:"Buxoro",sh:"Chingizxon avlodi. Astraxandan kelgan Jonibek → Boqi Muhammad",r:[["Boqi Muhammad","1599–1605"],["Imomqulixon","1611–1642"],["Abdulazizxon","1645–1681"],["Subhonqulixon","1681–1702"],["Abulfayzxon","1711–1747"]]},
{n:"🕌 Mang'itlar (Buxoro amirligi)",y:"1785–1920",p:"Buxoro",sh:"Doniyolbiy otaliq → Shohmurod → Haydar → Nasrulloh → Muzaffar → Abdulahad → Olimxon",r:[["Shohmurod","1785–1800"],["Haydar","1800–1826"],["Nasrulloh","1827–1860"],["Muzaffar","1860–1885"],["Abdulahad","1885–1910"],["Olimxon","1910–1920"]]},
{n:"🏯 Minglar (Qo'qon xonligi)",y:"1709–1876",p:"Qo'qon",sh:"Shohruxbiy → ... → Norbo'tabiy → Olimxon va Umarxon (Norbo'tabiyning o'g'illari) → Madalixon (Umarxonning o'g'li)",r:[["Shohruxbiy","1709–1721"],["Norbo'tabiy","1770–1798"],["Olimxon","1798–1810"],["Umarxon","1810–1822"],["Madalixon","1822–1842"],["Xudoyorxon (uzilishlar bilan)","1845–1875"]]},
{n:"🏜️ Qo'ng'irotlar (Xiva xonligi)",y:"1770–1920",p:"Xiva",sh:"Muhammad Amin inoq asos solgan sulola, hokimiyat otadan o'g'ilga o'tgan",r:[["Muhammad Amin inoq","1770–1790"],["Muhammad Rahimxon I","1806–1825"],["Olloqulixon","1825–1842"],["Muhammad Rahimxon II (Feruz)","1864–1910"],["Isfandiyorxon","1910–1918"]]},
{n:"🕌 Boburiylar (Hindiston)",y:"1526–1857",p:"Agra, Dehli",sh:"Bobur → Humoyun → Akbar → Jahongir → Shohjahon → Avrangzeb",r:[["Bobur","1526–1530"],["Humoyun","1530–1540, 1555–1556"],["Akbar","1556–1605"],["Jahongir","1605–1627"],["Shohjahon","1628–1658"],["Avrangzeb","1658–1707"]]}
];
function dyn(){let h="<button class='back' onclick='home()'>← Orqaga</button><h1>🏛️ Tarixiy sulolalar</h1>";
S.forEach((s,i)=>h+=`<div class='card item' onclick='dd(${i})'><div><b class='tt'>${s.n}</b><br><small>${s.y} • ${s.r.length} ta hukmdor</small></div><span>›</span></div>`);
app.innerHTML=h;}
function dd(i){const s=S[i];
let h=`<button class='back' onclick='dyn()'>← Sulolalar</button><h1>${s.n}</h1><div class='card'>📅 Yillar: <b>${s.y}</b><br>📍 Poytaxt: <b>${s.p}</b></div><div class='card'>🌳 <b>Shajara</b><br>${s.sh.replace(/\n/g,"<br>")}</div><div class='card'><b>👑 Hukmdorlar</b></div>`;
s.r.forEach(x=>h+=`<div class='card'><div class='row' style='margin:0'><b>${x[0]}</b><span>${x[1]}</span></div></div>`);
app.innerHTML=h;window.scrollTo(0,0);}
const R=[
{n:"Amir Temur",y:"1336–1405",r:"1370–1405 (35 yil)",m:35,d:"Temuriylar",p:"Samarqand",k:"Ulkan saltanat asoschisi, buyuk sarkarda",v:"1402-yil Ankara jangida Boyazid I ni mag'lub etgan"},
{n:"Mirzo Ulug'bek",y:"1394–1449",r:"1447–1449 (2 yil)",m:2,d:"Temuriylar",p:"Samarqand",k:"Hukmdor va buyuk astronom",v:"Samarqandda rasadxona qurdirib, Ziji jadidi Ko'ragoniyni yaratgan"},
{n:"Shohrux",y:"1377–1447",r:"1409–1447 (38 yil)",m:38,d:"Temuriylar",p:"Hirot",k:"Tinchlik, fan va san'at homiysi",v:"Hirotni madaniyat markaziga aylantirgan"},
{n:"Husayn Bayqaro",y:"1438–1506",r:"1469–1506 (37 yil)",m:37,d:"Temuriylar",p:"Hirot",k:"Navoiy, Jomiy va Behzod zamondoshi",v:"Uning davrida Hirot adabiyot va san'at markazi bo'lgan"},
{n:"Zahiriddin Bobur",y:"1483–1530",r:"1504–1530 (26 yil, Kobul va Hindiston)",m:26,d:"Temuriylar / Boburiylar",p:"Kobul, Agra",k:"Shoir, sarkarda, Boburnoma muallifi",v:"1526-yil Panipat jangida g'alaba qozongan"},
{n:"Muhammad Shayboniyxon",y:"1451–1510",r:"1500–1510 (10 yil)",m:10,d:"Shayboniylar",p:"Samarqand",k:"Shayboniylar davlati asoschisi",v:"1500-yilda Samarqandni egallagan, 1510-yilda Marv yaqinida halok bo'lgan"},
{n:"Abdullaxon II",y:"1533–1598",r:"1583–1598 (15 yil)",m:15,d:"Shayboniylar",p:"Buxoro",k:"Markaziy hokimiyatni mustahkamlagan hukmdor",v:"Ko'plab ko'prik, rabot va karvonsaroylar qurdirgan"},
{n:"Ismoil Somoniy",y:"849–907",r:"892–907 (15 yil)",m:15,d:"Somoniylar",p:"Buxoro",k:"Somoniylar davlatini mustahkamlagan",v:"Buxoroni poytaxt qilib, 893-yilda Tarozga yurish qilgan"},
{n:"Jaloliddin Manguberdi",y:"1199–1231",r:"1220–1231 (11 yil)",m:11,d:"Xorazmshohlar",p:"Gurganj",k:"Mo'g'ullarga qarshi kurash qahramoni",v:"1221-yil Parvon jangida mo'g'ullarni mag'lub etgan"},
{n:"Chingizxon",y:"taxminan 1162–1227",r:"1206–1227 (21 yil)",m:21,d:"Mo'g'ul imperiyasi",p:"Qoraqorum",k:"Mo'g'ul imperiyasi asoschisi",v:"1219–1221-yillarda Movarounnahr va Xorazmni zabt etgan"},
{n:"Akbar",y:"1542–1605",r:"1556–1605 (49 yil)",m:49,d:"Boburiylar",p:"Agra",k:"Diniy bag'rikenglik tarafdori, Boburning nevarasining o'g'li",v:"Fatehpur Sikri shahrini qurdirgan"},
{n:"Iskandar Zulqarnayn",y:"356–323 mil. avv.",r:"336–323 mil. avv. (13 yil)",m:13,d:"Makedoniya",p:"Pella",k:"Buyuk sarkarda, ulkan imperiya yaratgan",v:"Mil. avv. 329–327-yillarda Sug'diyonaga yurish qilgan"}
];
let c1=0,c2=4;
function opt(c){return R.map((x,i)=>`<option value='${i}'${i==c?" selected":""}>${x.n}</option>`).join("");}
function cmp(){const a=R[c1],b=R[c2];const ss="width:100%;padding:12px;font-size:17px;border-radius:12px;border:0;margin-bottom:8px";
let h=`<button class='back' onclick='home()'>← Orqaga</button><h1>👑 Taqqoslash</h1><select style='${ss}' onchange='c1=+this.value;cmp()'>${opt(c1)}</select><select style='${ss}' onchange='c2=+this.value;cmp()'>${opt(c2)}</select>`;
h+=`<div style='display:grid;grid-template-columns:1fr 1fr;gap:8px'><div class='card big' style='background:#3b82f6;margin:0'>${a.n}</div><div class='card big' style='background:#a65bff;margin:0'>${b.n}</div></div>`;
[["📅 Hayot yillari","y"],["⏳ Hukmronlik","r"],["🏛 Sulola / davlat","d"],["📍 Poytaxt","p"],["⭐ Mashhur","k"],["⚔️ Muhim voqea","v"]].forEach(f=>{
h+=`<div style='margin-top:12px;color:#ffd23f;font-weight:bold'>${f[0]}</div><div style='display:grid;grid-template-columns:1fr 1fr;gap:8px'><div class='card' style='margin:4px 0'>${a[f[1]]}</div><div class='card' style='margin:4px 0'>${b[f[1]]}</div></div>`;});
const t=a.m==b.m?"Hukmronlik muddati teng.":(a.m>b.m?a.n:b.n)+" uzoqroq hukmronlik qilgan ("+Math.max(a.m,b.m)+" yilga qarshi "+Math.min(a.m,b.m)+" yil).";
app.innerHTML=h+`<div class='card' style='margin-top:12px'>💡 ${t}</div>`;}
function home(){clearInterval(ex.iv);const r=F[Math.floor(Math.random()*F.length)];
const g="display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;min-height:96px;font-size:16px;text-align:center";
const k=(c,f,e,t)=>`<button class='btn ${c}' style='${g}' onclick='${f}()'><span style='font-size:28px'>${e}</span>${t}</button>`;
app.innerHTML=`<h1>📜 Tarix Testlari</h1><div class='card'><b>💡 Kundalik fakt: ${r.t}</b><p>${r.x}</p></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'>`
+k("o","quiz","▶","Test")+k("p","cert","🎓","Sertifikat")+k("g","tf","✅❌","Ha yoki Yo'q")+k("b","facts","📚","Ma'lumotlar")
+k("b","books","📖","Darsliklar")+k("p","stats","📊","Bilim tahlili")+k("o","dyn","🏛️","Sulolalar")+k("g","cmp","👑","Taqqoslash")
+`</div><button class='btn r' onclick='ai()'>🤖 Tarixchi AI</button><div class='card'>🏆 Rekord: Test ${bg('bq')}/10 • Ha/Yo'q ${bg('bt')}/10 • Imtihon ${bg('bc')}%</div>`;}
home();
