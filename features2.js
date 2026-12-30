(function(){
var css=document.createElement('style');
css.textContent=`
#fxBtn{position:fixed;bottom:18px;right:18px;z-index:99999;width:52px;height:52px;border-radius:50%;border:2px solid #111;background:#c9a227;color:#111;font-size:22px;box-shadow:0 4px 14px rgba(0,0,0,.35)}
#fxMenu{position:fixed;bottom:80px;right:18px;z-index:99999;background:#fff;color:#111;border:1px solid #c9a227;border-radius:14px;padding:10px;display:none;width:225px;max-height:70vh;overflow:auto;box-shadow:0 8px 24px rgba(0,0,0,.3)}
#fxMenu button{display:block;width:100%;margin:5px 0;padding:10px;border:0;border-radius:9px;background:#f5ecd2;font-size:15px;font-family:inherit}
#fxInfo{font-size:13px;text-align:center;padding:6px;color:#555}
#fxSearch{position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:100001;display:none;padding:70px 16px}
#fxSearch input{width:100%;padding:14px;font-size:17px;border-radius:12px;border:2px solid #c9a227;box-sizing:border-box}
#fxResults{background:#fff;border-radius:12px;margin-top:10px;max-height:55vh;overflow:auto}
#fxResults div{padding:12px;border-bottom:1px solid #eee;cursor:pointer}
.fxMark{background:#ffe58a!important;color:#000!important}
`;
document.head.appendChild(css);

var l=document.createElement('link');l.rel='stylesheet';l.href='nav-fix.css?v='+Date.now();document.head.appendChild(l);

var visits=+(localStorage.getItem('fxVisits')||0)+1;
localStorage.setItem('fxVisits',visits);
addEventListener('scroll',function(){localStorage.setItem('fxPos',scrollY);},{passive:true});

var btn=document.createElement('button');btn.id='fxBtn';btn.textContent='✨';
var menu=document.createElement('div');menu.id='fxMenu';
menu.innerHTML=
'<button id="fxGoSearch">🔍 بحث في الموقع</button>'+
'<button id="fxBig">A+ تكبير الخط</button>'+
'<button id="fxSmall">A- تصغير الخط</button>'+
'<button id="fxSpeak">🔊 قراءة صوتية</button>'+
'<button id="fxStopSpeak">⏹ إيقاف الصوت</button>'+
'<button id="fxBackPos">↩ الرجوع لمكاني السابق</button>'+
'<button id="fxEN">🌐 English / عربي</button>'+
'<button id="fxInstall">📱 تثبيت كتطبيق</button>'+
'<button id="fxShare">↗ مشاركة الموقع</button>'+
'<button id="fxCopy">⧉ نسخ الرابط</button>'+
'<button id="fxTop">↑ الرجوع لفوق</button>'+
'<div id="fxInfo">زياراتك للموقع: '+visits+'</div>';
document.body.appendChild(btn);document.body.appendChild(menu);
btn.onclick=function(){menu.style.display=menu.style.display=='block'?'none':'block';};

var size=100;
document.getElementById('fxBig').onclick=function(){size+=10;document.body.style.fontSize=size+'%';};
document.getElementById('fxSmall').onclick=function(){size-=10;document.body.style.fontSize=size+'%';};
document.getElementById('fxTop').onclick=function(){scrollTo({top:0,behavior:'smooth'});};
document.getElementById('fxCopy').onclick=function(){navigator.clipboard.writeText(location.href);alert('تم نسخ الرابط');};
document.getElementById('fxShare').onclick=function(){
if(navigator.share){navigator.share({title:document.title,url:location.href});}
else{window.open('https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href));}
};
document.getElementById('fxSpeak').onclick=function(){
var sel=getSelection().toString().trim();
var text=sel||document.querySelector('section')?.innerText||document.body.innerText;
var u=new SpeechSynthesisUtterance(text.slice(0,1200));
u.lang='ar-SA';u.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(u);
};
document.getElementById('fxStopSpeak').onclick=function(){speechSynthesis.cancel();};
document.getElementById('fxBackPos').onclick=function(){scrollTo({top:+(localStorage.getItem('fxPos')||0),behavior:'smooth'});};
document.getElementById('fxEN').onclick=function(){
location.href='https://translate.google.com/translate?sl=ar&tl=en&u='+encodeURIComponent(location.href);
};
var installEvent=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvent=e;});
document.getElementById('fxInstall').onclick=function(){
if(installEvent){installEvent.prompt();}
else{alert('من قائمة المتصفح اختر: إضافة إلى الشاشة الرئيسية');}
};

var box=document.createElement('div');box.id='fxSearch';
box.innerHTML='<input id="fxInput" placeholder="اكتب كلمة للبحث..."><div id="fxResults"></div>';
document.body.appendChild(box);
document.getElementById('fxGoSearch').onclick=function(){box.style.display='block';document.getElementById('fxInput').focus();};
box.onclick=function(e){if(e.target==box)box.style.display='none';};
document.getElementById('fxInput').oninput=function(){
var q=this.value.trim(),out=document.getElementById('fxResults');out.innerHTML='';
if(q.length<2)return;
document.querySelectorAll('section,h1,h2,h3,p,li').forEach(function(el){
if(el.textContent.includes(q)&&out.children.length<12){
var d=document.createElement('div');d.textContent=el.textContent.trim().slice(0,90);
d.onclick=function(){box.style.display='none';el.scrollIntoView({behavior:'smooth'});el.classList.add('fxMark');setTimeout(function(){el.classList.remove('fxMark');},2500);};
out.appendChild(d);
}});
if(!out.children.length)out.innerHTML='<div>لا توجد نتائج</div>';
};

/* رفع الإشعارات جنب قراءة */
function findBtn(t){
var e=[].slice.call(document.querySelectorAll('body *'))
.filter(function(x){
return x.textContent.includes(t)
&&x.textContent.trim().length<20
&&!x.closest('#fxMenu');
})
.sort(function(a,b){return a.textContent.length-b.textContent.length;})[0];
return e?(e.closest('button,a')||e):null;
}
var read=findBtn('قراءة'),notif=findBtn('الإشعارات'),share=findBtn('مشاركة');
if(read&&notif&&read!==notif){
read.parentNode.insertBefore(notif,read.nextSibling);
[share,read,notif].forEach(function(e){
if(e){e.style.fontSize='14px';e.style.padding='7px 12px';e.style.whiteSpace='nowrap';}
});
var row=read.parentNode;
row.style.display='flex';row.style.flexWrap='nowrap';row.style.gap='6px';row.style.alignItems='center';row.style.justifyContent='center';
}

/* تصغير خط الشريط الذهبي لوسط بس */
var gold=[].slice.call(document.querySelectorAll('body *'))
.filter(function(e){
return (e.textContent.includes('الاجتماعية')||e.textContent.includes('التنموية'))
&&e.textContent.trim().length<120;
})
.sort(function(a,b){return a.textContent.length-b.textContent.length;})[0];
if(gold){
var bar=gold;
while(bar.parentElement&&bar.parentElement.textContent.trim().length<160){
bar=bar.parentElement;
}
[].slice.call(bar.querySelectorAll('*')).concat([bar]).forEach(function(e){
e.style.fontSize='15px';
});
}
})();
var seoScript=document.createElement('script');
seoScript.src='seo.js?v=1';
document.head.appendChild(seoScript);
(function(){
function fixSearch(){
document.querySelectorAll('input').forEach(function(inp){
var p=(inp.placeholder||'')+(inp.type||'');
if(p.indexOf('بحث')>-1||p.indexOf('ابحث')>-1||inp.type=='search'){
inp.placeholder='بحث';
inp.style.width='105px';
inp.style.maxWidth='105px';
inp.style.minWidth='105px';
inp.style.height='42px';
inp.style.padding='0 12px';
inp.style.borderRadius='999px';
inp.style.fontSize='16px';
inp.style.textAlign='center';
inp.style.flex='0 0 105px';
inp.style.boxSizing='border-box';
if(inp.parentElement){
inp.parentElement.style.width='105px';
inp.parentElement.style.maxWidth='105px';
inp.parentElement.style.flex='0 0 105px';
}
}
});
}
fixSearch();
setInterval(fixSearch,1000);
})();
var etraScript=document.createElement('script');
etraScript.src='etra.js?v=1';
document.head.appendChild(etraScript);
