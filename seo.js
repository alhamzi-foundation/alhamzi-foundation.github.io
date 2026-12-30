(function(){
var url=location.origin+location.pathname;
var title=document.title||'مؤسسة الشهيد العميد عبد المجيد خالد هاشم الحمزي';
var desc='مؤسسة اجتماعية تنموية خيرية إنسانية حقوقية فكرية ثقافية، لخدمة أسر الشهداء والجرحى والنازحين والمحتاجين. عهدٌ باقٍ، ووفاءٌ لا ينتهي.';
var img=document.querySelector('img')?document.querySelector('img').src:'';

function meta(attr,key,val){
if(!val)return;
var m=document.querySelector('meta['+attr+'="'+key+'"]');
if(!m){m=document.createElement('meta');m.setAttribute(attr,key);document.head.appendChild(m);}
m.setAttribute('content',val);
}

meta('name','description',desc);
meta('name','keywords','مؤسسة الحمزي, أسر الشهداء, الجرحى, النازحين, عمل خيري, إغاثة, كفالة يتيم, اليمن');
meta('name','author','مؤسسة الشهيد العميد عبد المجيد خالد هاشم الحمزي');
meta('name','robots','index, follow');
meta('name','theme-color','#0b3d2e');
meta('name','viewport','width=device-width, initial-scale=1');

meta('property','og:type','website');
meta('property','og:site_name','مؤسسة الحمزي');
meta('property','og:title',title);
meta('property','og:description',desc);
meta('property','og:url',url);
meta('property','og:image',img);
meta('property','og:locale','ar_YE');

meta('name','twitter:card','summary_large_image');
meta('name','twitter:title',title);
meta('name','twitter:description',desc);
meta('name','twitter:image',img);

var can=document.querySelector('link[rel="canonical"]');
if(!can){can=document.createElement('link');can.rel='canonical';document.head.appendChild(can);}
can.href=url;

var schema={
'@context':'https://schema.org',
'@type':'NGO',
'name':'مؤسسة الشهيد العميد عبد المجيد خالد هاشم الحمزي',
'alternateName':'مؤسسة الحمزي',
'url':url,
'logo':img,
'description':desc,
'slogan':'عهدٌ باقٍ، ووفاءٌ لا ينتهي',
'areaServed':'YE',
'knowsLanguage':'ar'
};
var s=document.createElement('script');
s.type='application/ld+json';
s.textContent=JSON.stringify(schema);
document.head.appendChild(s);
})();
