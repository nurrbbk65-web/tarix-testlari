(function(){
var scr="home",armed=false;
var P={quiz:"home",cert:"home",tf:"home",facts:"home",books:"home",stats:"home",ai:"home",lesson:"books",dyn:"home",dd:"dyn",cmp:"home",jang:"home",jd:"jang",lug:"home",shx:"home",shd:"shx",det:"facts",qn:"quiz",tn:"home",exq:"cert",exend:"cert"};
Object.keys(P).concat(["home"]).forEach(function(n){
var f=window[n];
window[n]=function(){scr=n;return f.apply(this,arguments);};
});
function toast(t){var d=document.createElement("div");
d.textContent=t;
d.style.cssText="position:fixed;bottom:60px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.8);color:#fff;padding:10px 18px;border-radius:20px;z-index:99;font-size:15px";
document.body.appendChild(d);setTimeout(function(){d.remove();},1800);}
function back(){
if(scr!=="home"){window[P[scr]]();return;}
var A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
if(armed){if(A)A.exitApp();return;}
armed=true;toast("Chiqish uchun yana bir marta bosing");
setTimeout(function(){armed=false;},2000);}
var A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
if(A&&A.addListener)A.addListener("backButton",back);
})();
