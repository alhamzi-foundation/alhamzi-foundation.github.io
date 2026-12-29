(function(){
/* أول ما يظهر بعد فتح الرابط: الاسم سطر واحد والاجتماعية... سطر واحد */
function loaderFix(){
 document.querySelectorAll('div,p,span,h1,h2,h3').forEach(function(e){
  var t=e.textContent.trim().replace(/\s+/g,' ');
  var isCat=t.indexOf('الاجتماعية')>-1&&t.indexOf('الحقوقية')>-1&&t.length<70;
  var isName=t.indexOf('مؤسسة الشهيد العميد')>-1&&t.indexOf('الحمزي')>-1&&t.length<80;
  var isPart=(t==='مؤسسة الشهيد العميد /'||t.indexOf('عبد المجيد خالد هاشم')===0&&t.length<45);
  if(isPart&&e.parentElement){
   var p=e.parentElement;
   p.querySelectorAll('br').forEach(function(b){b.remove();});
   p.style.setProperty('white-space','nowrap','important');
   p.style.setProperty('font-size','3.9vw','important');
   p.style.setProperty('text-align','center','important');
   p.querySelectorAll('*').forEach(function(c){
    c.style.setProperty('display','inline','important');
    c.style.setProperty('white-space','nowrap','important');
    c.style.setProperty('font-size','inherit','important');
   });
   return;
  }
  if(!isCat&&!isName)return;
  if(e.querySelectorAll('div,p,h1,h2,h3').length)return;
  e.querySelectorAll('br').forEach(function(b){b.remove();});
  e.style.setProperty('white-space','nowrap','important');
  e.style.setProperty('font-size','min('+(isName?26:20)+'px,'+(155/t.length).toFixed(2)+'vw)','important');
  e.style.setProperty('text-align','center','important');
 });
}
/* شريط ثابت تحت النوافذ بعد اختفاء شاشة الانتظار، الكتابة بس تتحرك داخله */
var lastBottom=0,stable=0;
function headStrip(){
 var old=document.getElementById('headStrip');
 if(old&&old.dataset.fixed==='7')return;
 if(old){old.remove();document.body.style.removeProperty('padding-top');}
 var txt='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي - الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية (تعمل في المجال الاجتماعي والإنساني لأسر الشهداء والجرحى) ✦ ';
 function imp(e,p,v){e.style.setProperty(p,v,'important');}
 var nav=null,topBtn=null;
 document.querySelectorAll('a,button,div,span').forEach(function(e){
  if(e.children.length!==0)return;
  var t=e.textContent.trim();
  if(t==='الرئيسية'&&!nav)nav=e;
  if(t==='قراءة'&&!topBtn)topBtn=e;
 });
 if(!nav||!topBtn)return;
 var r0=nav.getBoundingClientRect(),rt=topBtn.getBoundingClientRect();
 if(r0.bottom<200||r0.width<40||rt.top<0||rt.top>200){stable=0;return;}
 var hit=document.elementFromPoint(r0.left+r0.width/2,r0.top+r0.height/2);
 if(!hit||!(hit===nav||nav.contains(hit)||hit.contains(nav))){stable=0;return;}
 if(Math.abs(r0.bottom-lastBottom)<2)stable++;else{stable=0;lastBottom=r0.bottom;}
 if(stable<5)return;
 var bar=document.createElement('div');bar.id='headStrip';bar.dataset.fixed='7';
 imp(bar,'position','fixed');imp(bar,'left','0');imp(bar,'right','0');
 imp(bar,'top',(r0.bottom+8)+'px');
 imp(bar,'width','100vw');imp(bar,'height','56px');imp(bar,'min-height','56px');
 imp(bar,'background','#043927');imp(bar,'overflow','hidden');
 imp(bar,'display','block');imp(bar,'box-sizing','border-box');
 imp(bar,'border-top','2px solid #d4af37');imp(bar,'border-bottom','2px solid #d4af37');
 imp(bar,'margin','0');imp(bar,'padding','0');imp(bar,'z-index','2147483647');
 imp(bar,'pointer-events','none');imp(bar,'transform','none');imp(bar,'opacity','1');
 var cv=document.createElement('canvas');
 imp(cv,'display','block');imp(cv,'width','100vw');imp(cv,'height','52px');
 bar.appendChild(cv);
 document.documentElement.appendChild(bar);
 var ctx=cv.getContext('2d'),x=0;
 function draw(){
  if(!bar.isConnected)return;
  var W=window.innerWidth,H=52,dp=window.devicePixelRatio||1;
  if(cv.width!==Math.round(W*dp)){cv.width=W*dp;cv.height=H*dp;}
  ctx.setTransform(dp,0,0,dp,0,0);
  ctx.fillStyle='#043927';ctx.fillRect(0,0,W,H);
  ctx.font='900 19px Cairo, sans-serif';
  ctx.fillStyle='#d4af37';ctx.textBaseline='middle';ctx.direction='ltr';ctx.textAlign='left';
  var tw=ctx.measureText(txt).width;
  x-=0.25;if(x<-tw)x+=tw;
  for(var i=x;i<W+tw;i+=tw)ctx.fillText(txt,i,H/2);
  requestAnimationFrame(draw);
 }
 draw();
}
/* شريط عاجل متحرك */
function breakingStrip(){
 var bar=document.querySelector('.breaking');
 if(!bar||bar.dataset.fixed)return;
 bar.dataset.fixed='1';
 var txt=bar.textContent.replace('عاجل','').trim();
 bar.innerHTML='<b>عاجل</b><span class="tickerWrap"><span class="ticker">'+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; '+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; </span></span>';
 var s=document.createElement('style');
 s.textContent=".breaking{display:flex!important;align-items:center;gap:10px}.breaking *{background:transparent!important;background-color:transparent!important;box-shadow:none!important;padding:0!important;border:none!important}.breaking b{flex:none;background:#fff!important;color:#c8102e!important;padding:1px 10px!important;border-radius:4px}.tickerWrap{overflow:hidden;flex:1}.ticker{display:inline-block;white-space:nowrap;color:#fff!important;animation:tickerMove 30s linear infinite}@keyframes tickerMove{from{transform:translateX(-50%)}to{transform:translateX(0)}}";
 document.head.appendChild(s);
}
function run(){loaderFix();headStrip();breakingStrip();}
run();
var iv=setInterval(run,100);
setTimeout(function(){clearInterval(iv);},30000);
})();
