// Renders a project detail page from window.PAGE, in English or Arabic.
{
const ORDER=[
 {href:"maktub-details.html",t:["Maktub","مكتوب"]},
 {href:"nasseq-details.html",t:["Nasseq AI","Nasseq AI"]},
 {href:"recipes-details.html",t:["AI Recipe Generator","مولّد الوصفات بالذكاء الاصطناعي"]},
 {href:"bio-haiwi-details.html",t:["Bio-Haiwi","Bio-Haiwi"]},
 {href:"xfile-details.html",t:["xFile","xFile"]}
];
const UI={
 name:["Rana AlMadhoun","رنا المدهون"],
 projects:["Projects","المشاريع"],exp:["Experience","الخبرة"],skills:["Skills","المهارات"],contact:["Contact","تواصل"],
 back:["All projects","كل المشاريع"],about:["About the project","عن المشروع"],
 features:["Technical features","المميزات التقنية"],tech:["Technologies used","التقنيات المستخدمة"],
 gallery:["Screens","الشاشات"],prev:["Previous project","المشروع السابق"],next:["Next project","المشروع التالي"],
 copy:["© 2026 Rana AlMadhoun","© 2026 رنا المدهون"],made:["Designed for Arabic and English","مصمَّم للعربية والإنجليزية"]
};
const P=window.PAGE;
const here=location.pathname.split("/").pop()||"";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const phone=src=>`<div class="phone"><img src="${esc(src)}" alt="" loading="lazy"></div>`;
const pick=(o,L)=>L&&o.ar?o.ar:o.en||o;

function render(L){
 const T=k=>UI[k][L];
 const hero=P.hero.ext?`<div class="stage"><div class="ext"><div class="bar"><i></i><i></i><i></i></div><div class="body"><img src="${esc(P.hero.ext)}" alt=""><div class="lines"><i></i><i></i><i></i></div></div></div></div>`
  :P.hero.wide?`<div class="stage"><img class="wide" src="${esc(P.hero.wide)}" alt=""></div>`
  :`<div class="stage">${pick(P.hero.phones,L).map(phone).join("")}</div>`;
 const links=(P.links||[]).map(a=>`<a class="btn" href="${esc(a.href)}" target="_blank" rel="noopener">${a.t[L]}</a>`).join("");
 const role=P.role?`<section class="block"><h2>${P.role.t[L]}</h2>${P.role.d?`<p>${P.role.d[L]}</p>`:""}<ul class="role">${P.role.items.map(i=>`<li>${i[L]}</li>`).join("")}</ul></section>`:"";
 const feats=(P.sections||[]).map((s,i)=>{
  const sh=s.shots?pick(s.shots,L):null;
  return `<div class="feat${sh?"":" text-only"}${i%2?" alt":""}"><div><h3>${s.t[L]}</h3><p>${s.d[L]}</p></div>${sh?`<div class="shots${sh.length===1?" one":""}">${sh.map(phone).join("")}</div>`:""}</div>`;
 }).join("");
 const list=P.features?`<section class="block"><h2>${T("features")}</h2><ul class="list">${P.features.map(f=>`<li>${f[L]}</li>`).join("")}</ul><h3 style="font-size:17px;margin-bottom:10px">${T("tech")}</h3><div class="chips">${P.tech.map(t=>`<span>${esc(t)}</span>`).join("")}</div></section>`
  :`<section class="block"><h2>${T("tech")}</h2><div class="chips">${P.tech.map(t=>`<span>${esc(t)}</span>`).join("")}</div></section>`;
 const gal=P.gallery?`<section class="block"><h2>${T("gallery")}</h2><div class="gallery">${P.gallery.map(phone).join("")}</div></section>`:"";
 const idx=ORDER.findIndex(o=>o.href===here);
 const prev=idx>0?ORDER[idx-1]:null,next=idx>=0&&idx<ORDER.length-1?ORDER[idx+1]:null;
 const nav=`<div class="next">${prev?`<a href="${prev.href}"><small><span class="flipx">←</span> ${T("prev")}</small><b>${prev.t[L]}</b></a>`:""}${next?`<a href="${next.href}"><small>${T("next")} <span class="flipx">→</span></small><b>${next.t[L]}</b></a>`:""}</div>`;

 document.getElementById("app").innerHTML=`
<header><div class="wrap">
 <a class="brand" href="index.html"><span class="mark" aria-hidden="true">ر</span><span>${T("name")}</span></a>
 <nav><a href="index.html#projects">${T("projects")}</a><a href="index.html#experience">${T("exp")}</a><a href="index.html#skills">${T("skills")}</a><a href="index.html#contact">${T("contact")}</a></nav>
 <div class="lang" role="group" aria-label="Language"><button id="en" aria-pressed="${!L}">EN</button><button id="ar" aria-pressed="${!!L}" lang="ar">عربي</button></div>
</div></header>
<svg class="stitch" width="100%" height="30" aria-hidden="true"><defs><pattern id="tz" width="40" height="30" patternUnits="userSpaceOnUse"><g stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M18 3l4 4M22 3l-4 4M13 8l4 4M17 8l-4 4M23 8l4 4M27 8l-4 4M8 13l4 4M12 13l-4 4M28 13l4 4M32 13l-4 4M18 13l4 4M22 13l-4 4M13 18l4 4M17 18l-4 4M23 18l4 4M27 18l-4 4M18 23l4 4M22 23l-4 4"/></g></pattern></defs><rect width="100%" height="30" fill="url(#tz)"/></svg>
<main class="wrap">
 <a class="back" href="index.html#projects"><span class="flipx">←</span> ${T("back")}</a>
 <div class="p-hero">
  <div>${P.meta?`<p class="meta">${P.meta[L]}</p>`:""}<h1>${P.name[L]}</h1><p class="pitch">${P.pitch[L]}</p><div class="chips">${P.tech.slice(0,4).map(t=>`<span>${esc(t)}</span>`).join("")}</div>${links?`<div class="btns">${links}</div>`:""}</div>
  ${hero}
 </div>
 <section class="block"><h2>${T("about")}</h2><div class="prose">${P.about.map(p=>`<p>${p[L]}</p>`).join("")}</div></section>
 ${role}
 ${feats?`<section class="block">${feats}</section>`:""}
 ${list}
 ${gal}
 ${nav}
</main>
<footer><div class="wrap"><span>${T("copy")}</span><span>${T("made")}</span></div></footer>`;
 document.title=`${P.name[L]} · ${T("name")}`;
 document.getElementById("en").onclick=()=>setLang("en");
 document.getElementById("ar").onclick=()=>setLang("ar");
}
function setLang(l){
 document.documentElement.lang=l;
 document.documentElement.dir=l==="ar"?"rtl":"ltr";
 render(l==="ar"?1:0);
 try{localStorage.setItem("pf-lang",l)}catch(e){}
}
let saved="en";
try{saved=localStorage.getItem("pf-lang")||"en"}catch(e){}
setLang(saved==="ar"?"ar":"en");
}
