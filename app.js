(function(){
const pg=document.body.dataset.page,P=PROFILE;
const NAV=[["index.html","home","🏠","Home"],["projects.html","projects","📦","Projects"],["impact.html","impact","🤝","Impact"],["about.html","about","👤","About"]];
const av=`https://github.com/${P.user}.png?size=96`;
const nav=NAV.map(n=>`<a href="${n[0]}" class="${n[1]==pg?"on":""}"><span>${n[2]}</span>${n[3]}</a>`).join("");
const me=`<div class="me"><img src="${av}" alt="" onerror="this.removeAttribute('src')"><div><b>${P.user}</b><br><small>@${P.user} · ${P.place}</small></div></div>`;
const stars=POSTS.filter(p=>p.type=="project").length;
const main=document.getElementById("app");const content=main.innerHTML;
document.body.innerHTML=`<header class="top"><button class="btn" id="mn" aria-label="Open menu">☰</button><a class="brand" href="index.html"><i></i><span>${P.user}</span></a></header>
<div class="scrim" id="sc"></div><aside class="drawer" id="dr">${me}<nav class="nav">${nav}</nav><a class="ghbtn" href="${P.github}">GitHub profile</a></aside>
<div class="shell"><aside class="side">${me}<nav class="nav">${nav}</nav><a class="ghbtn" href="${P.github}">Follow on GitHub</a></aside><main>${content}</main>
<aside class="right"><div class="card"><h2>Why this work</h2><p>${P.bio}</p></div><div class="card"><b>${stars}</b> projects · <b>${POSTS.length-stars}</b> impact notes<br><small class="meta">Open source, free for everyone</small></div></aside></div>
<nav class="bar">${NAV.map(n=>`<a href="${n[0]}" class="${n[1]==pg?"on":""}"><b>${n[2]}</b>${n[3]}</a>`).join("")}</nav>`;
const dr=document.getElementById("dr"),sc=document.getElementById("sc");
const tg=o=>{dr.classList.toggle("open",o);sc.classList.toggle("open",o)};
document.getElementById("mn").onclick=()=>tg(true);sc.onclick=()=>tg(false);
document.addEventListener("keydown",e=>e.key=="Escape"&&tg(false));
const feed=document.getElementById("feed");if(!feed)return;
let liked={};try{liked=JSON.parse(localStorage.lk||"{}")}catch(e){}
const ago=d=>{const n=Math.max(1,Math.round((Date.now()-new Date(d))/864e5));return n<7?n+"d":n<30?Math.round(n/7)+"w":Math.round(n/30)+"mo"};
let list=POSTS.map((p,i)=>({...p,id:"p"+i})).filter(p=>pg=="home"||p.type==(pg=="projects"?"project":"impact")).sort((a,b)=>b.date.localeCompare(a.date));
let tag="All",shown=0;const N=3;
const card=p=>`<article class="post" id="${p.id}"><img class="av" src="${av}" alt="" onerror="this.removeAttribute('src')"><div>
<div class="hd"><b>${P.user}</b><span class="meta">@${P.user} · ${ago(p.date)}</span>${p.type=="impact"?'<span class="badge">Public interest</span>':""}</div>
<h3>${p.title}</h3><p>${p.text}</p><div class="tags">${p.tags.map(t=>`<span>#${t.replace(/\W+/g,"")}</span>`).join("")}</div>
${p.repo?`<a class="repo" href="https://github.com/${p.repo}"><code>${p.repo}</code><span>View repo ↗</span></a>`:""}
<div class="act"><button class="btn ${liked[p.id]?"liked":""}" data-l="${p.id}">${liked[p.id]?"♥":"♡"} <span>${liked[p.id]?1:0}</span></button>
<a class="btn" href="${p.repo?"https://github.com/"+p.repo+"/issues":P.github}">💬 Discuss</a><button class="btn" data-s="${p.id}">↗ Share</button></div></div></article>`;
const cur=()=>list.filter(p=>tag=="All"||p.tags.includes(tag));
function more(){const c=cur();feed.insertAdjacentHTML("beforeend",c.slice(shown,shown+N).map(card).join(""));shown+=N;
 if(shown>=c.length){end.textContent=c.length?"You are all caught up ✓":"No posts with this topic yet.";io.disconnect()}}
const end=document.createElement("div");end.className="sent";end.textContent="Loading…";feed.after(end);
const io=new IntersectionObserver(e=>e[0].isIntersecting&&more(),{rootMargin:"300px"});
const chips=document.getElementById("chips");
if(chips){const ts=["All",...new Set(list.flatMap(p=>p.tags))];chips.innerHTML=ts.map(t=>`<button class="chip ${t=="All"?"on":""}">${t}</button>`).join("");
 chips.onclick=e=>{if(!e.target.matches(".chip"))return;tag=e.target.textContent;chips.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c==e.target));feed.innerHTML="";shown=0;end.textContent="Loading…";io.disconnect();more();io.observe(end)}}
feed.onclick=e=>{const l=e.target.closest("[data-l]"),s=e.target.closest("[data-s]");
 if(l){const id=l.dataset.l;liked[id]=!liked[id];try{localStorage.lk=JSON.stringify(liked)}catch(x){}l.classList.toggle("liked",liked[id]);l.innerHTML=(liked[id]?"♥":"♡")+" <span>"+(liked[id]?1:0)+"</span>"}
 if(s){const u=location.href.split("#")[0]+"#"+s.dataset.s;navigator.share?navigator.share({url:u,title:P.user}).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(u).then(()=>s.textContent="Link copied")}};
more();io.observe(end);
})();
