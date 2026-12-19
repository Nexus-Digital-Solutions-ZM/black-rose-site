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
