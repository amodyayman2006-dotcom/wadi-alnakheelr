(function(){
var $=function(s){return document.querySelector(s)};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.addEventListener('load',function(){setTimeout(function(){$('#loader').classList.add('hide')},500)});
setTimeout(function(){$('#loader').classList.add('hide')},3500);

var nav=$('#nav'),menu=$('#menu'),burger=$('#burger'),topb=$('#top-btn'),bg=$('[data-parallax]');
function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
menu.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
var tick=false;
function onScroll(){
  var y=window.scrollY;
  nav.classList.toggle('solid',y>60);
  topb.classList.toggle('show',y>600);
  if(!reduce&&bg&&y<window.innerHeight*1.2)bg.style.transform='translate3d(0,'+(y*.35)+'px,0)';
  tick=false;
}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
topb.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);var c=e.target.querySelector('[data-count]');if(c)count(c)}})},{threshold:.15});
  els.forEach(function(el,i){el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
}else{els.forEach(function(e){e.classList.add('in')});document.querySelectorAll('[data-count]').forEach(count)}
function count(c){
  var to=+c.dataset.count,t0=null;
  if(reduce){c.textContent=to;return}
  (function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now());
}

var imgs=[].slice.call(document.querySelectorAll('.g img')),idx=0,lb=$('#lb'),li=$('#lb-img'),lc=$('#lb-cap'),last=null;
function show(i){idx=(i+imgs.length)%imgs.length;li.src=imgs[idx].src;li.alt=imgs[idx].alt;lc.textContent=imgs[idx].alt+'  ('+(idx+1)+'/'+imgs.length+')'}
function open(i){last=document.activeElement;show(i);lb.hidden=false;document.body.style.overflow='hidden';$('#lb-x').focus()}
function close(){lb.hidden=true;document.body.style.overflow='';if(last)last.focus()}
document.querySelectorAll('.g').forEach(function(b){b.addEventListener('click',function(){open(+b.dataset.i)})});
$('#lb-x').addEventListener('click',close);
$('#lb-next').addEventListener('click',function(){show(idx+1)});
$('#lb-prev').addEventListener('click',function(){show(idx-1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx+1);if(e.key==='ArrowRight')show(idx-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(idx+(d<0?1:-1))});
})();
