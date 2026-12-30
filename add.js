(function(){
var NAME='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي';
var BASE='https://raw.githack.com/alhamzi-foundation/alhamzi-foundation.github.io/main/slide-1448.';

/* المصحح الإملائي */
var FIX={'انشاء الله':'إن شاء الله','هاذا':'هذا','هاذه':'هذه','لاكن':'لكن','اللذي':'الذي','اللتي':'التي','الحمدلله':'الحمد لله','باذن الله':'بإذن الله','ذالك':'ذلك','هاؤلاء':'هؤلاء','شئ':'شيء','مسؤل':'مسؤول','ابناء':'أبناء','الاخبار':'الأخبار','الاعلان':'الإعلان','الادارة':'الإدارة','الى':'إلى','الا':'إلا','اذا':'إذا','ايضا':'أيضًا','جدا':'جدًا','ابدا':'أبدًا','دائما':'دائمًا','حاليا':'حاليًا','رسميا':'رسميًا','المؤسسه':'المؤسسة','المؤوسسة':'المؤسسة'};
function spell(t){
 Object.keys(FIX).forEach(function(k){t=t.replace(new RegExp('(^|\\s)'+k+'(?=\\s|[.,،؛:!?؟]|$)','g'),'$1'+FIX[k]);});
 return t.replace(/\s+/g,' ').replace(/\s+([.,،؛:!?؟])/g,'$1')
 .replace(/([.,،؛:])([^\s\d])/g,'$1 $2').replace(/([!?؟])([^\s])/g,'$1 $2')
 .replace(/\.{3,}/g,'…').replace(/"([^"]+)"/g,'«$1»').trim();
}
/* منسق العناوين والخطوط الذاتي */
function titleHTML(t){
 t=spell(t);
 var w=t.split(' '),lines=[t];
 if(t.length>18&&w.length>2){
  var i=w.indexOf('في');
  if(i>0)lines=[w.slice(0,i).join(' '),w.slice(i).join(' ')];
  else{var m=Math.ceil(w.length/2);lines=[w.slice(0,m).join(' '),w.slice(m).join(' ')];}
 }
 var longest=Math.max.apply(null,lines.map(function(l){return l.length;}));
 var vw=Math.min(11,(150/longest)).toFixed(2);
 return lines.map(function(l){return '<span style="font-size:min(52px,'+vw+'vw)">'+l+'</span>';}).join('');
}
/* منسق الأخبار التلقائي */
function article(title,meta,text){
 var lines=text.split(/\n+/).map(spell).filter(Boolean);
 var mt='وكالة أخبار المؤسسة | '+spell(meta);
 var h='<h2>'+titleHTML(title)+'</h2><div class="meta" style="font-size:min(14px,'+(150/mt.length).toFixed(2)+'vw)">'+mt+'</div>';
 lines.forEach(function(p,i){
  if(p.length<70&&!/[.،؛]$/.test(p)&&i>0)h+='<h3>'+p+'</h3>';
  else if(/^(رحمك الله|سلام عليك)/.test(p))h+='<p class="last">'+p+'</p>';
  else h+='<p'+(i===0?' class="first"':'')+'>'+p+'</p>';
 });
 return h;
}
/* الخطوط والتنسيق */
var st=document.createElement('style');
st.textContent="@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&family=Noto+Naskh+Arabic:wght@500;700&display=swap');.newsWin{position:fixed;inset:0;z-index:10003;background:#e9ecea;display:none;overflow:auto}.newsPaper{max-width:900px;margin:0 auto;background:#fff;color:#111;box-shadow:0 0 40px rgba(0,0,0,.25);font-family:'Noto Naskh Arabic',serif}.mast{background:#043927;color:#fff;text-align:center;padding:20px 12px 14px}.mast .ag{font-family:'Cairo';font-weight:900;font-size:clamp(24px,6vw,40px);white-space:nowrap}.mast .nm{white-space:nowrap;font-size:clamp(11px,3.1vw,17px);color:#d4af37;font-weight:700;margin-top:4px}.breaking{background:#c8102e;color:#fff;font-family:'Cairo';font-weight:900;padding:8px 16px;white-space:nowrap;font-size:clamp(12px,3.9vw,16px);overflow:hidden}.breaking b{background:#fff;color:#c8102e;border-radius:4px;padding:1px 10px;margin-left:8px}.art{padding:24px 22px 40px}.art h2{font-family:'Cairo';font-weight:900;color:#0b0b0b!important;line-height:1.4;margin:0 0 10px;text-align:center}.art h2 span{display:block;white-space:nowrap;background:transparent!important;color:#0b0b0b!important}.art h2:after{display:none}.meta{font-family:'Cairo';white-space:nowrap;color:#666;border-top:3px solid #c8102e;border-bottom:1px solid #ddd;padding:9px 0;margin-bottom:20px}.art h3{font-family:'Cairo';font-weight:900;color:#043927;font-size:clamp(17px,5.6vw,38px);margin:36px 0 8px;border-right:6px solid #c8102e;padding-right:12px;white-space:nowrap}.art p{text-align:justify;line-height:2.05;font-size:20px;margin:0 0 16px}.art p.first{font-size:22px;font-weight:700}.art .last{text-align:center;color:#043927;font-weight:700}.newsClose{position:sticky;top:10px;display:block;margin:12px auto 0;background:#c8102e;color:#fff;border:none;border-radius:999px;padding:9px 30px;font-family:'Cairo';font-weight:900;cursor:pointer;z-index:2}";
document.head.appendChild(st);
document.querySelectorAll('#news p,#news h3,.news-card p').forEach(function(e){if(!e.children.length)e.textContent=spell(e.textContent);});

/* الصورة شريحة فقط */
(function(){
 var slider=document.getElementById('cardSlider');if(!slider)return;
 if(document.getElementById('slide1448'))return;
 var slides=slider.querySelectorAll('.slide-card');if(!slides.length)return;
 var clone=slides[slides.length-1].cloneNode(true);clone.id='slide1448';
 var exts=['jpg','jpeg','png','webp'],ei=0,img=clone.querySelector('img');
 if(img){img.removeAttribute('srcset');
  img.onerror=function(){ei++;if(ei<exts.length)img.src=BASE+exts[ei];};
  img.src=BASE+exts[0];
  img.onclick=function(){if(window.openImg)openImg(img.src);};}
 clone.querySelectorAll('.slide-name,.slide-caption,.caption').forEach(function(e){e.remove();});
 slides[slides.length-1].parentElement.appendChild(clone);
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

/* شريط عاجل متحرك */
(function(){
 var bar=win.querySelector('.breaking');if(!bar)return;
 var txt=bar.textContent.replace('عاجل','').trim();
 bar.innerHTML='<b>عاجل</b><span class="tickerWrap"><span class="ticker">'+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; '+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; </span></span>';
 var s=document.createElement('style');
 s.textContent=".breaking{display:flex!important;align-items:center;gap:10px}.breaking *{background:transparent!important;background-color:transparent!important;box-shadow:none!important;padding:0!important;border:none!important}.breaking b{flex:none;background:#fff!important;color:#c8102e!important;padding:1px 10px!important;border-radius:4px}.tickerWrap{overflow:hidden;flex:1}.ticker{display:inline-block;white-space:nowrap;color:#fff!important;animation:tickerMove 18s linear infinite}@keyframes tickerMove{from{transform:translateX(-50%)}to{transform:translateX(0)}}";
 document.head.appendChild(s);
})();

/* شريط الترويسة تحت أزرار الرئيسية: زمردي وكتابة ذهبية واضحة تمشي ببطء */
(function(){
 if(document.getElementById('headStrip'))return;
 var txt='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي - الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية (تعمل في المجال الاجتماعي والإنساني لأسر الشهداء والجرحى) ✦ ';
 function imp(e,p,v){e.style.setProperty(p,v,'important');}
 function place(){
  if(document.getElementById('headStrip'))return true;
  var nav=null;
  document.querySelectorAll('a,button,div,span').forEach(function(e){
   if(e.children.length===0&&e.textContent.trim()==='الرئيسية'&&!nav)nav=e;
  });
  if(!nav)return false;
  var box=nav;
  while(box.parentElement&&box.parentElement.querySelectorAll('a,button').length<3)box=box.parentElement;
  box=box.parentElement||box;
  var bar=document.createElement('div');bar.id='headStrip';
  imp(bar,'position','relative');imp(bar,'width','100%');imp(bar,'height','56px');
  imp(bar,'min-height','56px');imp(bar,'background','#043927');imp(bar,'overflow','hidden');
  imp(bar,'border-top','2px solid #d4af37');imp(bar,'border-bottom','2px solid #d4af37');
  imp(bar,'margin','0');imp(bar,'padding','0');imp(bar,'z-index','5');
  var cv=document.createElement('canvas');
  imp(cv,'display','block');imp(cv,'width','100%');imp(cv,'height','56px');
  bar.appendChild(cv);
  box.parentElement.insertBefore(bar,box.nextSibling);
  var ctx=cv.getContext('2d'),x=0;
  function draw(){
   var W=bar.clientWidth||window.innerWidth,H=56,d=window.devicePixelRatio||1;
   if(cv.width!==Math.round(W*d)){cv.width=W*d;cv.height=H*d;}
   ctx.setTransform(d,0,0,d,0,0);
   ctx.fillStyle='#043927';ctx.fillRect(0,0,W,H);
   ctx.font='900 19px Cairo, sans-serif';
   ctx.fillStyle='#d4af37';ctx.textBaseline='middle';ctx.direction='ltr';ctx.textAlign='left';
   var w=ctx.measureText(txt).width;
   x-=0.6;if(x<-w)x+=w;
   for(var i=x;i<W+w;i+=w)ctx.fillText(txt,i,H/2);
   requestAnimationFrame(draw);
  }
  draw();
  return true;
 }
 if(!place()){var iv=setInterval(function(){if(place())clearInterval(iv);},500);}
})();

/* سطر الاجتماعية التنموية الخيرية الإنسانية الحقوقية: سطر واحد */
(function(){
 function fix(){
  var best=null;
  document.querySelectorAll('div,p,span,h1,h2,h3').forEach(function(e){
   var t=e.textContent.trim();
   if(t.indexOf('الاجتماعية')>-1&&t.indexOf('الحقوقية')>-1&&t.length<70){
    if(!best||t.length<best.textContent.trim().length)best=e;
   }
  });
  if(best){
   best.querySelectorAll('br').forEach(function(b){b.remove();});
   best.style.setProperty('white-space','nowrap','important');
   best.style.setProperty('font-size','min(20px,4.6vw)','important');
  }
 }
 fix();setInterval(fix,500);
})();
})();
var s4=document.createElement('script');s4.src='features4.js?v=1';document.body.appendChild(s4);
setTimeout(function(){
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
if(read&&notif){
read.parentNode.insertBefore(notif,read.nextSibling);
[share,read,notif].forEach(function(e){
if(e){e.style.fontSize='13px';e.style.padding='6px 9px';e.style.whiteSpace='nowrap';}
});
var row=read.parentNode;
row.style.display='flex';row.style.flexWrap='nowrap';row.style.gap='5px';row.style.alignItems='center';row.style.justifyContent='center';
}

/* تصغير خط الشريط الذهبي */
[].slice.call(document.querySelectorAll('body *')).forEach(function(e){
if(e.textContent.includes('الاجتماعية')&&e.textContent.trim().length<500){
e.style.fontSize='15px';
}
});
},800);
