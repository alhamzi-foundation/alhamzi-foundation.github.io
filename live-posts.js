(function(){
let map={home:'home',projects:'projects',gallery:'gallery',library:'library',studio:'studio'};
async function load(){
try{
let r=await fetch('https://raw.githubusercontent.com/alhamzi-foundation/alhamzi-foundation.github.io/main/posts.json?t='+Date.now(),{cache:'no-store'});
let posts=(await r.json()).filter(p=>p.status=='published');
let fr=document.querySelector('iframe');
let doc=fr&&fr.contentDocument;
if(!doc||!doc.body)return;
Object.keys(map).forEach(sec=>{
let host=doc.getElementById(map[sec]);
if(!host)return;
let old=doc.getElementById('live-'+sec);
if(old)old.remove();
let list=posts.filter(p=>(p.section||'home')==sec);
if(!list.length)return;
let wrap=doc.createElement('div');
wrap.id='live-'+sec;
wrap.style.cssText='max-width:900px;margin:20px auto;padding:10px;font-family:sans-serif;direction:rtl';
list.forEach(p=>{
let d=doc.createElement('article');
d.style.cssText='background:#fff;border:1px solid #ddd;border-right:5px solid #c9a227;border-radius:12px;padding:18px;margin:14px 0;text-align:right';
let h=doc.createElement('h3');h.textContent=p.title||'';h.style.color='#063d24';
let c=doc.createElement('p');c.textContent=p.content||'';c.style.cssText='line-height:1.9;white-space:pre-wrap';
let dt=doc.createElement('small');dt.textContent=p.date?new Date(p.date).toLocaleString('ar'):'';dt.style.color='#888';
d.append(h,c,dt);wrap.appendChild(d);
});
host.appendChild(wrap);
});
}catch(e){}
}
load();setInterval(load,5000);
})();
