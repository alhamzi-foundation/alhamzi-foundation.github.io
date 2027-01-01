(function(){
let box=document.createElement('section');
box.style.cssText='max-width:900px;margin:20px auto;padding:20px;font-family:sans-serif;direction:rtl';
box.innerHTML='<h2 style="color:#063d24;text-align:center">📰 آخر المنشورات</h2><p style="text-align:center">جاري التحميل...</p>';
document.body.prepend(box);
async function load(){
try{
let r=await fetch('https://raw.githubusercontent.com/alhamzi-foundation/alhamzi-foundation.github.io/main/posts.json?t='+Date.now(),{cache:'no-store'});
let posts=await r.json();
box.innerHTML='<h2 style="color:#063d24;text-align:center">📰 آخر المنشورات</h2>';
posts.filter(p=>p.status=='published').forEach(p=>{
let d=document.createElement('article');
d.style.cssText='background:#fff;border:1px solid #ddd;border-right:5px solid #c9a227;border-radius:12px;padding:18px;margin:14px 0';
let h=document.createElement('h3');h.textContent=p.title||'';h.style.color='#063d24';
let c=document.createElement('p');c.textContent=p.content||'';c.style.cssText='line-height:1.9;white-space:pre-wrap';
let dt=document.createElement('small');dt.textContent=p.date?new Date(p.date).toLocaleString('ar'):'';dt.style.color='#888';
d.append(h,c,dt);box.appendChild(d);
});
}catch(e){box.innerHTML+='<p style="text-align:center;color:red">تعذر تحميل المنشورات</p>'}
}
load();setInterval(load,30000);
})();
