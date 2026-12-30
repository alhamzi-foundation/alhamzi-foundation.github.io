(function(){
var SITE='مؤسسة الشهيد العميد عبد المجيد الحمزي الاجتماعية التنموية';
var DESC='الموقع الرسمي للمؤسسة: أخبار وأنشطة ومشاريع اجتماعية وتنموية';

/* أيقونة الموقع ولون شريط المتصفح */
var icon=document.createElement('link');icon.rel='icon';
icon.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#c9a227"/><text x="50" y="66" font-size="52" text-anchor="middle">ح</text></svg>');
document.head.appendChild(icon);
var theme=document.createElement('meta');theme.name='theme-color';theme.content='#c9a227';
document.head.appendChild(theme);

/* بيانات جوجل وصورة المشاركة */
[['description',DESC],['og:title',SITE],['og:description',DESC],['og:type','website'],['og:url',location.href]].forEach(function(p){
var m=document.createElement('meta');
if(p[0].indexOf('og:')==0)m.setAttribute('property',p[0]);else m.name=p[0];
m.content=p[1];document.head.appendChild(m);
});
var ld=document.createElement('script');ld.type='application/ld+json';
ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'NGO',name:SITE,description:DESC,url:location.href});
document.head.appendChild(ld);

/* تنبيه انقطاع النت ورجوعه */
function netToast(t){
var d=document.createElement('div');d.textContent=t;
d.style.cssText='position:fixed;bottom:82px;left:50%;transform:translateX(-50%);background:#111;color:#f5ecd2;padding:9px 18px;border-radius:99px;z-index:99998;font-size:14px;white-space:nowrap';
document.body.appendChild(d);setTimeout(function(){d.remove();},3000);
}
addEventListener('offline',function(){netToast('انقطع النت، أنت تشوف النسخة المحفوظة');});
addEventListener('online',function(){netToast('رجع النت 🌿');});

/* حفظ تلقائي للنماذج */
document.querySelectorAll('input,textarea').forEach(function(f,i){
var k='fxForm'+i;
if(localStorage.getItem(k))f.value=localStorage.getItem(k);
f.addEventListener('input',function(){localStorage.setItem(k,f.value);});
});

/* لوحة متابعة سرية: افتح الموقع وزيد آخر الرابط ?admin=1 */
if(location.search.includes('admin=1')){
var p=document.createElement('div');
p.style.cssText='position:fixed;inset:40px 16px;background:#fff;color:#111;z-index:100003;border:2px solid #c9a227;border-radius:16px;padding:18px;overflow:auto;font-size:15px;line-height:2';
p.innerHTML='<b>لوحة المتابعة</b><br>زياراتك من هذا الجوال: '+(localStorage.getItem('fxVisits')||0)
+'<br>القسم المحفوظ: '+(localStorage.getItem('fxFavTitle')||'لا يوجد')
+'<br>روابط الصفحة: '+document.querySelectorAll('a').length
+'<br>صور الصفحة: '+document.querySelectorAll('img').length
+'<br><button onclick="this.parentNode.remove()" style="padding:10px 22px;border:0;border-radius:9px;background:#c9a227;font-size:15px">إغلاق</button>';
document.body.appendChild(p);
}

/* إضافات داخل قائمة ✨ */
var t=setInterval(function(){
var menu=document.getElementById('fxMenu');
if(!menu)return;
clearInterval(t);
function addBtn(text){
var b=document.createElement('button');b.textContent=text;
menu.insertBefore(b,document.getElementById('fxInfo'));return b;
}
function curSection(){
var secs=[].slice.call(document.querySelectorAll('section'));
var mid=innerHeight/2,best=secs[0],bd=1e9;
secs.forEach(function(s){
var d=Math.abs(s.getBoundingClientRect().top-mid);
if(d<bd){bd=d;best=s;}
});
return best;
}

/* التاريخ الهجري والميلادي */
var info=document.createElement('div');
info.style.cssText='font-size:13px;text-align:center;padding:6px;color:#555;line-height:1.9';
try{
info.innerHTML=new Intl.DateTimeFormat('ar-SA-u-ca-islamic',{dateStyle:'full'}).format(new Date())
+'<br>'+new Intl.DateTimeFormat('ar',{dateStyle:'full'}).format(new Date());
}catch(e){info.textContent=new Date().toLocaleDateString('ar');}
menu.appendChild(info);

/* الذهاب لقسم بالاسم */
var goSec=addBtn('🧭 أقسام الموقع');
goSec.onclick=function(){
var secs=[].slice.call(document.querySelectorAll('section'));
var names=secs.map(function(s,i){
var h=s.querySelector('h1,h2,h3');
return (i+1)+'. '+(h?h.textContent.trim().slice(0,35):'قسم '+(i+1));
});
var n=prompt('اكتب رقم القسم:\n'+names.join('\n'));
if(n&&secs[+n-1])secs[+n-1].scrollIntoView({behavior:'smooth'});
};

/* طباعة أو حفظ PDF للقسم الحالي */
var pr=addBtn('🖨 طباعة / حفظ PDF');
pr.onclick=function(){
var s=curSection();
var w=open('','_blank');
w.document.write('<html dir="rtl"><head><title>'+SITE+'</title></head><body style="font-family:sans-serif;line-height:2;padding:20px">'+(s?s.innerHTML:document.body.innerHTML)+'</body></html>');
w.document.close();w.print();
};

/* تباعد الحروف لراحة النظر */
var sp=addBtn('↔ تباعد الحروف');
var spOn=false;
sp.onclick=function(){
spOn=!spOn;
document.body.style.letterSpacing=spOn?'1px':'';
document.body.style.wordSpacing=spOn?'3px':'';
document.body.style.lineHeight=spOn?'2.1':'';
};

/* ترجمة لغات ثانية */
var langs=[['en','English'],['fr','Français'],['ur','اردو'],['tr','Türkçe']],li=0;
var tr=addBtn('🌐 ترجمة: English');
tr.onclick=function(){
location.href='https://translate.google.com/translate?sl=ar&tl='+langs[li][0]+'&u='+encodeURIComponent(location.href);
};
tr.oncontextmenu=function(e){
e.preventDefault();li=(li+1)%langs.length;
tr.textContent='🌐 ترجمة: '+langs[li][1]+' (اضغط مطولاً للتبديل)';
};

/* فحص الروابط الخربانة */
var chk=addBtn('🔗 فحص الروابط');
chk.onclick=function(){
var links=[].slice.call(document.querySelectorAll('a[href]'))
.filter(function(a){return a.href.startsWith('http');});
alert('عدد الروابط: '+links.length+'\nجاري الفحص...');
var bad=0,done=0;
links.forEach(function(a){
fetch(a.href,{method:'HEAD',mode:'no-cors'})
.catch(function(){bad++;})
.finally(function(){if(++done==links.length)alert(bad?'روابط ما ردت: '+bad:'كل الروابط ردت ✓');});
});
if(!links.length)alert('ما فيه روابط خارجية');
};
},300);
setTimeout(function(){clearInterval(t);},8000);
})();
