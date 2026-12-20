document.documentElement.classList.add('js');
const progress=document.querySelector('.progress'), hero=document.querySelector('.hero');
let pending=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function progressUpdate(){const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?scrollY/max:0;progress.style.transform='scaleX('+Math.max(0,Math.min(1,pct))+')';if(!reduce)hero.style.setProperty('--hero-y',Math.min(scrollY,450)*.045+'px');pending=false;}
function requestProgress(){if(!pending){pending=true;requestAnimationFrame(progressUpdate)}}
addEventListener('scroll',requestProgress,{passive:true});addEventListener('resize',requestProgress);requestProgress();
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}})},{threshold:.10,rootMargin:'0px 0px -8px 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('article.module')];
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>f.setAttribute('aria-pressed',f===b));let n=0;cards.forEach(card=>{card.hidden=b.dataset.filter!=='all'&&card.dataset.category!==b.dataset.filter;if(!card.hidden){n++;card.classList.add('shown')}});document.querySelector('#results').textContent=n+(n===1?' competition':' competitions');requestProgress()}));
if(!reduce&&matchMedia('(pointer:fine)').matches){cards.forEach(card=>{const art=card.querySelector('.card-art');card.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5)*14+'px');art.style.setProperty('--my',((e.clientY-b.top)/b.height-.5)*14+'px')});card.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','0px');art.style.setProperty('--my','0px')})})}
function updateCountdown(){document.querySelectorAll('.count').forEach(el=>{const delta=Date.parse(el.dataset.end)-Date.now();if(delta<=0){el.textContent='Deadline passed';return}const m=Math.floor(delta/60000),d=Math.floor(m/1440),h=Math.floor(m%1440/60),min=m%60;el.textContent=(d?d+'d ':'')+h+'h '+min+'m remaining'})}
updateCountdown();setInterval(updateCountdown,60000);

const detailsData=COMPETITIONS;
// Keep each card and its modal connected to the same registration form.
for (const card of document.querySelectorAll('[data-module]')) {
 const data=detailsData[card.dataset.module];
 if(data) card.querySelector('.card-bottom a').href=data.registration;
}
const detailDialog=document.querySelector('#module-dialog');
const byId=name=>document.getElementById(name);
let previousTrigger=null;
const node=(tag,cls,value)=>{let el=document.createElement(tag);if(cls)el.className=cls;if(value)el.textContent=value;return el};
function openCompetition(key,trigger){
 const data=detailsData[key];if(!data)return;
 previousTrigger=trigger;
 const card=trigger.closest('.module'),style=getComputedStyle(card);
 detailDialog.style.setProperty('--modal-accent',style.getPropertyValue('--card'));
 detailDialog.style.setProperty('--modal-ink',style.color);
 byId('dialog-title').textContent=data.title;
 byId('dialog-subtitle').textContent=data.subtitle;
 byId('dialog-intro').textContent=data.intro;
 const facts=byId('dialog-facts');facts.replaceChildren();
 [['Event date',data.date],['Venue',data.venue],['Registration closes',data.deadline],['Entry fee','Rs. '+data.fee]].forEach(([label,value])=>{
   const item=node('div','dialog-fact');item.append(node('span','',label),node('b','',value));facts.append(item)
 });
 const topic=byId('dialog-topic');topic.replaceChildren();
 if(data.topic){
   const panel=node('div','speech-topic'),ur=node('strong','',data.topic);ur.dir='rtl';ur.lang='ur';
   panel.append(node('p','topic-label','Speech topic'),ur,node('p','',data.roman),node('p','',data.translation));topic.append(panel)
 }
 const submission=byId('dialog-submission');submission.replaceChildren();
 if(data.reel){
   const panel=node('div','submission-note');
   panel.append(node('b','','Reel submission'),node('p','',REEL_SUBMISSION_URL ? 'Submit your completed reel before 24 December using the separate submission form.' : 'A separate Google Form for video submissions will be shared later. Register now using the registration form below. Submit your reel before 24 December.'));
   if(REEL_SUBMISSION_URL){
      const link=node('a','pdf-download','Submit your reel');
      link.href=REEL_SUBMISSION_URL;link.target='_blank';link.rel='noopener';panel.append(link);
   }
   submission.append(panel)
 }
 const rules=byId('dialog-rules');rules.replaceChildren();
 data.sections.forEach(([heading,items])=>{
   const section=node('section','dialog-section'),list=node('ul');items.forEach(item=>list.append(node('li','',item)));section.append(node('h3','',heading),list);rules.append(section)
 });
 const pdf=byId('dialog-pdf');pdf.replaceChildren();
 if(data.pdf_url){
   const panel=node('div','pdf-panel'),link=node('a','pdf-download',data.pdf_label);link.href=data.pdf_url;link.download=data.pdf;
   panel.append(node('b','','Full competition brief'),node('p','','Detailed schedule, rules, deliverables and judging criteria. For current registration details, follow the information above.'),link);
   pdf.append(panel)
 }
 const registration=byId('dialog-register');registration.href=data.registration;registration.setAttribute('aria-label','Register for '+data.title);
 detailDialog.showModal();document.body.classList.add('modal-open');detailDialog.querySelector('.dialog-scroll').scrollTop=0;detailDialog.querySelector('.dialog-close').focus()
}
document.querySelectorAll('[data-details]').forEach(btn=>btn.addEventListener('click',()=>openCompetition(btn.dataset.details,btn)));
detailDialog.querySelector('.dialog-close').addEventListener('click',()=>detailDialog.close());
detailDialog.addEventListener('click',e=>{if(e.target===detailDialog){const r=detailDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detailDialog.close()}});
detailDialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(previousTrigger)previousTrigger.focus({preventScroll:true})});

