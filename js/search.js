(function(){
/* MonTirSportif – recherche : ce site d'abord, puis les autres sites MonTirSportif */
var SELF="tar";
var SITES=[["pistol","Pistolet"],["prep","Préparation"],["rifle","Carabine"],["edt","École de tir"],["sq","SQ"],["thot","Thot"],["tar","TAR"],["handi","Handi"],["juge","Juge"],["qcm","QCM"],["club","Club"],["iau","Arbalète"],["prov","Prov"],["actu","Actu"]];
var s=document.currentScript,base=(s&&s.getAttribute("data-base"))||"",idx=null,loading=false,sel=-1,other=null,otherLoading=false,otherFail=0;
var btn=document.getElementById("srch-btn");if(!btn)return;
var o=document.createElement("div");o.className="srch";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Rechercher dans les sites MonTirSportif");
o.innerHTML='<div class="srch-box"><div class="srch-top"><input type="search" placeholder="Rechercher : fiches, armes, sécurité…" aria-label="Mots recherchés" autocomplete="off"><button type="button">Fermer</button></div><div class="srch-res" aria-live="polite"></div></div>';
document.body.appendChild(o);
if(!document.getElementById("mts-srch2-css")){var st=document.createElement("style");st.id="mts-srch2-css";st.textContent='.srch-h{font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mut,#5a6676);margin:1rem .2rem .4rem}.srch-h:first-child{margin-top:.2rem}.srch-site{display:inline-block;font-size:.72rem;font-weight:700;background:var(--txt,#1b2430);color:#fff;border-radius:99px;padding:.05rem .5rem;margin-right:.4rem;vertical-align:1px}';document.head.appendChild(st);}
var inp=o.querySelector("input"),res=o.querySelector(".srch-res");
function norm(t){return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g," ");}
function esc(t){return t.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function prep(list,site,label,root){return(list||[]).map(function(e){return{u:e.u,t:e.t,p:e.p,x:e.x,nt:norm(e.t),np:norm(e.p),nx:norm(e.x),site:site,label:label,root:root};});}
function load(cb){if(idx)return cb();if(loading)return;loading=true;var sc=document.createElement("script");sc.src=base+"js/search-index.js";sc.onload=function(){idx=prep(window.MTS_IDX,SELF,"",base);cb();};document.head.appendChild(sc);}
/* index des autres sites : chargés l'un après l'autre (ils utilisent tous la même variable MTS_IDX) */
function loadOthers(){if(other||otherLoading)return;otherLoading=true;var acc=[],todo=SITES.filter(function(x){return x[0]!==SELF;});
 function next(){var x=todo.shift();if(!x){other=acc;otherLoading=false;if(inp.value)run();return;}
  var root="https://"+x[0]+".montirsportif.com/",sc=document.createElement("script"),done=false;
  function fin(ok){if(done)return;done=true;if(ok&&window.MTS_IDX)acc=acc.concat(prep(window.MTS_IDX,x[0],x[1],root));else otherFail++;sc.remove();next();}
  sc.src=root+"js/search-index.js";sc.onload=function(){fin(true);};sc.onerror=function(){fin(false);};setTimeout(function(){fin(false);},8000);
  window.MTS_IDX=null;document.head.appendChild(sc);}
 next();}
function open(q){q=typeof q==="string"?q:"";o.classList.add("open");document.documentElement.style.overflow="hidden";inp.value=q;res.innerHTML='<div class="srch-msg">Tapez un ou plusieurs mots.</div>';setTimeout(function(){inp.focus();},30);load(function(){loadOthers();if(inp.value)run();});}
function close(){o.classList.remove("open");document.documentElement.style.overflow="";btn.focus();}
function snip(e,ws){var i=-1;for(var k=0;k<ws.length&&i<0;k++)i=e.nx.indexOf(ws[k]);var a=Math.max(0,i-60),t=e.x.slice(a,a+190);var h=esc(t);
 ws.forEach(function(w){var n=norm(t),out="",p=0,j;while((j=n.indexOf(w,p))>=0){out+=esc(t.slice(p,j))+"<mark>"+esc(t.slice(j,j+w.length))+"</mark>";p=j+w.length;}h=out+esc(t.slice(p));});
 return(a>0?"… ":"")+h+(a+190<e.x.length?" …":"");}
function score(list,ws){var r=[];(list||[]).forEach(function(e){var sc=0;for(var k=0;k<ws.length;k++){var w=ws[k],ok=false;if(e.nt.indexOf(w)>=0){sc+=10;ok=true;}if(e.np.indexOf(w)>=0){sc+=3;ok=true;}var c=e.nx.split(w).length-1;if(c){sc+=Math.min(c,5);ok=true;}if(!ok)return;}r.push([sc,e]);});r.sort(function(a,b){return b[0]-a[0];});return r;}
function item(e,ws){return'<a href="'+e.root+e.u+'"><b>'+(e.label?'<span class="srch-site">'+esc(e.label)+'</span>':'')+esc(e.t)+'</b><small>'+esc(e.p)+'</small><p>'+snip(e,ws)+'</p></a>';}
function run(){if(!idx){res.innerHTML='<div class="srch-msg">Chargement…</div>';return;}
 var ws=norm(inp.value).split(/\s+/).filter(function(w){return w.length>1;});sel=-1;
 if(!ws.length){res.innerHTML='<div class="srch-msg">Tapez un ou plusieurs mots.</div>';return;}
 var r=score(idx,ws),h='<div class="srch-h">Sur ce site</div>';
 h+=r.length?r.slice(0,20).map(function(x){return item(x[1],ws);}).join("")+(r.length>20?'<div class="srch-msg">'+r.length+' résultats sur ce site : précisez la recherche.</div>':""):'<div class="srch-msg">Aucun résultat sur ce site pour « '+esc(inp.value)+' ».</div>';
 h+='<div class="srch-h">Sur les autres sites MonTirSportif</div>';
 if(other){var q=score(other,ws);h+=q.length?q.slice(0,15).map(function(x){return item(x[1],ws);}).join("")+(q.length>15?'<div class="srch-msg">'+q.length+' résultats sur les autres sites : précisez la recherche.</div>':""):'<div class="srch-msg">Aucun résultat sur les autres sites.</div>';
  if(otherFail)h+='<div class="srch-msg">'+(otherFail===SITES.length-1?'Les autres sites ne sont pas accessibles (hors connexion ?).':'Certains sites n’ont pas pu être consultés.')+'</div>';}
 else h+='<div class="srch-msg">Recherche en cours sur les autres sites…</div>';
 res.innerHTML=h;}
function mark(){var a=res.querySelectorAll("a");a.forEach(function(x,i){x.classList.toggle("sel",i===sel);});if(a[sel])a[sel].scrollIntoView({block:"nearest"});}
window.mtsSearch=open;
btn.addEventListener("click",open);
o.querySelector(".srch-top button").addEventListener("click",close);
o.addEventListener("click",function(e){if(e.target===o)close();if(e.target.closest("a"))close();});
inp.addEventListener("input",run);
inp.addEventListener("keydown",function(e){var a=res.querySelectorAll("a");
 if(e.key==="ArrowDown"){sel=Math.min(sel+1,a.length-1);mark();e.preventDefault();}
 else if(e.key==="ArrowUp"){sel=Math.max(sel-1,0);mark();e.preventDefault();}
 else if(e.key==="Enter"){var t=a[sel<0?0:sel];if(t){close();location.href=t.href;}}});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&o.classList.contains("open"))close();
 else if(!o.classList.contains("open")&&(e.key==="/"||(e.key==="k"&&(e.ctrlKey||e.metaKey)))&&!/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||""))){e.preventDefault();open();}});
var tt=document.createElement("button");tt.type="button";tt.className="totop";tt.setAttribute("aria-label","Haut de page");tt.title="Haut de page";tt.innerHTML="&#8593;";document.body.appendChild(tt);
tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
function tog(){tt.classList.toggle("on",window.scrollY>600);}window.addEventListener("scroll",tog,{passive:true});tog();
})();
