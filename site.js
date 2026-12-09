/* Shared: mobile menu + back to top */
(function(){
  var head=document.querySelector('.site-head'), nav=head&&head.querySelector('nav');
  if(head&&nav&&!head.querySelector('.menu-btn')){
    var da=document.documentElement.lang==='da';
    nav.id=nav.id||'main-nav';
    var b=document.createElement('button');
    b.type='button'; b.className='menu-btn'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',nav.id);
    b.setAttribute('aria-label',da?'Menu':'Menu');
    b.innerHTML='<span></span><span></span><span></span>';
    head.insertBefore(b,nav);
    b.addEventListener('click',function(){ var o=head.classList.toggle('menu-open'); b.setAttribute('aria-expanded',String(o)); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&head.classList.contains('menu-open')){ head.classList.remove('menu-open'); b.setAttribute('aria-expanded','false'); b.focus(); } });
  }
  if(document.querySelector('.cs')){
    var t=document.createElement('button'); t.type='button'; t.className='to-top';
    t.setAttribute('aria-label',document.documentElement.lang==='da'?'Til toppen':'Back to top'); t.innerHTML='&#8593;';
    document.body.appendChild(t);
    t.addEventListener('click',function(){ window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); });
    var on=false; window.addEventListener('scroll',function(){ var s=scrollY>1200; if(s!==on){ on=s; t.classList.toggle('show',s); } },{passive:true});
  }
})();
