(function(){
var NAME='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي';
var BASE='https://raw.githack.com/alhamzi-foundation/alhamzi-foundation.github.io/main/slide-1448.';

/* المصحح الإملائي */
var FIX={'انشاء الله':'إن شاء الله','هاذا':'هذا','هاذه':'هذه','لاكن':'لكن','اللذي':'الذي','اللتي':'التي','الحمدلله':'الحمد لله','باذن الله':'بإذن الله','ذالك':'ذلك','هاؤلاء':'هؤلاء','شئ':'شيء','مسؤل':'مسؤول','ابناء':'أبناء','الاخبار':'الأخبار','الاعلان':'الإعلان','الادارة':'الإدارة','الى':'إلى','الا':'إلا','اذا':'إذا','ايضا':'أيضًا','جدا':'جدًا','ابدا':'أبدًا','دائما':'دائمًا','حاليا':'حاليًا','رسميا':'رسميًا','المؤسسه':'المؤسسة'};
function spell(t){
 Object.keys(FIX).forEach(function(k){t=t.replace(new RegExp('(^|\\s)'+k+'(?=\\s|[.,،؛:!?؟]|$)','g'),'$1'+FIX[k]);});
 return t.replace(/\s+/g,' ').replace(/\s+([.,،؛:!?؟])/g,'$1')
 .replace(/([.,،؛:])([^\s\d])/g,'$1 $2').replace(/([!?؟])([^\s])/g,'$1 $2')
 .replace(/\.{3,}/g,'…').replace(/"([^"]+)"/g,'«$1»').trim();
}
/* منسق الأخبار التلقائي */
function article(title,meta,text){
 var lines=text.split(/\n+/).map(spell).filter(Boolean);
 var h='<h2>'+spell(title)+'</h2><div class="meta">وكالة أخبار المؤسسة | '+spell(meta)+'</div>';
 lines.forEach(function(p,i){
  if(p.length<70&&!/[.،؛]$/.test(p)&&i>0)h+='<h3>'+p+'</h3>';
  else if(/^(رحمك الله|سلام عليك)/.test(p))h+='<p class="last">'+p+'</p>';
  else h+='<p'+(i===0?' class="first"':'')+'>'+p+'</p>';
 });
 return h;
}
/* الخطوط والتنسيق: كل العناوين والأسماء البارزة سطر واحد */
var st=document.createElement('style');
st.textContent="@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&family=Noto+Naskh+Arabic:wght@500;700&display=swap');.loader-name span,.foundation-name span,.intro h1 span{white-space:nowrap!important;font-size:clamp(15px,4.4vw,38px)!important}.slide-name span{white-space:nowrap!important;font-size:clamp(14px,4.2vw,34px)!important}h1,h2,h3,.foundation-name,.loader-name,.slide-name{white-space:nowrap!important}.newsWin{position:fixed;inset:0;z-index:10003;background:#e9ecea;display:none;overflow:auto}.newsPaper{max-width:900px;margin:0 auto;background:#fff;color:#111;box-shadow:0 0 40px rgba(0,0,0,.25);font-family:'Noto Naskh Arabic',serif}.mast{background:#043927;color:#fff;text-align:center;padding:20px 12px 14px}.mast .ag{font-family:'Cairo';font-weight:900;font-size:clamp(24px,6vw,40px);white-space:nowrap}.mast .nm{white-space:nowrap;font-size:clamp(11px,3.1vw,17px);color:#d4af37;font-weight:700;margin-top:4px}.breaking{background:#c8102e;color:#fff;font-family:'Cairo';font-weight:900;padding:8px 16px;white-space:nowrap;font-size:clamp(12px,3.9vw,16px);overflow:hidden}.breaking b{background:#fff;color:#c8102e;border-radius:4px;padding:1px 10px;margin-left:8px}.art{padding:24px 22px 40px}.art h2{font-family:'Cairo';font-weight:900;color:#0b0b0b!important;font-size:clamp(20px,6.4vw,52px);line-height:1.35;margin:0 0 10px;text-align:right;white-space:nowrap}.art h2:after{display:none}.meta{font-family:'Cairo';font-size:14px;color:#666;border-top:3px solid #c8102e;border-bottom:1px solid #ddd;padding:9px 0;margin-bottom:20px}.art h3{font-family:'Cairo';font-weight:900;color:#043927;font-size:clamp(17px,5.6vw,38px);margin:36px 0 8px;border-right:6px solid #c8102e;padding-right:12px;white-space:nowrap}.art p{text-align:justify;line-height:2.05;font-size:20px;margin:0 0 16px}.art p.first{font-size:22px;font-weight:700}.art .last{text-align:center;color:#043927;font-weight:700}.newsClose{position:sticky;top:10px;display:block;margin:12px auto 0;background:#c8102e;color:#fff;border:none;border-radius:999px;padding:9px 30px;font-family:'Cairo';font-weight:900;cursor:pointer;z-index:2}";
document.head.appendChild(st);
document.querySelectorAll('.loader-name,.foundation-name,.intro h1,.slide-name').forEach(function(e){e.innerHTML='<span>'+NAME+'</span>';});
document.querySelectorAll('#news p,#news h3,.news-card p').forEach(function(e){if(!e.children.length)e.textContent=spell(e.textContent);});

/* الصورة شريحة حقيقية بالتمرير الأصلي، بدون transform */
(function(){
 var slider=document.getElementById('cardSlider');if(!slider)return;
 var slides=slider.querySelectorAll('.slide-card');if(!slides.length)return;
 var clone=slides[slides.length-1].cloneNode(true);clone.id='slide1448';
 var exts=['jpg','jpeg','png','webp'],ei=0,img=clone.querySelector('img');
 if(img){img.removeAttribute('srcset');
  img.onerror=function(){ei++;if(ei<exts.length)img.src=BASE+exts[ei];};
  img.src=BASE+exts[0];
  img.style.cssText='width:100%;height:100%;object-fit:cover;display:block';
  img.onclick=function(){if(window.openImg)openImg(img.src);};}
 clone.querySelectorAll('.slide-name,.slide-caption,.caption').forEach(function(e){e.remove();});
 var track=slides[0].parentElement;track.appendChild(clone);
 track.style.transform='none';
 slides=slider.querySelectorAll('.slide-card');
 var total=slides.length,cur=0,dots=document.getElementById('sliderDots');
 if(dots){dots.innerHTML='';slides.forEach(function(_,i){
  var b=document.createElement('button');b.onclick=function(){go(i);};dots.appendChild(b);});}
 function go(i){cur=(i%total+total)%total;
  track.style.transform='none';
  slider.scrollTo({left:slides[cur].offsetLeft-slider.offsetLeft,behavior:'smooth'});
  if(dots)dots.querySelectorAll('button').forEach(function(b,j){b.classList.toggle('active',j===cur);});}
 window.goSlide=go;window.moveSlide=function(d){go(cur+d);};
 window.nextSlide=function(){go(cur+1);};window.prevSlide=function(){go(cur-1);};
 var p=document.getElementById('slidePrev'),n=document.getElementById('slideNext');
 if(p)p.onclick=function(){go(cur-1);};
 if(n)n.onclick=function(){go(cur+1);};
 go(0);setInterval(function(){go(cur+1);},4500);
})();

/* المقالات */
var A1=`ثمة رجال يمرون في الدنيا مرور العابرين ، وثمة رجال إذا مروا تركوا في الأرض أثرًا ، وفي القلوب نارًا لا تنطفئ ، وفي التاريخ صفحة لا تطوى . وكان شهيدنا من أولئك الذين لا تقاس أعمارهم بالسنين ، بل بما قدموا فيها لله .
ما كان ثباته ثبات من لم يعرف الخوف ، بل ثبات من عرف الخوف حق معرفته ، ثم نظر إليه ، وابتسم ، وتقدم . فالشجاعة ليست أن لا ترتجف اليد ، الشجاعة أن ترتجف اليد وهي ممسكة بالزناد لا تتركه ، وأن يخفق القلب وهو ثابت في موضعه لا يزحزحه وابل ولا تهديد .
كان إذا ادلهمت الخطوب تقدم حيث يتأخر الناس ، وإذا اشتد الوطيس كان أول من يرى وآخر من يفقد . ما عرف للتراجع طريقًا ، ولا للمساومة بابًا ، ولا جعل لروحه ثمنًا يفاوض عليه . كانت روحه عنده أمانة لله ، فإذا حان وقت رد الأمانة ردها كاملة غير منقوصة ، راضيًا مطمئنًا ، كمن يسلم وديعة إلى صاحبها .
تضحياته لم تكن لحظة واحدة في ميدان ، بل كانت عمرًا كاملًا يبذل قطعة قطعة : بذل راحته فما ذاقها ، وبذل أهله ففارقهم وهو أحوج ما يكون إليهم ، وبذل شبابه فما عاش لنفسه يومًا ، حتى إذا لم يبق عنده ما يبذله ، بذل الدم ، فكان الدم آخر ما في جعبته وأغلاه .
وما أجمل مسيرته الى الله ! مسيرة ما التوت بها الطرق ، ولا غرتها الدنيا بزخرفها ، ولا أوقفتها المناصب عند حدها . كان يمشي الى الله مشي من يعرف الطريق ويعرف النهاية ، فكل خطوة عنده عبادة ، وكل تعب قربة ، وكل جرح وسام . عاش لله ، فما كان لأحد عليه منة ، ومات في سبيل الله ، فما كان لأحد عليه دين .
يا شهيدنا ، لقد علمتنا أن الرجولة ليست صوتًا عاليًا ، بل موقفًا ثابتًا حين تتهاوى المواقف . وعلمتنا أن الإقدام ليس تهورًا ، بل يقينًا بأن ما عند الله خير وأبقى . وعلمتنا أن من صدق الله صدقه الله ، فصدقته ، فأكرمك ، فرفعك الى مقام لا يناله الا الصادقون .
سلام عليك يوم ولدت ، ويوم جاهدت ، ويوم استشهدت ، ويوم تبعث حيًا . وسلام على خطاك التي ما زالت تهدي السائرين ، وعلى دمك الذي ما زال يروي الأرض عزة وكرامة .
رحمك الله رحمة الأبرار ، وأسكنك الفردوس الأعلى مع النبيين والصديقين والشهداء والصالحين ، وحسن أولئك رفيقًا .`;
var A2=`أربعون يومًا مرت ، وما مر الغياب . أربعون يومًا ، وكل يوم منها يسألنا : كيف يرحل من كان حضوره وطنًا ، وصوته أمانًا ، ووقفته عزًا لا ينكسر ؟
لم يكن الشهيد العميد عبد المجيد خالد هاشم محمد الحمزي رجلًا عابرًا في زمن عابر ، كان موقفًا يمشي على قدمين ، ووفاء لا يعرف المساومة ، وتضحية لا تنتظر مقابلًا ولا تصفيقًا .
بعض الرجال اذا غابوا ، غاب جسد وبقي أثر . أما هو ، فاذا ذكر اسمه حضرت الهيبة ، واذا ذكرت سيرته انحنى الكلام خجلًا ، لأن الكلمات مهما عظمت ، تصغر أمام رجل أعطى عمره كاملًا ولم يبخل بقطرة من دمه .
الوفاء عنده لم يكن شعارًا يقال ، كان عهدًا يصان . والتضحية عنده لم تكن لحظة حماس ، كانت حياة كاملة عاشها ثابتًا ، حتى ختمها بما يليق بالعظماء : شهادة ترفع الرأس ، وتبقي الاسم حيًا ما بقيت الذاكرة .
في ذكرى الأربعين ، لا نبكيك ضعفًا ، بل نقف لك إجلالًا . نقولها بملء الفخر : رحلت جسدًا ، وبقيت مدرسة في الوفاء ، وعنوانًا للتضحية ، واسمًا اذا مر على القلوب أيقظ فيها معنى الرجولة والثبات .
سلام عليك يوم ولدت ، ويوم وقفت موقف الرجال ، ويوم ارتقيت شهيدًا ، ويوم تبعث حيًا . وسلام على روحك الطاهرة ، ما تعاقب الليل والنهار ، وما بقي فينا قلب يعرف معنى الوفاء .
رحمك الله يا شهيدنا ، وجعل ذكراك نورًا لا ينطفئ ، وسيرتك عهدًا لا ينسى .`;

var win=document.createElement('div');win.className='newsWin';win.id='newsWin';
win.innerHTML='<div class="newsPaper">'
+'<div class="mast"><div class="ag">وكالة أخبار المؤسسة</div><div class="nm">'+NAME+'</div></div>'
+'<div class="breaking"><b>عاجل</b> كلمة المؤسسة في حق الشهيد العميد عبد المجيد الحمزي</div>'
+'<button class="newsClose" onclick="document.getElementById(\'newsWin\').style.display=\'none\'">✕ إغلاق</button>'
+'<div class="art">'
+article('كلمة المؤسسة في حق الشهيد','خاص',A1)
+article('كلمة المؤسسة في ذكرى أربعينية الشهيد','كلمة وفاء في ذكرى أربعين الشهيد',A2)
+'<p class="last">مكتبة الشهيد العميد / عبد المجيد خالد هاشم الحمزي<br><a href="https://raw.githack.com/leadingyemenischools-commits/Alhamzi-library/main/library7.html?v=15">دخول المكتبة</a></p>'
+'</div></div>';
document.body.appendChild(win);
document.querySelectorAll('a[href="#news"]').forEach(function(a){
 a.addEventListener('click',function(e){e.preventDefault();win.style.display='block';win.scrollTop=0;});
});
window.publishNews=function(title,text){
 win.querySelector('.art').innerHTML=article(title,'خاص',text);
 win.style.display='block';win.scrollTop=0;
};
})();
