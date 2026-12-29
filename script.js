const header=document.getElementById('header'),nav=document.getElementById('site-nav'),menu=document.querySelector('.menu-btn');
const closeNav=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')};
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeNav();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
function onScroll(){header.classList.toggle('scrolled',scrollY>60)}window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('enquiry-form');
if(form){const result=document.getElementById('enquiry-result'),status=document.getElementById('result-status'),topic=document.getElementById('topic');let enquiry='';
const incoming=new URLSearchParams(location.search).get('topic');if(incoming&&[...topic.options].some(x=>x.value===incoming))topic.value=incoming;
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{topic.value=a.dataset.topic}));
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);enquiry='FaveFund enquiry: '+d.get('topic')+'\n\nName: '+d.get('name')+'\nEmail: '+d.get('email')+'\nOrganisation: '+(d.get('company')||'Not provided')+'\n\n'+d.get('message');result.hidden=false;status.textContent='Your enquiry is ready to copy or download. It has not been submitted.'});
document.querySelector('#copy-enquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(enquiry);status.textContent='Copied. Your enquiry has not been sent.'}catch{status.textContent='Use Download enquiry to save your text.'}});
document.querySelector('#download-enquiry').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([enquiry],{type:'text/plain'})),a=document.createElement('a');a.href=url;a.download='favefund-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Enquiry prepared for download. It has not been sent.'});}
const search=document.querySelector('#search-programmes');
if(search){const type=document.querySelector('#programme-type'),stage=document.querySelector('#programme-stage'),cards=[...document.querySelectorAll('.directory-card')],counter=document.querySelector('#programme-count'),empty=document.querySelector('.directory-empty');
function apply(){let n=0;const q=search.value.trim().toLowerCase();cards.forEach(c=>{const match=(!q||c.textContent.toLowerCase().includes(q))&&(!type.value||c.dataset.type===type.value)&&(!stage.value||c.dataset.stage.split(' ').includes(stage.value));c.hidden=!match;if(match)n++});counter.textContent=n+' '+(n===1?'programme':'programmes');empty.classList.toggle('show',n===0)}
[search,type,stage].forEach(x=>x.addEventListener(x===search?'input':'change',apply));
document.querySelector('#reset-programmes').addEventListener('click',()=>{search.value='';type.value='';stage.value='';apply();search.focus()});
const focus=new URLSearchParams(location.search).get('focus');if(['funding','build','partnership'].includes(focus)){type.value=focus}apply();}
