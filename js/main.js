'use strict';
// Navbar scroll
const nav = document.querySelector('.nav');
if(nav) window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>20),{passive:true});

// Mobile menu
const burger = document.querySelector('.nav__burger');
const mob = document.querySelector('.mob');
if(burger&&mob) burger.addEventListener('click',()=>{
  const o=mob.classList.toggle('open');
  burger.setAttribute('aria-expanded',o);
  document.body.style.overflow=o?'hidden':'';
});

// Search overlay
const srchBtns=document.querySelectorAll('[data-search]');
const srchOv=document.querySelector('.srch-ov');
const srchCls=document.querySelector('.srch-cls');
const srchInp=document.querySelector('.srch-inp');
function openSearch(){if(!srchOv)return;srchOv.classList.add('open');if(srchInp)srchInp.focus();document.body.style.overflow='hidden';}
function closeSearch(){if(!srchOv)return;srchOv.classList.remove('open');document.body.style.overflow='';}
srchBtns.forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openSearch();}));
if(srchCls) srchCls.addEventListener('click',closeSearch);
if(srchOv) srchOv.addEventListener('click',e=>{if(e.target===srchOv)closeSearch();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeSearch();
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();openSearch();}
});
document.querySelectorAll('.srch-hint').forEach(h=>h.addEventListener('click',()=>{
  if(srchInp)srchInp.value=h.textContent.trim();
}));

// Progress bar
const pgbar=document.querySelector('.pgbar');
if(pgbar) window.addEventListener('scroll',()=>{
  const h=document.documentElement,s=h.scrollTop||document.body.scrollTop,
        t=h.scrollHeight-h.clientHeight;
  pgbar.style.width=(t>0?(s/t)*100:0)+'%';
},{passive:true});

// Back to top
const btt=document.querySelector('.btt');
if(btt){
  window.addEventListener('scroll',()=>btt.classList.toggle('show',scrollY>400),{passive:true});
  btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}

// Reveal on scroll
const rvEls=document.querySelectorAll('.rv');
if(rvEls.length){
  const obs=new IntersectionObserver((entries)=>entries.forEach((e,i)=>{
    if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*70);obs.unobserve(e.target);}
  }),{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
  rvEls.forEach(el=>obs.observe(el));
}

// Checklist
document.querySelectorAll('.clb').forEach(b=>b.addEventListener('click',()=>{
  b.classList.toggle('ck');
  const span=b.closest('.cli')?.querySelector('span');
  if(span) span.style.textDecoration=b.classList.contains('ck')?'line-through':'';
}));

// TOC auto-build + highlight
const tocList=document.querySelector('.toc');
const artHeadings=document.querySelectorAll('.art-body h2');
if(tocList&&artHeadings.length){
  tocList.innerHTML='';
  artHeadings.forEach((h,i)=>{
    if(!h.id)h.id='s'+i;
    const item=document.createElement('div');
    item.className='toc-i';item.dataset.t=h.id;item.textContent=h.textContent;
    tocList.appendChild(item);
    item.addEventListener('click',()=>h.scrollIntoView({behavior:'smooth',block:'start'}));
  });
  const to=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting) tocList.querySelectorAll('.toc-i').forEach(i=>i.classList.toggle('on',i.dataset.t===e.target.id));
  }),{threshold:0.4,rootMargin:'-20% 0px -70% 0px'});
  artHeadings.forEach(h=>to.observe(h));
}

// Newsletter
document.querySelectorAll('form.nl-form').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const inp=form.querySelector('.nl-inp'),btn=form.querySelector('.btn');
    if(inp&&inp.value.includes('@')){
      const orig=btn.textContent;
      btn.textContent='✓ You are in!';btn.style.background='var(--green)';inp.value='';
      setTimeout(()=>{btn.textContent=orig;btn.style.background='';},3000);
    }
  });
});

// Filter tabs
document.querySelectorAll('.filter-bar').forEach(bar=>{
  bar.querySelectorAll('.ftab').forEach(t=>t.addEventListener('click',()=>{
    bar.querySelectorAll('.ftab').forEach(x=>x.classList.remove('on'));
    t.classList.add('on');
  }));
});
