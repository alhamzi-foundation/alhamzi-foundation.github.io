(function(){
/* هنا منشوراتك: زيد أو عدّل براحتك */
var POSTS=[
{tag:'منشور',title:'عترة آل البيت',text:'﴿إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا﴾'},
{tag:'حديث الثقلين',title:'كتاب الله وعترتي',text:'«إني تارك فيكم ما إن تمسكتم به لن تضلوا بعدي: كتاب الله، وعترتي أهل بيتي»'},
{tag:'مكانتهم',title:'معدن الهداية',text:'محبة آل البيت وموالاتهم والاقتداء بسيرتهم في العلم والزهد والشجاعة والعدل، باب من أبواب القرب إلى الله.'},
{tag:'من سيرتهم',title:'قيم خالدة',text:'الصدق، والوفاء، ونصرة المظلوم، وإغاثة المحتاج، والثبات على المبدأ.'}
];

var css=document.createElement('style');
css.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;700;900&display=swap');
#etraBtn{position:fixed;bottom:200px;right:18px;z-index:99999;padding:11px 16px;border-radius:999px;border:2px solid #c9a227;background:#0b3d2e;color:#fff;font-size:16px;font-family:Cairo,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)}
#etraWin{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.72);display:none;align-items:center;justify-content:center;padding:14px}
#etraBox{width:100%;max-width:640px;border-radius:24px;overflow:hidden;border:3px solid #c9a227;background:linear-gradient(160deg,#0b3d2e,#06231b 65%,#123f30);color:#fff;box-shadow:0 20px 50px rgba(0,0,0,.5);font-family:Cairo,sans-serif}
#etraHead{text-align:center;padding:18px 16px 4px}
#etraHead .name{font-family:Amiri,serif;font-size:30px;font-weight:700;color:#e8c85a;line-height:1.4}
#etraHead .line{width:110px;height:3px;background:#c9a227;border-radius:99px;margin:8px auto}
#etraSlide{min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:22px 30px;transition:opacity .45s,transform .45s}
#etraSlide.hide{opacity:0;transform:translateY(14px)}
#etraTag{background:rgba(201,162,39,.18);border:1px solid #c9a227;color:#e8c85a;padding:4px 16px;border-radius:999px;font-size:14px;font-weight:700}
#etraTitle{font-family:Amiri,serif;font-size:34px;font-weight:700;margin:16px 0 8px;line-height:1.5}
#etraText{font-family:Amiri,serif;font-size:22px;line-height:2;color:#f4ecd2;max-width:520px}
#etraNav{display:flex;align-items:center;justify-content:space-between;padding:14px 18px 20px}
#etraNav button{width:46px;height:46px;border-radius:50%;border:2px solid #c9a227;background:transparent;color:#e8c85a;font-size:22px}
#etraDots{display:flex;gap:8px}
#etraDots span{width:10px;height:10px;border-radius:99px;background:rgba(255,255,255,.35);transition:.3s}
#etraDots span.on{width:28px;background:#c9a227}
#etraClose{display:block;margin:0 auto 18px;padding:9px 36px;border:0;border-radius:999px;background:#c9a227;color:#0b3d2e;font-size:16px;font-weight:900;font-family:Cairo,sans-serif}
`;
document.head.appendChild(css);

var btn=document.createElement('button');
btn.id='etraBtn';btn.textContent='عترة آل البيت';
document.body.appendChild(btn);

var win=document.createElement('div');
win.id='etraWin';
win.innerHTML=`
<div id="etraBox">
<div id="etraHead"><div class="name">عترة آل البيت</div><div class="line"></div></div>
<div id="etraSlide"><div id="etraTag"></div><div id="etraTitle"></div><div id="etraText"></div></div>
<div id="etraNav"><button id="etraPrev">›</button><div id="etraDots"></div><button id="etraNext">‹</button></div>
<button id="etraClose">إغلاق</button>
</div>`;
document.body.appendChild(win);

var i=0,timer=null;
var dots=document.getElementById('etraDots');
POSTS.forEach(function(){dots
