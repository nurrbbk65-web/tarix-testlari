const JB=[
["Marafon jangi","mil. avv. 490","Gretsiya, Attika (Marafon tekisligi)","Afina va Plateya yunonlari — Ahmoniylar (Fors) qo'shini","Fors shohi Doro I ning Gretsiyaga yurishi, Ioniya yunonlari qo'zg'olonini qo'llab-quvvatlagan Afinadan o'ch olish","Yunonlar g'alaba qozondi, fors qo'shini chekindi"],
["Salamin dengiz jangi","mil. avv. 480","Gretsiya, Salamin bo'g'ozi","Yunon shahar-davlatlari floti — Kserks boshchiligidagi Fors floti","Kserksning Gretsiyaga yirik yurishi","Yunonlar dengizda g'alaba qozondi, forslarning yurishi barbod bo'ldi"],
["Gavgamela jangi","mil. avv. 331","Hozirgi Iroq shimoli","Iskandar Zulqarnayn — Doro III","Iskandarning Sharqqa yurishi","Iskandar g'alaba qozondi, Ahmoniylar davlati tanazzulga uchradi"],
["Kann jangi","mil. avv. 216","Janubiy Italiya","Karfagen (Gannibal) — Rim respublikasi","Ikkinchi Pun urushi, Rim va Karfagen o'rtasidagi raqobat","Gannibal ulkan g'alaba qozondi, ammo Rimni to'liq mag'lub eta olmadi"],
["Talas jangi","751","Talas daryosi vodiysi (hozirgi Qirg'iziston-Qozog'iston hududi)","Arab-Abbosiy qo'shini va turk qabilalari — Tan (Xitoy) qo'shini","Markaziy Osiyoda ta'sir uchun kurash","Arablar g'alaba qozondi, Xitoy ta'siri Markaziy Osiyodan chiqarildi. Ba'zi manbalarga ko'ra qog'oz ishlab chiqarish sirlari shundan keyin tarqalgan"],
["Hastings jangi","1066","Angliya janubi","Normandiyalik Vilgelm — Angliya qiroli Garold","Angliya taxti uchun kurash","Vilgelm g'alaba qozondi va Angliya qiroli bo'ldi"],
["Qatvon jangi","1141","Samarqand yaqini (Qatvon cho'li)","Saljuqiy Sulton Sanjar — Qoraxitoylar (Gurxon Yelyu Dashi)","Markaziy Osiyoda hukmronlik uchun kurash","Sanjar mag'lub bo'ldi, Movarounnahr Qoraxitoylar ta'siriga o'tdi"],
["Parvon jangi","1221","Hozirgi Afg'oniston (Parvon)","Jaloliddin Manguberdi — mo'g'ul qo'shini","Chingizxonning Xorazmga bosqini","Jaloliddin g'alaba qozondi. Keyinroq Hind daryosi bo'yida mag'lub bo'ldi"],
["Ayn Jolut jangi","1260","Falastin","Misr mamluklari — mo'g'ullar","Mo'g'ullarning Yaqin Sharqqa yurishi","Mamluklar g'alaba qozondi, mo'g'ullarning g'arbga yurishi to'xtadi"],
["Kulikovo jangi","1380","Don daryosi bo'yi, Rossiya","Moskva knyazi Dmitriy Donskoy — Oltin O'rda sarkardasi Mamay","Oltin O'rda hukmronligiga qarshi kurash","Ruslar g'alaba qozondi. Keyinroq Toxtamish Moskvani yondirgan"],
["Ankara jangi","1402","Ankara yaqini, Turkiya","Amir Temur — Usmoniy sulton Boyazid I","Temur va Usmoniylar o'rtasida Kichik Osiyodagi nizolar","Temur g'alaba qozondi, Boyazid asirga tushdi"],
["Konstantinopol qamali","1453","Konstantinopol (hozirgi Istanbul)","Usmoniylar (Mehmed II) — Vizantiya (Konstantin XI)","Usmoniylarning Vizantiya poytaxtini egallash maqsadi","Shahar egallandi, Vizantiya imperiyasi tugadi"],
["Panipat jangi","1526","Dehli yaqini, Hindiston","Bobur — Dehli sultoni Ibrohim Lodi","Boburning Hindistonga yurishi","Bobur g'alaba qozondi va Boburiylar saltanatiga asos soldi"],
["Vaterloo jangi","1815","Belgiya","Napoleon — Angliya (Vellington) va Prussiya (Blyuxer)","Napoleonning 'Yuz kun' davridagi urushi","Napoleon mag'lub bo'ldi va Muqaddas Yelena oroliga surgun qilindi"],
["Stalingrad jangi","1942–1943","Stalingrad (hozirgi Volgograd)","SSSR — fashistlar Germaniyasi","Ikkinchi jahon urushida Volga bo'yi va Kavkazga yo'l uchun kurash","SSSR g'alaba qozondi, urushda burilish yasadi"]
];
let jq="",gq="",pq="";
const qv=s=>s.replace(/"/g,"&quot;");
const bk="<button class='back' onclick='home()'>← Orqaga</button>";
function jang(){app.innerHTML=bk+`<h1>⚔️ Janglar</h1><input placeholder='🔍 Qidirish...' value="${qv(jq)}" oninput='jq=this.value;jl()'><div id='l'></div>`;jl();}
function jl(){const q=nz(jq.trim());document.getElementById("l").innerHTML=JB.map((b,i)=>({b,i})).filter(o=>nz(o.b[0]+o.b[1]+o.b[3]).includes(q)).map(o=>`<div class='card item' onclick='jd(${o.i})'><div><b class='tt'>${o.b[0]}</b><br><small>${o.b[1]}</small></div><span>›</span></div>`).join("")||"<div class='card'>Hech narsa topilmadi</div>";}
function jd(i){const b=JB[i];
app.innerHTML=`<button class='back' onclick='jang()'>← Janglar</button><h1>${b[0]}</h1><div class='card'>📅 <b>${b[1]}</b><br>📍 Hudud: <b>${b[2]}</b></div><div class='card'>🛡 <b>Qatnashchilar</b><br>${b[3]}</div><div class='card'>❓ <b>Sababi</b><br>${b[4]}</div><div class='card'>🏆 <b>Natijasi</b><br>${b[5]}</div>`;window.scrollTo(0,0);}
const GL=[
["Movarounnahr","Amudaryo va Sirdaryo oralig'idagi hudud (arabcha nom)."],
["Satrapiya","Ahmoniylar davlatining viloyati, uni satrap boshqargan."],
["Polis","Qadimgi Yunonistonda shahar-davlat."],
["Fir'avn","Qadimgi Misr hukmdori."],
["Imperiya","Bir necha xalq va hududni o'z ichiga olgan ulkan davlat."],
["Demokratiya","Hokimiyat xalqqa tegishli bo'lgan boshqaruv shakli. Beshigi — qadimgi Afina."],
["Feodalizm","O'rta asrlarda yer egalari (feodallar) hukmron bo'lgan ijtimoiy tuzum."],
["Xalifalik","Islom dunyosida xalifa boshchiligidagi davlat."],
["Madrasa","Islom ta'limi va dunyoviy fanlar o'qitiladigan o'rta asr oliy o'quv yurti."],
["Rasadxona","Osmon jismlarini kuzatish uchun qurilgan bino. Mashhuri — Ulug'bek rasadxoni."],
["Tuzuk","Qoidalar, qonun-qoidalar to'plami. 'Temur tuzuklari' — davlat boshqaruvi qoidalari."],
["Yarliq","Xon yoki hukmdorning yozma farmoni."],
["Suyurg'ol","Hukmdor tomonidan xizmat evaziga berilgan yer."],
["Vaqf","Xayriya maqsadlari uchun ajratilgan mulk (masalan, madrasa yoki masjid ehtiyojlariga)."],
["Otaliq","Xon yoki amirning mas'ul maslahatchisi, ba'zan davlat boshqaruvidagi yuqori lavozim."],
["Inoq","Xiva xonligida yuqori davlat unvonlaridan biri."],
["Amirlik","Amir boshqargan davlat (masalan, Buxoro amirligi)."],
["Xonlik","Xon boshqargan davlat (masalan, Xiva va Qo'qon xonliklari)."],
["Karvonsaroy (rabot)","Ipak yo'lida savdogarlar to'xtaydigan yo'lbo'yi imorati."],
["Ipak yo'li","Sharq va G'arbni bog'lagan qadimiy savdo yo'llari tizimi."],
["Zardushtiylik","Qadimgi Eron va Markaziy Osiyoda keng tarqalgan din, muqaddas kitobi — Avesto."],
["Avesto","Zardushtiylikning muqaddas kitobi."],
["Renessans","Uyg'onish davri. Fan, san'at va madaniyatning gullagan davri."],
["Sanoat inqilobi","Qo'l mehnatidan mashinalarga o'tish. XVIII asr oxirida Angliyada boshlangan."],
["Mustamlaka (koloniya)","Boshqa davlat tomonidan zabt etilib, iqtisodiy va siyosiy jihatdan qaram qilingan hudud."],
["Protektorat","Kuchli davlat himoyasi va nazorati ostidagi qaram davlat. Buxoro va Xiva Rossiya protektorati bo'lgan."],
["General-gubernatorlik","Chor Rossiyasida bir necha viloyatni boshqargan mintaqaviy ma'muriyat."],
["Jadidchilik","XIX asr oxiri – XX asr boshida ma'rifat va yangi usul maktablari uchun harakat."],
["Muxtoriyat","Davlat tarkibida o'zini o'zi boshqarish huquqi."],
["Referendum","Muhim masalalar bo'yicha xalq ovoz berishi."],
["Konstitutsiya","Davlatning asosiy qonuni."],
["Arxeologiya","Qazilma topilmalar orqali o'tmishni o'rganuvchi fan."]
];
function lug(){app.innerHTML=bk+`<h1>📘 Atamalar lug'ati</h1><input placeholder='🔍 Atama qidirish...' value="${qv(gq)}" oninput='gq=this.value;gl()'><div id='l'></div>`;gl();}
function gl(){const q=nz(gq.trim());document.getElementById("l").innerHTML=GL.filter(g=>nz(g[0]+g[1]).includes(q)).sort((a,b)=>a[0].localeCompare(b[0])).map(g=>`<div class='card'><b class='tt'>${g[0]}</b><br>${g[1]}</div>`).join("")||"<div class='card'>Hech narsa topilmadi</div>";}
const PH=[
["Amir Temur","1336–1405","Sarkarda, hukmdor","Kesh (Shahrisabz) yaqinida tug'ilgan. 1370-yilda hokimiyatga chiqib, Samarqandni poytaxt qilgan va ulkan saltanat tuzgan. 1402-yilda Ankarada Boyazid I ni mag'lub etgan. 1405-yilda O'trorda vafot etgan."],
["Mirzo Ulug'bek","1394–1449","Hukmdor, astronom","Temurning nevarasi. Samarqandda rasadxona qurdirgan va Ziji jadidi Ko'ragoniy asarini yaratgan. 1449-yilda o'ldirilgan."],
["Alisher Navoiy","1441–1501","Shoir, davlat arbobi","Hirotda tug'ilgan. O'zbek adabiy tilining asoschisi, Xamsa va Muhokamat ul-lug'atayn muallifi."],
["Zahiriddin Bobur","1483–1530","Shoir, sarkarda","Andijonda tug'ilgan. 1526-yilda Panipat jangida g'alaba qozonib, Boburiylar saltanatiga asos solgan. Boburnoma muallifi."],
["Muhammad al-Xorazmiy","taxm. 780–850","Matematik, astronom","Xorazmda tug'ilgan, Bag'doddagi Bayt ul-Hikmada ishlagan. Algebra asoschisi, 'algoritm' atamasi uning nomidan kelib chiqqan."],
["Abu Ali ibn Sino","980–1037","Tabib, faylasuf","Buxoro yaqinidagi Afshonada tug'ilgan. 'Tib qonunlari' asari asrlar davomida Yevropada tibbiyot darsligi bo'lgan."],
["Abu Rayhon Beruniy","973–1048","Qomusiy olim","Kat (Xorazm) shahrida tug'ilgan. Astronomiya, geografiya, tarix va boshqa fanlarda asarlar yozgan, 'Hindiston' asari mashhur."],
["Abu Nasr Farobiy","873–950","Faylasuf","Forob (O'tror) yaqinida tug'ilgan. 'Ikkinchi muallim' (Aristoteldan keyin) laqabi bilan mashhur."],
["Imom Buxoriy","810–870","Muhaddis","Buxoroda tug'ilgan. 'Al-Jome as-sahih' hadislar to'plami muallifi."],
["Ahmad al-Farg'oniy","IX asr","Astronom","Farg'onadan chiqqan olim. Astronomiya bo'yicha asarlari Yevropada ham o'rganilgan."],
["Mahmud Qoshg'ariy","XI asr","Tilshunos","'Devonu lug'otit turk' — turkiy tillar lug'ati muallifi."],
["Ahmad Yassaviy","taxm. 1103–1166","Mutasavvuf shoir","Turkiston shahrida faoliyat yuritgan. Yassaviya tariqati asoschisi, 'Hikmat' she'rlari muallifi."],
["Najmiddin Kubro","1145–1221","Mutasavvuf","Xorazmlik shayx, Kubraviya tariqati asoschisi. Mo'g'ul bosqinida halok bo'lgan."],
["Ismoil Somoniy","849–907","Hukmdor","Somoniylar davlatini mustahkamlagan, Buxoroni poytaxt qilgan. Maqbarasi Buxoroda."],
["Jaloliddin Manguberdi","1199–1231","Xorazmshoh, sarkarda","So'nggi Xorazmshoh. Mo'g'ullarga qarshi kurashgan, 1221-yil Parvon jangida g'alaba qozongan."],
["Chingizxon","taxm. 1162–1227","Mo'g'ul imperiyasi asoschisi","Mo'g'ul qabilalarini birlashtirib, ulkan imperiya tuzgan. 1219–1221-yillarda Movarounnahr va Xorazmni zabt etgan."],
["Iskandar Zulqarnayn","mil. avv. 356–323","Sarkarda","Makedoniya shohi. Ahmoniylarni mag'lub etib, mil. avv. 329–327-yillarda Sug'diyonaga yurish qilgan."],
["Spitamen","mil. avv. ?–328","Sug'd sarkardasi","Iskandarga qarshi sug'dlar qo'zg'olonini boshqargan."],
["Tomiris","mil. avv. VI asr","Massaget malikasi","Qadimiy rivoyatlarga ko'ra Ahmoniy Kir II ni mag'lub etgan massagetlar malikasi."],
["Mahmudxo'ja Behbudiy","1875–1919","Jadid, dramaturg","'Padarkush' dramasi muallifi, jadidchilik yetakchilaridan biri."],
["Abdulla Avloniy","1878–1934","Jadid, pedagog","'Turkiy guliston yohud axloq' asari muallifi, yangi usul maktablari tarafdori."],
["Abdulla Qodiriy","1894–1938","Yozuvchi","O'zbek romanchiligi asoschisi, 'O'tkan kunlar' muallifi."],
["Abdulrauf Fitrat","1886–1938","Olim, jadid","Adabiyotshunos va jamoat arbobi. Turli sohalarda asarlar yozgan."],
["Cho'lpon","1897–1938","Shoir","Abdulhamid Sulaymon o'g'li, o'zbek jadid shoiri va yozuvchisi."],
["Islom Karimov","1938–2016","Birinchi Prezident","1991–2016-yillarda O'zbekiston Prezidenti bo'lgan."],
["Shavkat Mirziyoyev","1957-yilda tug'ilgan","Prezident","2016-yildan O'zbekiston Prezidenti."]
];
function shx(){app.innerHTML=bk+`<h1>👤 Shaxslar katalogi</h1><input placeholder='🔍 Ism qidirish...' value="${qv(pq)}" oninput='pq=this.value;pl()'><div id='l'></div>`;pl();}
function pl(){const q=nz(pq.trim());document.getElementById("l").innerHTML=PH.map((p,i)=>({p,i})).filter(o=>nz(o.p[0]+o.p[2]).includes(q)).map(o=>`<div class='card item' onclick='shd(${o.i})'><div><b class='tt'>${o.p[0]}</b><br><small>${o.p[1]} • ${o.p[2]}</small></div><span>›</span></div>`).join("")||"<div class='card'>Hech narsa topilmadi</div>";}
function shd(i){const p=PH[i];app.innerHTML=`<button class='back' onclick='shx()'>← Katalog</button><h1>${p[0]}</h1><div class='card'>📅 <b>${p[1]}</b><br>🎖 <b>${p[2]}</b></div><div class='card' style='font-size:18px;line-height:1.5'>${p[3]}</div>`;window.scrollTo(0,0);}
function home(){clearInterval(ex.iv);const r=F[Math.floor(Math.random()*F.length)];
const g="display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;min-height:96px;font-size:16px;text-align:center";
const k=(c,f,e,t)=>`<button class='btn ${c}' style='${g}' onclick='${f}()'><span style='font-size:28px'>${e}</span>${t}</button>`;
app.innerHTML=`<h1>📜 Tarix Testlari</h1><div class='card'><b>💡 Kundalik fakt: ${r.t}</b><p>${r.x}</p></div><div style='display:grid;grid-template-columns:1fr 1fr;gap:10px'>`
+k("o","quiz","▶","Test")+k("p","cert","🎓","Sertifikat")+k("g","tf","✅❌","Ha yoki Yo'q")+k("b","facts","📚","Ma'lumotlar")
+k("b","books","📖","Darsliklar")+k("p","stats","📊","Bilim tahlili")+k("o","dyn","🏛️","Sulolalar")+k("g","cmp","👑","Taqqoslash")
+k("r","jang","⚔️","Janglar")+k("b","lug","📘","Atamalar")+k("p","shx","👤","Shaxslar")+k("g","ai","🤖","Tarixchi AI")
+`</div><div class='card' style='margin-top:12px'>🏆 Rekord: Test ${bg('bq')}/10 • Ha/Yo'q ${bg('bt')}/10 • Imtihon ${bg('bc')}%</div>`;}
home();
