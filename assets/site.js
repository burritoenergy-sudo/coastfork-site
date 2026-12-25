/* Coast Fork Weekly: shared navigation, campaign bar and back-to-top.
   CAMPAIGN: to end or replace the campaign, set on:false (or change the text). Nothing else needs editing. */
(function(){
var CAMPAIGN={on:false,ends:'2026-12-25T00:00:00-08:00',href:'/challenge/',
  html:'🎄 <b>You subscribe free. We donate $1</b><span class="lg"> to a good cause in your town</span>. <span id="cfw-camp-score"></span> <u>How it works ›</u>'};
var LINKS=[['Latest issue','/latest/'],['Events','/events/'],['Fun Pages','/fun/001/'],['Archive','/archive/'],['Send news','/share/'],['About','/about/'],['Advertise','/advertise/']];
var b=document.body;b.classList.add('cfw');
var top=document.createDocumentFragment();
if(CAMPAIGN.on&&Date.now()<Date.parse(CAMPAIGN.ends)&&!/^\/(challenge|cottagegrove|creswell)\//.test(location.pathname)){
  var c=document.createElement('a');c.id='cfw-camp';c.href=CAMPAIGN.href;c.innerHTML=CAMPAIGN.html;top.appendChild(c);
  fetch('/challenge/scores.json?'+Date.now()).then(function(r){return r.json()}).then(function(s){
    var cg=Math.min(s.cap,s.cottagegrove+Math.ceil(s.unpicked/2)),cr=Math.min(s.cap,s.creswell+Math.floor(s.unpicked/2));
    var e=document.getElementById('cfw-camp-score');if(e)e.innerHTML='Cottage Grove <b>$'+cg+'</b> · Creswell <b>$'+cr+'</b>.';}).catch(function(){});
}
var n=document.createElement('nav');n.id='cfw-nav';n.setAttribute('aria-label','Main');
n.innerHTML='<div class="in"><a class="brand" href="/">Coast Fork <i>Weekly</i></a><div class="links">'+LINKS.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>'}).join('')+'</div><button type="button" aria-expanded="false">Menu</button><a class="sub" href="/#subscribe">Subscribe<span> free</span></a></div>';
top.appendChild(n);b.insertBefore(top,b.firstChild);
var btn=n.querySelector('button');btn.addEventListener('click',function(){var o=n.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
var t=document.createElement('button');t.id='cfw-top';t.type='button';t.setAttribute('aria-label','Back to top');t.textContent='↑';
t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});b.appendChild(t);
window.addEventListener('scroll',function(){t.classList.toggle('show',window.scrollY>900)},{passive:true});
})();
