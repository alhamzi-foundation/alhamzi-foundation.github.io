(function(){
/* بداية فتح الرابط: الاسم كامل سطر واحد والاجتماعية... سطر واحد */
function loaderFix(){
 var name=document.querySelector('#loader .loader-name');
 if(name){
  name.querySelectorAll('span').forEach(function(e){
   e.style.setProperty('display','inline','important');
   e.style.setProperty('white-space','nowrap','important');
   e.style.setProperty('font-size','inherit','important');
  });
  name.style.setProperty('white-space','nowrap','important');
  name.style.setProperty('font-size','3.85vw','important');
  name.style.setProperty('line-height','1.6','important');
  name.style.setProperty('text-align','center','important');
  name.style.setProperty('width','100%','important');
 }
 document.querySelectorAll('#loader div,.fields,.slide-card p').forEach(function(e){
  var t=e.textContent.trim().replace(/\s+/g,' ');
  if(t.indexOf('الاجتماعية')>-1&&t.indexOf('الحقوقية')>-1&&t.length<70){
   e.style.setProperty('white-space','nowrap','important');
   e.style.setProperty('font-size','min(20px,4.4vw)','important');
   e.style.setProperty('text-align','center','important');
   e.style.setProperty('width','100%','important');
  }
 });
}
/* تثبيت الشريط الأصلي تحت النوافذ، الكتابة بس تتحرك داخله */
function headStrip(){
 var old=document.getElementById('headStrip');
 if(old)old.remove();
 var nav=document.querySelector('nav'),bar=document.querySelector('.ticker');
 if(!nav||!bar)return;
 if(bar.dataset.fixed==='9')return;
 bar.dataset.fixed='9';
 var txt='مؤسسة الشهيد العميد / عبد المجيد خالد هاشم محمد الحمزي - الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية (تعمل في المجال الاجتماعي والإنساني لأسر الشهداء والجرحى) ✦ ';
 bar.innerHTML='<span>'+txt+txt+'</span>';
 function imp(e,p,v){e.style.setProperty(p,v,'important');}
 imp(bar,'position','sticky');
 imp(bar,'top',nav.offsetHeight+'px');
 imp(bar,'z-index','98');
 imp(bar,'height','56px');imp(bar,'min-height','56px');
 imp(bar,'background','#043927');imp(bar,'overflow','hidden');
 imp(bar,'display','flex');imp(bar,'align-items','center');
 imp(bar,'border-top','2px solid #d4af37');imp(bar,'border-bottom','2px solid #d4af37');
 imp(bar,'margin','0');imp(bar,'padding','0');imp(bar,'white-space','nowrap');
 var sp=bar.querySelector('span');
 imp(sp,'display','inline-block');imp(sp,'white-space','nowrap');
 imp(sp,'color','#d4af37');imp(sp,'font-weight','900');imp(sp,'font-size','19px');
 imp(sp,'padding','0');imp(sp,'animation','headTicker 40s linear infinite');
 if(!document.getElementById('headTickerStyle')){
  var s=document.createElement('style');s.id='headTickerStyle';
  s.textContent='@keyframes headTicker{from{transform:translateX(0)}to{transform:translateX(50%)}}';
  document.head.appendChild(s);
 }
}
/* شريط عاجل متحرك */
function breakingStrip(){
 var bar=document.querySelector('.breaking');
 if(!bar||bar.dataset.fixed)return;
 bar.dataset.fixed='1';
 var txt=bar.textContent.replace('عاجل','').trim();
 bar.innerHTML='<b>عاجل</b><span class="tickerWrap"><span class="tickerMove">'+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; '+txt+' &nbsp;&nbsp;•&nbsp;&nbsp; </span></span>';
 var s=document.createElement('style');
 s.textContent=".breaking{display:flex!important;align-items:center;gap:10px}.breaking *{background:transparent!important;background-color:transparent!important;box-shadow:none!important;padding:0!important;border:none!important}.breaking b{flex:none;background:#fff!important;color:#c8102e!important;padding:1px 10px!important;border-radius:4px}.tickerWrap{overflow:hidden;flex:1}.tickerMove{display:inline-block;white-space:nowrap;color:#fff!important;animation:tickerMove 30s linear infinite}@keyframes tickerMove{from{transform:translateX(-50%)}to{transform:translateX(0)}}";
 document.head.appendChild(s);
}
function run(){loaderFix();headStrip();breakingStrip();}
run();
var iv=setInterval(run,50);
setTimeout(function(){clearInterval(iv);},30000);
})();
(function(){
 var st=document.createElement('style');
 st.textContent=
 ".ticker{height:26px!important;min-height:26px!important;overflow:hidden!important;display:flex!important;align-items:center!important;background:linear-gradient(90deg,#b8860b,#ffd700,#b8860b)!important;margin:0!important;padding:0!important}"+
 ".ticker span{display:inline-block!important;white-space:nowrap!important;color:#3a2a00!important;font-size:11px!important;font-weight:bold!important;line-height:26px!important;opacity:1!important;animation:goldFix 14s linear infinite!important}"+
 "@keyframes goldFix{from{transform:translateX(100vw)}to{transform:translateX(-100%)}}"+
 "input[placeholder*='ابحث']{width:110px!important;height:22px!important;font-size:10px!important;padding:2px 6px!important;margin:0!important}";
 document.head.appendChild(st);
 function fix(){
  var t=document.querySelector('.ticker');
  if(t){
   var s=t.querySelector('span');
   if(!s){s=document.createElement('span');t.appendChild(s);}
   if(!s.dataset.goldFix){
    s.dataset.goldFix='1';
    s.textContent='الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية - الفكرية - الثقافية';
   }
  }
  document.querySelectorAll('*').forEach(function(b){
   var x=(b.textContent||'').trim();
   if(x.length<22&&(x.includes('قراءة')||x.includes('الإشعارات')||x.includes('مشاركة')||x==='EN'||x==='+I'||x==='-I'||x==='+ا'||x==='-ا')){
    b.style.cssText+=';font-size:8px!important;line-height:1.2!important;height:22px!important;min-height:22px!important;padding:2px 5px!important;white-space:nowrap!important;margin:0 1px!important;vertical-align:middle!important;';
   }
  });
 }
 fix();
 setTimeout(fix,1000);
 setTimeout(fix,3000);
})();
(function(){
 var st=document.createElement('style');
 st.textContent=
 ".goldStripFix{position:relative!important;overflow:hidden!important;height:26px!important;min-height:26px!important;background:linear-gradient(90deg,#b8860b,#ffd700,#b8860b)!important;margin:0!important;padding:0!important;z-index:998!important}"+
 ".goldStripFix::before,.goldStripFix::after{display:none!important;content:none!important}"+
 ".goldTextFix{position:absolute!important;right:0!important;top:0!important;z-index:10!important;display:inline-block!important;white-space:nowrap!important;color:#3a2a00!important;font-size:11px!important;font-weight:bold!important;line-height:26px!important;opacity:1!important;animation:goldFixAll 14s linear infinite!important}"+
 "@keyframes goldFixAll{from{transform:translateX(100%)}to{transform:translateX(-100vw)}}" +
 "input[placeholder*='ابحث']{width:80px!important;height:22px!important;font-size:9px!important;padding:2px 5px!important;margin:0!important}";
 document.head.appendChild(st);

 function fixAll(){
  document.querySelectorAll('*').forEach(function(b){
   var x=(b.textContent||'').trim();

   if(b.children.length===0&&x.includes('الاجتماعية')&&x.includes('التنموية')){
    if(!b.dataset.goldDone){
     b.dataset.goldDone='1';
     b.textContent='الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية - الفكرية - الثقافية';
    }
    b.classList.add('goldTextFix');
    if(b.parentElement)b.parentElement.classList.add('goldStripFix');
   }

   if(x.length<22&&(x.includes('قراءة')||x.includes('الإشعارات')||x.includes('مشاركة')||x==='EN'||x==='+I'||x==='-I'||x==='+ا'||x==='-ا')){
    b.style.cssText+=';font-size:8px!important;line-height:1.2!important;height:22px!important;min-height:22px!important;padding:2px 5px!important;white-space:nowrap!important;margin:0 1px!important;vertical-align:middle!important;';
    var bar=b.parentElement;
    if(bar&&bar.parentElement)bar=bar.parentElement;
    if(bar)bar.style.cssText+=';display:flex!important;flex-wrap:nowrap!important;align-items:center!important;transform:scale(.72)!important;transform-origin:top right!important;width:138%!important;overflow:visible!important;';
   }
  });
 }

 fixAll();
 setInterval(fixAll,500);
})();
