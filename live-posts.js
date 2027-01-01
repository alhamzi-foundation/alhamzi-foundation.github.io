(function(){
let names={home:'🏠 الصفحة الرئيسية',news:'📰 وكالة أخبار المؤسسة',projects:'أعمالنا ومشاريعنا',library:'📚 المكتبة',gallery:'🖼 المعرض',studio:'🎙 الاستديو والصوتيات'};
let box=document.createElement('section');
box.style.cssText='max-width:900px;margin:20px auto;padding:20px;font-family:sans-serif;direction:rtl';
box.innerHTML='<p style="text-align:center">جاري التحميل...</p>';
document.body.prepend(box);
async function load(){
try{
let r=await fetch('https://raw.githubusercontent.com/alhamzi-foundation/alhamzi-foundation.github.io/main/posts.json?t='+Date.now(),{cache:'no-store'});
let posts=(await r.json()).filter(p=>p.status=='published');
box.innerHTML='';
let sections=[...new Set(posts.map(p=>p.section||'home'))];
sections.forEach(sec=>{
let wrap=document.createElement('div');
wrap.style.cssText='background:#f4f8f5;border:2px solid #063d24;border-radius:16px;padding:16px;margin:20px 0';
wrap.innerHTML='<h2 style="color:#063d24;text-align:center;margin:5px">'+(names[sec]||sec)+'</h2>';
posts.filter(p=>(p.section||'home')==sec).forEach(p=>{
let d=document.createElement('article');
d.style.cssText='background:#fff;border:1px solid #ddd;border-right:5px solid #c9a227;border-radius:12px;padding:18px;margin:14px 0';
let h=document.createElement('h3');h.textContent=p.title||'';h.style.color='#063d24';
let c=document.createElement('p');c.textContent=p.content||'';c.style.cssText='line-height:1.9;white-space:pre-wrap';
let dt=document.createElement('small');dt.textContent=p.date?new Date(p.date).toLocaleString('ar'):'';dt.style.color='#888';
d.append(h,c,dt);wrap.appendChild(d);
});
box.appendChild(wrap);
});
if(!posts.length)box.innerHTML='<p style="text-align:center">لا توجد منشورات بعد</p>';
}catch(e){box.innerHTML='<p style="text-align:center;color:red">تعذر تحميل المنشورات</p>'}
}
load();setInterval(load,30000);
})();
