(function(){
 const body=document.body;
 const params=new URLSearchParams(location.search);
 const saved=localStorage.getItem('russeli-lang');
 const initial=params.get('lang')||saved||'fi';
 function setLang(lang){body.classList.toggle('en',lang==='en');document.documentElement.lang=lang;localStorage.setItem('russeli-lang',lang);document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',b.dataset.lang===lang?'true':'false')});}
 setLang(initial);
 document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
 const toggle=document.querySelector('.mobile-toggle'),nav=document.querySelector('.navlinks');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open?'true':'false')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
 const intro=document.getElementById('brand-intro');
 if(intro){const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;const seen=localStorage.getItem('russeli-intro-seen');if(reduce||seen){intro.remove()}else{localStorage.setItem('russeli-intro-seen','1');window.setTimeout(()=>intro.classList.add('is-leaving'),1900);window.setTimeout(()=>intro.remove(),2500)}}
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.navlinks a').forEach(a=>{const href=a.getAttribute('href')||'';if(href.endsWith(current))a.setAttribute('aria-current','page')});
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
