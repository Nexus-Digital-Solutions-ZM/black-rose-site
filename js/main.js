(function(){
var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
function setMenu(open){btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open)}
btn.addEventListener('click',function(e){e.stopPropagation();setMenu(btn.getAttribute('aria-expanded')!=='true')});
nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',function(e){if(!e.target.closest('.site-header'))setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);btn.focus()}});
window.matchMedia('(min-width:900px)').addEventListener('change',function(m){if(m.matches)setMenu(false)});
var tabs=document.getElementById('tabs');
if(tabs){
var chips=document.querySelectorAll('.chip');
var show=function(k){
tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.k===k))});
chips.forEach(function(c){c.hidden=!(k==='all'||c.dataset.cat===k)});
};
tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(b.dataset.k);history.replaceState(null,'',b.dataset.k==='all'?location.pathname:'#'+b.dataset.k)});
var start=location.hash.slice(1);
show(tabs.querySelector('[data-k="'+start+'"]')?start:'all');
window.addEventListener('hashchange',function(){var k=location.hash.slice(1);if(tabs.querySelector('[data-k="'+k+'"]'))show(k)});
}
var f=document.getElementById('qf');
if(f){f.addEventListener('submit',function(e){
e.preventDefault();
var v=function(i){return document.getElementById(i).value.trim()};
var body='Name: '+v('n')+'\nPhone: '+v('p')+'\nService: '+v('s')+'\n\n'+v('d');
document.getElementById('note').textContent='Opening your email app. If nothing opens, call +260974881480.';
window.location.href='mailto:josiastembo00@gmail.com?subject='+encodeURIComponent('Enquiry: '+v('s'))+'&body='+encodeURIComponent(body);
})}
})();
(function(){
var d=document,de=d.documentElement,h=d.querySelector('.site-header');
var t=d.createElement('button');t.className='totop';t.type='button';t.setAttribute('aria-label','Back to top');t.textContent='\u2191';
t.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};d.body.appendChild(t);
function onS(){var y=window.scrollY||0,el=d.querySelector('[data-v].show .hero,[data-v].show .pagehead')||d.querySelector('.hero,.pagehead'),past=el?el.getBoundingClientRect().bottom<60:y>700,f=d.querySelector('.callfab'),mx=de.scrollHeight-innerHeight;
if(h){h.classList.toggle('scrolled',y>12);h.style.setProperty('--p',mx>0?Math.min(1,y/mx):0)}
t.classList.toggle('on',past);if(f)f.classList.toggle('on',past)}
window.addEventListener('scroll',onS,{passive:true});window.addEventListener('hashchange',function(){setTimeout(onS,80)});onS();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
de.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var n=e.target;n.classList.add('in');io.unobserve(n);setTimeout(function(){n.classList.remove('rv','in');n.style.transitionDelay=''},900)}})},{threshold:.12});
d.querySelectorAll('.card,.chip,.why li,.section .wrap>h2,.split>div').forEach(function(n,i){n.classList.add('rv');n.style.transitionDelay=(i%4)*70+'ms';io.observe(n)});
}
})();
(function(){
var d=document;
var k=d.createElement('a');k.className='callfab';k.href='https://wa.me/260974881480?text='+encodeURIComponent('Hello Blackrose Events, I\'d like to enquire about your services.');k.target='_blank';k.rel='noopener noreferrer';k.setAttribute('aria-label','Chat with Blackrose Events on WhatsApp');
k.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
d.body.appendChild(k);
d.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.card');if(!c)return;var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
var hero=d.querySelector('.hero');
if(hero)for(var i=0;i<18;i++){var s=d.createElement('i');s.className='spk';s.style.left=(4+Math.random()*92)+'%';s.style.top=(8+Math.random()*84)+'%';s.style.animationDelay=(Math.random()*5)+'s';s.style.animationDuration=(3.5+Math.random()*3)+'s';hero.appendChild(s)}
window.dispatchEvent(new Event('scroll'));
})();
