(function(){
var d=document,parts=location.pathname.split("/").filter(Boolean),slug=parts[parts.length-1]==="index.html"?parts[parts.length-2]:parts[parts.length-1];
var S=window.SITES[slug];if(!S)return;
d.body.className="t-"+S.theme;d.title=S.name+" | "+S.kind+" (demo)";
var fl=d.createElement("link");fl.rel="stylesheet";fl.href=window.FONTS[S.theme];d.head.appendChild(fl);
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
if(S.vars)Object.keys(S.vars).forEach(function(k){d.body.style.setProperty("--"+k,S.vars[k])});
var tel="tel:+1"+S.phone.replace(/\D/g,"");
var q=encodeURIComponent(S.address);
var dir="https://www.google.com/maps/dir/?api=1&destination="+q;
var h='';
h+='<div class="demo">Demo concept made for '+esc(S.name)+'. Not the official site.</div>';
h+='<header class="hero"><div class="wrap"><div class="top"><nav aria-label="Sections"><a href="#about">About</a><a href="#list">'+esc(S.listTitle)+'</a><a href="#visit">Hours and directions</a></nav><a class="pill" href="'+tel+'">'+esc(S.phone)+'</a></div>';
h+='<p class="kind">'+esc(S.kind)+'</p><h1 class="mark" aria-label="'+esc(S.name)+'"><span aria-hidden="true" id="mk">'+esc(S.short||S.name)+'</span></h1>';
h+='<div class="hero-foot"><p>'+esc(S.tagline)+'</p><div class="actions"><a class="btn solid" href="'+tel+'">'+esc(S.cta||"Call now")+'</a><a class="btn line" href="'+dir+'">Get directions</a></div></div></div></header><div class="edge" aria-hidden="true"></div>';
h+='<main><div class="wrap"><ul class="chips" aria-label="Good to know">'+S.chips.map(function(c,i){return'<li'+(i==0?' class="key"':'')+'>'+esc(c)+'</li>'}).join('')+'</ul>';
h+='<section class="story" id="about"><h2>'+esc(S.headline)+'</h2><div>'+S.story.map(function(p){return'<p>'+esc(p)+'</p>'}).join('')+'</div></section></div>';
var half=Math.ceil(S.items.length/2);
function col(a,o){return'<div>'+a.map(function(it,i){return'<div class="item'+((i+o)==0?' star':'')+'"><h3>'+esc(it[0])+'</h3><p>'+esc(it[1])+'</p></div>'}).join('')+'</div>'}
h+='<section class="board" id="list"><div class="wrap"><h2>'+esc(S.listTitle)+'</h2><p class="sub">'+esc(S.listSub)+'</p><div class="items">'+col(S.items.slice(0,half),0)+col(S.items.slice(half),half)+'</div><p class="fine">Sample list for this demo. The final site would use the business\'s own services and prices.</p></div></section>';
h+='<section class="visit" id="visit"><div class="wrap vgrid"><div><h2>'+esc(S.visitTitle||"Come see us")+'</h2><p class="addr">'+esc(S.address)+'</p><p class="hint">'+esc(S.hint||"")+'</p><table aria-label="Opening hours"><tbody>'+S.hours.map(function(r){return'<tr data-days="'+r[2]+'"><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><div class="actions"><a class="btn solid" href="'+tel+'">Call '+esc(S.phone)+'</a><a class="btn line" href="'+dir+'">Get directions</a></div></div>';
h+='<div class="map"><iframe loading="lazy" title="Map showing '+esc(S.name)+'" src="https://www.google.com/maps?q='+q+'&output=embed"></iframe></div></div></section></main>';
h+='<footer><div class="wrap"><div><strong>'+esc(S.name)+'</strong><br>'+esc(S.address)+'</div><div>'+esc(S.phone)+'<br><small>Demo website concept, not published by the business.</small></div></div></footer>';
d.body.insertAdjacentHTML("afterbegin",h);
var mk=d.getElementById("mk"),t=mk.textContent;mk.textContent="";
var n=0;t.split(" ").forEach(function(w,wi){if(wi)mk.appendChild(d.createTextNode(" "));var ws=d.createElement("span");ws.style.whiteSpace="nowrap";ws.style.display="inline-block";w.split("").forEach(function(ch){var s=d.createElement("span");s.className="l";s.textContent=ch;s.style.animationDelay=(n++*0.04)+"s";ws.appendChild(s)});mk.appendChild(ws)});
var day=String(new Date().getDay());
d.querySelectorAll("tr[data-days]").forEach(function(r){if(r.dataset.days.split(",").indexOf(day)>-1)r.classList.add("today")});
})();
