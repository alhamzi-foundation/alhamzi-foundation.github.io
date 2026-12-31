(function(){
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
function headStrip(){
 var old=document.getElementById('headStrip');
 if(old)old.remove();
 var nav=document.querySelector('nav'),bar=document.querySelector('.ticker');
 if(!nav||!bar)return;
 if(bar.dataset.fixed==='10')return;
 bar.dataset.fixed='10';
 var txt='الاجتماعية - التنموية - الخيرية - الإنسانية - الحقوقية - الفكرية - الثقافية ✦ ';
 bar.innerHTML='<span>'+txt+txt+txt+txt+'</span>';
 function imp(e,p,v){e.style.setProperty(p,v,'important');}
 imp(bar,'position','sticky');
 imp(bar,'top',nav.offsetHeight+'px');
 imp(bar,'z-index','98');
 imp(bar,'height','26px');imp(bar,'min-height','26px');
 imp(bar,'background','linear-gradient(90deg,#b8860b,#ffd700,#b8860b)');
 imp(bar,'overflow','hidden');
 imp(bar,'display','flex');imp(bar,'align-items','center');
 imp(bar,'border-top','none');imp(bar,'border-bottom','none');
 imp(bar,'margin','0');imp(bar,'padding','0');imp(bar,'white-space','nowrap');
 var sp=bar.querySelector('span');
 imp(sp,'display','inline-block');imp(sp,'white-space','nowrap');
 imp(sp,'color','#3a2a00');imp(sp,'font-weight','bold');imp(sp,'font-size','11px');
 imp(sp,'line-height','26px');imp(sp,'opacity','1');imp(sp,'position','relative');imp(sp,'z-index','10');
 imp(sp,'padding','0');imp(sp,'animation','headTicker 20s linear infinite');
 if(!document.getElementById('headTickerStyle')){
  var s=document.createElement('style');s.id='headTickerStyle';
  s.textContent='@keyframes headTicker{from{transform:translateX(0)}to{transform:translateX(25%)}}';
  document.head.appendChild(s);
 }
}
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
function topFix(){
 var s=document.querySelector("input[placeholder*='ابحث'],input[placeholder='البحث']");
 if(s){
  s.placeholder='البحث';
  s.style.cssText+=';width:52px!important;min-width:52px!important;height:22px!important;font-size:8px!important;padding:2px 4px!important;margin:0!important;flex:0 0 auto!important;';
 }
 document.querySelectorAll('a,button').forEach(function(b){
  var x=(b.textContent||'').trim();
  if(x.length<22&&(x.includes('قراءة')||x.includes('الإشعارات')||x.includes('مشاركة')||x==='EN'||x==='+I'||x==='-I'||x==='+ا'||x==='-ا')){
   b.style.cssText+=';font-size:7px!important;line-height:1.2!important;height:22px!important;min-height:22px!important;padding:2px 4px!important;white-space:nowrap!important;margin:0 1px!important;flex:0 0 auto!important;';
  }
 });
}
function run(){loaderFix();headStrip();breakingStrip();}
run();
topFix();
var iv=setInterval(run,200);
setTimeout(function(){clearInterval(iv);},30000);
setInterval(topFix,1000);
var ls=document.createElement('style');
ls.textContent='#loader,.loader,#preloader,.preloader{animation:hideLoader .5s ease 4s forwards!important}@keyframes hideLoader{to{opacity:0;visibility:hidden;pointer-events:none}}';
document.head.appendChild(ls);
setTimeout(function(){
 document.querySelectorAll('#loader,.loader,#preloader,.preloader').forEach(function(l){
  l.style.setProperty('display','none','important');
 });
},5000);
})();
