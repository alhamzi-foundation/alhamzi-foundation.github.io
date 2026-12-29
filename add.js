(function(){
var NAME='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي';
var IMG='https://rawcdn.githack.com/alhamzi-foundation/alhamzi-foundation.github.io/main/slide-1448.jpg';
var st=document.createElement('style');
st.textContent=".loader-name span,.foundation-name span,.intro h1 span{white-space:nowrap!important;font-size:clamp(15px,4.4vw,38px)!important}.slide-name span{white-space:nowrap!important;font-size:clamp(14px,4.2vw,34px)!important}.newsWin{position:fixed;inset:0;z-index:10003;background:rgba(0,0,0,.88);display:none;overflow:auto;padding:14px}.newsPaper{max-width:920px;margin:20px auto;background:#fffdf4;color:#14261b;border-top:8px solid #046a38;border-radius:6px;box-shadow:0 20px 60px #000;padding:28px 24px;font-family:'Cairo',Tahoma,sans-serif}.newsPaper .agency{text-align:center;color:#046a38;font-weight:900}.newsPaper h2{font-family:'Amiri',serif;color:#043927!important;font-size:clamp(28px,6vw,44px);line-height:1.5;margin:8px 0}.newsPaper h2:after{display:none}.newsPaper .date{text-align:center;color:#777;border-top:2px solid #d4af37;border-bottom:1px solid #ddd;padding:8px;margin-bottom:20px;font-weight:700}.newsPaper h3{font-family:'Amiri',serif;color:#046a38;font-size:29px;text-align:center;margin:28px 0 10px}.newsPaper p{text-align:justify;line-height:2.15;font-size:18px}.newsPaper .last{text-align:center;color:#046a38;font-weight:900}.newsClose{display:block;margin:0 auto 14px;background:#046a38;color:#fff;border:none;border-radius:999px;padding:10px 28px;font-family:'Cairo';font-weight:900;cursor:pointer}";
document.head.appendChild(st);
document.querySelectorAll('.loader-name,.foundation-name,.intro h1,.slide-name').forEach(function(e){e.innerHTML='<span>'+NAME+'</span>';});
var slider=document.getElementById('cardSlider');
if(slider && !document.getElementById('slide1448')){
 var d=document.createElement('div');d.className='slide-card';d.id='slide1448';
 d.innerHTML='<img class="cover" src="'+IMG+'" onclick="openImg(this.src)">';
 slider.insertBefore(d,document.getElementById('slidePrev'));
 var dots=document.getElementById('sliderDots');
 if(dots){var b=document.createElement('button');b.onclick=function(){if(window.goSlide)goSlide(slider.querySelectorAll('.slide-card').length-1);};dots.appendChild(b);}
}
var win=document.createElement('div');win.className='newsWin';win.id='newsWin';
win.innerHTML=`<div class="newsPaper">
<button class="newsClose" onclick="document.getElementById('newsWin').style.display='none'">✕ إغلاق</button>
<div class="agency">وكالة أخبار المؤسسة</div>
<h2>كلمة المؤسسة في حق الشهيد</h2>
<div class="date">مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي</div>
<p>ثمة رجالٌ يمرّون في الدنيا مرور العابرين، وثمة رجالٌ إذا مرّوا تركوا في الأرض أثرًا، وفي القلوب نارًا لا تنطفئ، وفي التاريخ صفحةً لا تُطوى. وكان شهيدنا من أولئك الذين لا تُقاس أعمارهم بالسنين، بل بما قدّموا فيها لله.</p>
<p>ما كان ثباته ثباتَ من لم يعرف الخوف، بل ثباتَ من عرف الخوف حقّ معرفته، ثم نظر إليه، وابتسم، وتقدّم. فالشجاعة ليست أن لا ترتجف اليد، الشجاعة أن ترتجف اليد وهي ممسكةٌ بالزناد لا تتركه، وأن يخفق القلب وهو ثابتٌ في موضعه لا يزحزحه وابلٌ ولا تهديد.</p>
<p>كان إذا ادلهمّت الخطوب تقدّم حيث يتأخر الناس، وإذا اشتدّ الوطيس كان أول من يُرى وآخر من يُفقد. ما عرف للتراجع طريقًا، ولا للمساومة بابًا، ولا جعل لروحه ثمنًا يُفاوض عليه. كانت روحه عنده أمانةً لله، فإذا حان وقت ردّ الأمانة ردّها كاملةً غير منقوصة، راضيًا مطمئنًا، كمن يسلّم وديعةً إلى صاحبها.</p>
<p>تضحياته لم تكن لحظةً واحدة في ميدان، بل كانت عمرًا كاملًا يُبذل قطعةً قطعة: بذل راحته فما ذاقها، وبذل أهله ففارقهم وهو أحوج ما يكون إليهم، وبذل شبابه فما عاش لنفسه يومًا، حتى إذا لم يبقَ عنده ما يبذله، بذل الدم، فكان الدم آخر ما في جعبته وأغلاه.</p>
<p>وما أجمل مسيرته إلى الله! مسيرةٌ ما التوت بها الطرق، ولا غرّتها الدنيا بزخرفها، ولا أوقفتها المناصب عند حدّها. كان يمشي إلى الله مشيَ من يعرف الطريق ويعرف النهاية، فكل خطوةٍ عنده عبادة، وكل تعبٍ قربة، وكل جرحٍ وسام. عاش لله، فما كان لأحدٍ عليه منّة، ومات في سبيل الله، فما كان لأحدٍ عليه دين.</p>
<p>يا شهيدنا، لقد علّمتنا أن الرجولة ليست صوتًا عاليًا، بل موقفًا ثابتًا حين تتهاوى المواقف. وعلّمتنا أن الإقدام ليس تهوّرًا، بل يقينًا بأن ما عند الله خيرٌ وأبقى. وعلّمتنا أن من صدق الله صدقه الله، فصدقته، فأكرمك، فرفعك إلى مقامٍ لا يناله إلا الصادقون.</p>
<p>سلامٌ عليك يوم وُلدت، ويوم جاهدت، ويوم استشهدت، ويوم تُبعث حيًّا. وسلامٌ على خطاك التي ما زالت تهدي السائرين، وعلى دمك الذي ما زال يروي الأرض عزّةً وكرامة.</p>
<p class="last">رحمك الله رحمة الأبرار، وأسكنك الفردوس الأعلى مع النبيين والصديقين والشهداء والصالحين، وحسن أولئك رفيقًا.</p>
<h3>كلمة المؤسسة في ذكرى أربعينية الشهيد</h3>
<div class="date">كلمة وفاء في ذكرى أربعين الشهيد</div>
<p>أربعون يومًا مرّت، وما مرّ الغياب. أربعون يومًا، وكل يومٍ منها يسألنا: كيف يرحل من كان حضوره وطنًا، وصوته أمانًا، ووقفته عزًّا لا ينكسر؟</p>
<p>لم يكن الشهيد العميد عبد المجيد خالد هاشم محمد الحمزي رجلًا عابرًا في زمنٍ عابر، كان موقفًا يمشي على قدمين، ووفاءً لا يعرف المساومة، وتضحيةً لا تنتظر مقابلًا ولا تصفيقًا.</p>
<p>بعض الرجال إذا غابوا، غاب جسدٌ وبقي أثر. أما هو، فإذا ذُكر اسمه حضرت الهيبة، وإذا ذُكرت سيرته انحنى الكلام خجلًا، لأن الكلمات مهما عظُمت، تصغر أمام رجلٍ أعطى عمره كاملًا ولم يبخل بقطرةٍ من دمه.</p>
<p>الوفاء عنده لم يكن شعارًا يُقال، كان عهدًا يُصان. والتضحية عنده لم تكن لحظة حماس، كانت حياةً كاملة عاشها ثابتًا، حتى ختمها بما يليق بالعظماء: شهادةً ترفع الرأس، وتُبقي الاسم حيًّا ما بقيت الذاكرة.</p>
<p>في ذكرى الأربعين، لا نبكيك ضعفًا، بل نقف لك إجلالًا. نقولها بملء الفخر: رحلتَ جسدًا، وبقيتَ مدرسةً في الوفاء، وعنوانًا للتضحية، واسمًا إذا مرّ على القلوب أيقظ فيها معنى الرجولة والثبات.</p>
<p>سلامٌ عليك يوم وُلدت، ويوم وقفتَ موقف الرجال، ويوم ارتقيتَ شهيدًا، ويوم تُبعث حيًّا. وسلامٌ على روحك الطاهرة، ما تعاقب الليل والنهار، وما بقي فينا قلبٌ يعرف معنى الوفاء.</p>
<p class="last">رحمك الله يا شهيدنا، وجعل ذكراك نورًا لا ينطفئ، وسيرتك عهدًا لا يُنسى.</p>
<p class="last">مكتبة الشهيد العميد / عبد المجيد خالد هاشم الحمزي<br><a href="https://raw.githack.com/leadingyemenischools-commits/Alhamzi-library/main/library7.html?v=15">دخول المكتبة</a></p>
</div>`;
document.body.appendChild(win);
document.querySelectorAll('a[href="#news"]').forEach(function(a){
 a.addEventListener('click',function(e){e.preventDefault();win.style.display='block';win.scrollTop=0;});
});
})();
