(function(){
var d=document,r=d.documentElement;r.classList.add('js');
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function wrap(node){[].slice.call(node.childNodes).forEach(function(n){if(n.nodeType===3){var f=d.createDocumentFragment();n.nodeValue.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(' '))}else{var w=d.createElement('span');w.className='wd';w.setAttribute('aria-hidden','true');p.split('').forEach(function(c){var s=d.createElement('span');s.className='ch';s.textContent=c;w.appendChild(s)});f.appendChild(w)}});n.parentNode.replaceChild(f,n)}else if(n.nodeType===1&&n.tagName!=='EM'){wrap(n)}})}
d.querySelectorAll('.head h2,.contact h2').forEach(function(h){var s=h.textContent.trim().replace(/\s+/g,' ');h.setAttribute('aria-label',s);h.classList.add('tt');h.innerHTML='<span class="tx">'+h.innerHTML+'</span>';var tx=h.firstChild;wrap(tx)});
function type(box){var list=box.querySelectorAll?box.querySelectorAll('.tt'):[];[].forEach.call(list,function(h){if(h.dataset.t)return;h.dataset.t=1;h.classList.remove('rst');var chs=h.querySelectorAll('.ch');
[].forEach.call(chs,function(x,i){x.style.setProperty('--i',i)});
function on(){[].forEach.call(chs,function(x){x.classList.add('on')})}
if(rm||!chs.length){on();h.classList.add('fin');return}
setTimeout(function(){on();setTimeout(function(){h.classList.add('fin')},chs.length*60+500)},150)})}
function reset(h){h.classList.add('rst');h.classList.remove('fin');[].forEach.call(h.querySelectorAll('.ch'),function(x){x.classList.remove('on')});delete h.dataset.t}
var tbox=[].slice.call(d.querySelectorAll('.head,.contact .wrap'));
var els=[].slice.call(d.querySelectorAll('.reveal,.ring'));
if('IntersectionObserver' in window&&!rm){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');type(e.target);io.unobserve(e.target)}})},{threshold:.12});
els.forEach(function(el){io.observe(el)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){type(e.target)}else{[].forEach.call(e.target.querySelectorAll('.tt'),reset)}})},{threshold:.35});
tbox.forEach(function(el){io2.observe(el)});
}else{els.forEach(function(el){el.classList.add('in')});tbox.forEach(function(el){type(el)})}
var hd=d.querySelector('header'),mb=d.querySelector('.menu');
if(hd&&mb){mb.addEventListener('click',function(){var o=hd.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
[].forEach.call(hd.querySelectorAll('nav a'),function(a){a.addEventListener('click',function(){hd.classList.remove('open');mb.setAttribute('aria-expanded',false)})});
addEventListener('resize',function(){if(innerWidth>860)hd.classList.remove('open')})}
var pb=d.querySelector('.pbar');
function sp(){var h=r.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',sp,{passive:true});sp();
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
r.classList.add('js-cursor');
var cr=d.querySelector('.cr'),x=0,y=0,rx=0,ry=0,seen=false;
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;if(!seen){seen=true;rx=x;ry=y;d.body.classList.add('cur-on')}},{passive:true});
(function loop(){rx+=(x-rx)*.2;ry+=(y-ry)*.2;cr.style.transform='translate3d('+rx+'px,'+ry+'px,0)';requestAnimationFrame(loop)})();
d.addEventListener('mouseover',function(e){cr.classList.toggle('hov',!!(e.target.closest&&e.target.closest('a,button,.btn,.proj,.tcard,.edc,.cc')))});
d.addEventListener('mousedown',function(){cr.classList.add('dn')});
d.addEventListener('mouseup',function(){cr.classList.remove('dn')});
r.addEventListener('mouseleave',function(){d.body.classList.remove('cur-on')});
r.addEventListener('mouseenter',function(){if(seen)d.body.classList.add('cur-on')});
}
})();
