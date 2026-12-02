(()=>{const $=s=>document.querySelector(s),G=window.GUIDES,K="aiguide-progress";
let st={done:{},mark:{}};try{st=JSON.parse(localStorage.getItem(K))||st}catch(e){}
let f={q:"",tool:"All",status:"All"};const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.hidden=false;setTimeout(()=>t.hidden=true,2000)};
const tools=["All","Hermes","Claude","Lovable","n8n","Full-Stack"],stat=["All","Completed","Bookmarked","Remaining"];
function chips(el,arr,key){el.innerHTML=arr.map(a=>`<button aria-pressed="${f[key]===a}" data-v="${a}">${a}</button>`).join("");el.onclick=e=>{const v=e.target.dataset.v;if(v){f[key]=v;render()}}}
function list(){const q=f.q.toLowerCase();return G.filter(g=>(f.tool=="All"||g.tool==f.tool)&&(f.status=="All"||(f.status=="Completed"?st.done[g.id]:f.status=="Bookmarked"?st.mark[g.id]:!st.done[g.id]))&&(!q||JSON.stringify(g).toLowerCase().includes(q)))}
function render(){chips($("#tools"),tools,"tool");chips($("#stat"),stat,"status");const l=list();
$("#grid").innerHTML=l.length?l.map(g=>`<button class="card" data-c="${g.code}"><span class="label">${g.code} · ${g.tool}</span><h3>${esc(g.title)}</h3><p>${esc(g.outcome)}</p><p>${g.difficulty} · ${g.estimatedTime}${st.done[g.id]?" · ✓ Done":""}${st.mark[g.id]?" · ★ Saved":""}</p></button>`).join(""):`<div class="empty"><h3>No guides match</h3><p>Try another word or clear the filters.</p></div>`;
document.querySelectorAll("nav.bottom button").forEach(b=>{const s=b.dataset.s,t=b.dataset.t;b.setAttribute("aria-pressed",String(s=="Bookmarked"?f.status=="Bookmarked":s=="Progress"?false:t=="Hermes"?f.tool!="All":(f.tool=="All"&&f.status!="Bookmarked")))});
const n=Object.keys(st.done).length;$("#pct").textContent=Math.round(n/G.length*100)+"%";$("#meter").style.width=n/G.length*100+"%";$("#cnt").textContent=`${n} of ${G.length} guides complete`;
$("#per").innerHTML=tools.slice(1).map(t=>{const r=G.filter(g=>g.tool==t),n=r.filter(g=>st.done[g.id]).length,p=Math.round(n/r.length*100);return`<div class="ring-item"><div class="ring" style="--p:${p}" role="img" aria-label="${t}: ${n} of ${r.length} complete"><span>${p}%</span></div><small>${t}<br>${n}/${r.length}</small></div>`}).join("")}
$("#grid").onclick=e=>{const c=e.target.closest("[data-c]");if(c)location.hash="guide-"+c.dataset.c};
$("#q").oninput=e=>{f.q=e.target.value;render()};
const dlg=$("#dlg");
function open(){const m=location.hash.match(/^#guide-(AG-\d+)/),g=m&&G.find(x=>x.code==m[1]);
if(!g){if(dlg.open)dlg.close();const t=location.hash.match(/^#tool-(.+)/);if(t){f.tool=decodeURIComponent(t[1]);render()}return}
const i=G.indexOf(g);dlg.innerHTML=`<span class="label">${g.code} · ${g.tool} · ${g.category}</span><h2>${esc(g.title)}</h2><p>${esc(g.outcome)}</p><p><b>Prerequisites:</b> ${g.prerequisites.map(esc).join(", ")}</p><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><pre><code>${esc(g.snippet)}</code></pre><p><b>Pro tip:</b> ${esc(g.proTip)}</p><div class="bar"><button id="cp">Copy snippet</button><button id="dn" aria-pressed="${!!st.done[g.id]}">${st.done[g.id]?"✓ Completed":"Mark complete"}</button><button id="bk" aria-pressed="${!!st.mark[g.id]}">${st.mark[g.id]?"★ Saved":"☆ Save"}</button><button id="pv" ${i?"":"disabled"}>← Prev</button><button id="nx" ${i<G.length-1?"":"disabled"}>Next →</button><button id="cl">Close</button></div>`;
if(!dlg.open)dlg.showModal();
$("#cp").onclick=()=>navigator.clipboard.writeText(g.snippet).then(()=>toast("Snippet copied"),()=>toast("Copy failed"));
$("#dn").onclick=()=>{st.done[g.id]?delete st.done[g.id]:st.done[g.id]=1;save();render();open()};
$("#bk").onclick=()=>{st.mark[g.id]?delete st.mark[g.id]:st.mark[g.id]=1;save();render();open()};
$("#pv").onclick=()=>location.replace("#guide-"+G[i-1].code);$("#nx").onclick=()=>location.replace("#guide-"+G[i+1].code);$("#cl").onclick=()=>dlg.close()}
dlg.onclose=()=>{if(location.hash.startsWith("#guide"))history.back()};
addEventListener("hashchange",open);
addEventListener("keydown",e=>{if(e.key=="/"&&document.activeElement.tagName!="INPUT"&&!dlg.open){e.preventDefault();$("#q").focus()}});
document.querySelectorAll("nav.bottom button").forEach(b=>b.onclick=()=>{if(b.dataset.s=="Progress"){$("#prog").scrollIntoView();return}f.status=b.dataset.s;f.tool=b.dataset.t||f.tool;render();$("#grid").scrollIntoView()});
const modes=["system","light","dark","contrast"];let th=localStorage.getItem("aiguide-theme")||"system";
const apply=()=>{const d=th=="dark"||(th=="system"&&matchMedia("(prefers-color-scheme:dark)").matches);document.documentElement.dataset.theme=th=="contrast"?"contrast":d?"dark":"light";$("meta[name=theme-color]").content=th=="contrast"?"#000000":d?"#0a1048":"#0a1464";$("#theme").textContent="Theme: "+th};
$("#theme").onclick=()=>{th=modes[(modes.indexOf(th)+1)%modes.length];localStorage.setItem("aiguide-theme",th);apply()};apply();
$("#exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:"application/json"}));a.download="progress.json";a.click()};
$("#imp").onchange=e=>e.target.files[0].text().then(t=>{try{st=JSON.parse(t);save();render();toast("Imported")}catch(x){toast("Invalid file")}});
$("#rst").onclick=()=>{if(confirm("Reset all progress?")){st={done:{},mark:{}};save();render()}};
const ob=$("#onb");if(localStorage.getItem("aiguide-onb"))ob.hidden=true;$("#onx").onclick=()=>{ob.hidden=true;localStorage.setItem("aiguide-onb",1)};
const net=()=>$("#banner").hidden=navigator.onLine;addEventListener("online",net);addEventListener("offline",net);net();
let dp;addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("#inst").hidden=false});$("#inst").onclick=()=>{dp.prompt();$("#inst").hidden=true};
if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").then(r=>r.addEventListener("updatefound",()=>{const w=r.installing;w.addEventListener("statechange",()=>{if(w.state=="installed"&&navigator.serviceWorker.controller){toast("Update ready, reloading");w.postMessage("SKIP_WAITING");setTimeout(()=>location.reload(),1200)}})}));
render();open()})();
