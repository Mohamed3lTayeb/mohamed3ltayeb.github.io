(function(){
var reels=["maeP2aLKjsg","dI36NWoYn94","5hVdz-OmIQM","jqstgLhX93c","3wzCdEH03Zo"];
function init(){
  var work=document.getElementById("work"), film=document.getElementById("film");
  if(!work||!film){setTimeout(init,300);return;}
  if(document.getElementById("work-tabs"))return;
  var bar=document.createElement("div");bar.id="work-tabs";bar.className="work-tabs wrap";
  bar.innerHTML='<button type="button" data-tab="social" class="wt-btn wt-active">Social Media</button><button type="button" data-tab="reels" class="wt-btn">Reels</button><button type="button" data-tab="long" class="wt-btn">Long Video</button>';
  work.parentNode.insertBefore(bar,work);
  var sec=document.createElement("section");sec.id="reels";sec.className="section";sec.style.display="none";
  var cards=reels.map(function(id){
    return '<button type="button" class="reel-card" data-id="'+id+'" aria-label="Play reel"><img src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt="" loading="lazy"><span class="reel-play"></span></button>';
  }).join("");
  sec.innerHTML='<div class="wrap"><header class="sec-head"><span class="sec-label">Reels</span><h2>Short-form edits</h2><p class="sec-line">Tap any reel to play it here</p></header><div class="reels-grid">'+cards+'</div></div>';
  work.parentNode.insertBefore(sec,film);
  var panels={social:work,reels:sec,long:film};
  film.style.display="none";
  bar.addEventListener("click",function(e){
    var btn=e.target.closest(".wt-btn");if(!btn)return;
    bar.querySelectorAll(".wt-btn").forEach(function(b){b.classList.toggle("wt-active",b===btn);});
    Object.keys(panels).forEach(function(k){panels[k].style.display=(k===btn.dataset.tab)?"":"none";});
    requestAnimationFrame(function(){var y=panels[btn.dataset.tab].getBoundingClientRect().top+window.scrollY-96;window.scrollTo({top:Math.max(0,y),behavior:"smooth"});});
  });
  sec.addEventListener("click",function(e){
    var card=e.target.closest(".reel-card");if(!card||card.dataset.playing)return;
    card.dataset.playing="1";
    card.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+card.dataset.id+'?autoplay=1&rel=0" title="Reel" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
document.addEventListener("click",function(e){
  if(e.detail===1){var s=window.getSelection();if(s&&!s.isCollapsed)s.removeAllRanges();}
});
(function(){
function addLinks(){
  var c=document.getElementById("contact");if(!c){setTimeout(addLinks,300);return;}
  if(document.getElementById("social-links"))return;
  var d=document.createElement("div");d.id="social-links";d.className="social-links";
  d.innerHTML='<a href="https://wa.me/201226126723" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.linkedin.com/in/mohamedeltayeb-work/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.behance.net/mohamedeltayeb15" target="_blank" rel="noopener">Behance</a>';
  var wrap=c.querySelector(".wrap")||c;wrap.appendChild(d);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addLinks);else addLinks();
})();
(function(){
function clean(){
  var c=document.getElementById("contact");if(!c){setTimeout(clean,300);return;}
  c.querySelectorAll("a").forEach(function(a){
    if(a.closest("#social-links"))return;
    var t=(a.textContent||"").trim();
    if(t==="WhatsApp"||/^01\d{9}$/.test(t.replace(/\s/g,""))){
      var row=a.closest("li")||a.parentElement;if(row)row.style.display="none";
    }
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",clean);else clean();
})();
(function(){
function group(){
  var c=document.getElementById("contact"),s=document.getElementById("social-links");
  if(!c||!s){setTimeout(group,300);return;}
  c.querySelectorAll("p,span,div,li").forEach(function(el){
    if(el.children.length===0&&(el.textContent||"").trim()==="Asyut, Egypt"){
      el.style.marginTop="26px";el.style.fontSize="13.5px";el.style.opacity=".75";
      s.parentNode.insertBefore(el,s.nextSibling);
    }
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",group);else group();
})();
(function(){
function heroTop(){
  var h=document.querySelector(".hero");if(!h){setTimeout(heroTop,300);return;}
  if(document.getElementById("hero-top"))return;
  var d=document.createElement("div");d.id="hero-top";d.className="hero-top wrap";
  d.innerHTML='<span class="avail"><span class="avail-dot"></span>Available for freelance work</span><nav class="hero-nav"><a href="#work-tabs">Work</a><a href="#craft">Services</a><a href="#contact">Contact</a></nav>';
  h.insertBefore(d,h.firstChild);
  var h1=h.querySelector("h1");
  if(h1&&!document.getElementById("hero-tag")){
    var t=document.createElement("p");t.id="hero-tag";t.className="hero-tag";
    t.textContent="Social design and video for food brands";
    h1.parentNode.insertBefore(t,h1.nextSibling);
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",heroTop);else heroTop();
})();
