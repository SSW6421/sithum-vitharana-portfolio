/* BottleMate V2.0 — project-page renderer, with local styles and numbered media. */
const $ = (id) => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const valid = u => typeof u==='string' && /^https?:\/\//i.test(u);
const paras = s => String(s||'').split(/\n\s*\n/).filter(Boolean).map(p=>'<p>'+esc(p.trim())+'</p>').join('');
const list = (items, cls='bm-feature-list') => items?.length?'<ul class="'+cls+'">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'';
const tags = items => items?.length?'<div class="bm-tags">'+items.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':'';
const action = (href,label,primary=false,external=false) => '<a class="bm-btn'+(primary?' bm-btn-primary':'')+'" href="'+esc(href)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+' <span aria-hidden="true">'+(external?'↗':'→')+'</span></a>';
const galleries = {};
let activeGallery = null, activeIndex = 0, previousFocus = null;
function photo(item,key,idx,style='') {
  if(!item) return '';
  return '<button class="bm-photo '+style+'" type="button" data-gallery="'+esc(key)+'" data-index="'+idx+'" aria-label="Enlarge '+esc(item.caption||'project photograph')+'"><span class="bm-photo-frame"><img loading="lazy" src="'+esc(item.src)+'" alt="'+esc(item.caption||'Project photograph')+'"><span class="bm-photo-zoom" aria-hidden="true">↗</span></span>'+(item.caption?'<span class="bm-caption">'+esc(item.caption)+'</span>':'')+'</button>';
}
function gallery(key,items,style='') {
  if(!items?.length)return '';
  galleries[key]=items;
  return '<div class="bm-gallery '+style+'">'+items.map((it,i)=>photo(it,key,i)).join('')+'</div>';
}
function featured(key,items,idx=0,style='') {
  if(!items?.[idx])return '';
  galleries[key]=items;
  return photo(items[idx],key,idx,style);
}
function video(v,title='',caption='') {
  if(!v?.src)return '';
  return '<figure class="bm-video"><video controls playsinline preload="metadata" '+(v.poster?'poster="'+esc(v.poster)+'"':'')+'><source src="'+esc(v.src)+'" type="video/mp4"></video><figcaption><strong>'+esc(title||'Project demonstration')+'</strong>'+(caption||v.caption?'<span>'+esc(caption||v.caption)+'</span>':'')+'</figcaption></figure>';
}
function embed(url,title) {
  return valid(url)?'<figure class="bm-video"><iframe allowfullscreen loading="lazy" title="'+esc(title)+'" src="'+esc(url)+'"></iframe><figcaption>'+esc(title)+'</figcaption></figure>':'';
}
function downloads(items) {
  return items?.length?'<div class="bm-actions">'+items.map(d=>action(d.src,d.title+' (PDF)',false,true)).join('')+'</div>':'';
}
function renderPage(d) {
  const m=d.media||{}, images=k=>m[k]?.images||[], videos=k=>m[k]?.videos||[];
  const hero=images('hero')[0]|| (d.coverImage?{src:d.coverImage,caption:'BottleMate V2.0 — product render'}:null);
  const hasDemo=videos('evaluation').length||images('evaluation').length||valid(d.demoVideoUrl);
  $('bm-hero').innerHTML='<div class="bm-wrap"><a class="bm-back" href="../../index.html#projects">← Back to Projects</a><div class="bm-hero-grid"><div class="bm-hero-copy"><div class="bm-kicker">'+esc(d.category)+' <span class="bm-badge">'+esc(d.badge)+'</span></div><h1>'+esc(d.title)+'</h1><p class="bm-tagline">'+esc(d.tagline)+'</p><div class="bm-copy">'+paras(d.heroIntro||d.summary)+'</div><div class="bm-meta"><div><span>Project</span><b>'+esc(d.projectType)+'</b></div><div><span>Period</span><b>'+esc(d.developmentPeriod)+'</b></div><div><span>Team</span><b>'+esc(d.teamSummary)+'</b></div></div><div class="bm-actions">'+(valid(d.productWebsiteUrl)?action(d.productWebsiteUrl,'Visit Product Website',true,true):'')+(hasDemo?action('#demonstration','Watch Demonstration'): '')+(valid(d.githubUrl)?action(d.githubUrl,'View on GitHub',false,true):'')+'</div></div>'+(hero?featured('hero',[hero],0,'bm-hero-photo'):'')+'</div></div>';
  const sections=[];
  function sec(id,kicker,title,html,nav=title) { if(html) sections.push({id,kicker,title,html,nav}); }
  const copy=(s)=>'<div class="bm-copy">'+paras(s)+'</div>';
  // The overview highlights project purpose and the actual sensing/control chain.
  sec('overview','01 / Project Overview','From a timer to actual intake',
      copy(d.overview)+ '<div class="bm-highlights">'+(d.highlights||[]).map(x=>'<div><span aria-hidden="true">●</span>'+esc(x)+'</div>').join('')+'</div>'+
      '<div class="bm-system"><div class="bm-eyebrow">SYSTEM AT A GLANCE</div><div class="bm-flow">'+[['Sense','Load cell + HX711'],['Process','ESP32-C3 · filtering and detection'],['Decide','Adaptive reminder logic'],['Respond','OLED · light ring · Android app']].map(([a,b],i)=>'<div><span>0'+(i+1)+'</span><b>'+a+'</b><small>'+b+'</small></div>').join('')+'</div></div>'+(d.researchValidation?'<div class="bm-research"><h3>Research & validation</h3>'+copy(d.researchValidation)+'</div>':'') ,'Overview');
  if(hasDemo)sec('demonstration','02 / Evaluation','Product demonstration',
      copy(d.demoIntro)+(d.evaluationDate?'<div class="bm-date">'+esc(d.evaluationDate)+'</div>':'')+
      (videos('evaluation').length?videos('evaluation').map((v,i)=>video(v,i===0?d.demoTitle:'Additional demonstration',i===0?d.demoCaption:'')).join(''):embed(d.demoVideoUrl,d.demoTitle||'Product demonstration'))+
      gallery('evaluation',images('evaluation'),'bm-gallery-three'),'Demo');
  sec('contributions','03 / Individual Contribution','My engineering contributions',
      '<div class="bm-contribution">'+copy(d.myContributionsIntro)+list(d.myContributionsList)+'</div>','My Role');
  sec('smart-base','04 / Product Design','The smart base',
      '<div class="bm-split">'+featured('smart-base',images('smart-base'),0,'bm-featured')+'<div>'+copy(d.smartBaseDescription)+list(d.smartBaseFeatures)+'</div></div>'+
      gallery('smart-base-more',images('smart-base').slice(1),'bm-gallery-single')+
      (images('oled-interface').length?'<h3>128 × 64 OLED interface</h3>'+gallery('oled-interface',images('oled-interface'),'bm-oled-grid'):'')+
      videos('firmware').map(v=>video(v,'Standalone base demonstration')).join(''),'Smart Base');
  const hardware=images('hardware');
  galleries.hardware=hardware;
  sec('hardware','05 / Electronics & PCB Fabrication','Hardware engineering',
      copy(d.hardwareIntro)+
      '<div class="bm-hardware-rows">'+(d.hardwareSubsections||[]).map((s,i)=>'<div class="bm-split bm-hardware-row '+(i%2?'bm-reverse':'')+'"><div class="bm-hardware-text"><span class="bm-eyebrow">0'+(i+1)+'</span><h3>'+esc(s.title)+'</h3>'+copy(s.description)+'</div>'+photo(hardware[i],'hardware',i,'bm-featured')+'</div>').join('')+'</div>'+
      (hardware.length>(d.hardwareSubsections||[]).length?'<h3>PCB copper-layer views</h3><p class="bm-muted">Raster previews from the supplied board artwork, showing the two routed copper layers.</p>'+gallery('hardware-extra',hardware.slice((d.hardwareSubsections||[]).length),'bm-gallery-two'):'')+
      downloads(m.hardware?.documents),'Hardware');
  const mech=images('mechanical');
  sec('mechanical','06 / Fusion 360 & Manufacturing','Mechanical design & enclosure',
      copy(d.mechanicalDescription)+featured('mechanical',mech,0,'bm-cad-hero')+
      gallery('mechanical-more',mech.slice(1),'bm-gallery-three')+
      videos('mechanical').map(v=>video(v,'Enclosure development')).join('')+
      downloads(m.mechanical?.documents),'Mechanical');
  sec('firmware','07 / Embedded Intelligence','Firmware & connectivity',
      copy(d.firmwareOverview)+list(d.firmwareHighlights)+
      (d.firmwareTimeline?.length?'<h3>Development milestones</h3><div class="bm-timeline">'+d.firmwareTimeline.map((x,i)=>'<div><span>0'+(i+1)+'</span><h4>'+esc(x.title)+'</h4><p>'+esc(x.description)+'</p></div>').join('')+'</div>':'')+
      gallery('firmware',images('firmware'))+(valid(d.firmwareDocsUrl)?action(d.firmwareDocsUrl,'Firmware documentation',false,true):''),'Firmware');
  sec('mobile-app','08 / Connected Experience','Android companion application',
      copy(d.appIntro)+list(d.appFeatures)+tags(d.appTechnologies)+
      (images('app-light').length?'<h3>Light theme · daily use</h3>'+gallery('app-light',images('app-light'),'bm-phone-grid'):'')+
      (images('app-dark').length?'<h3>Dark theme · setup and monitoring</h3>'+gallery('app-dark',images('app-dark'),'bm-phone-grid'):'')+
      [...videos('app-light'),...videos('app-dark')].map(v=>video(v,'Application walkthrough')).join('')+
      (!videos('app-light').length&&!videos('app-dark').length?embed(d.appWalkthroughVideoUrl,'Application walkthrough') : ''),'Mobile App');
  sec('product-experience','09 / Presentation & Documentation','Product experience',
      copy(d.productExperienceIntro)+list(d.productExperienceItems)+(d.productDevelopmentNote?'<div class="bm-research"><h3>Product development</h3>'+copy(d.productDevelopmentNote)+'</div>':'')+gallery('packaging',images('packaging'),'bm-gallery-three')+
      downloads(m.documents?.documents)+
      '<div class="bm-website"><div class="bm-section-bar"><div><h3>Dedicated product website</h3>'+copy(d.websiteDescription)+'</div>'+(valid(d.productWebsiteUrl)?action(d.productWebsiteUrl,'Open Product Website',true,true):'')+'</div>'+
      gallery('website',images('website'),'bm-gallery-three')+'</div>','Product Experience');
  sec('team','10 / Collaboration','Project team',
      copy(d.teamCourseNote)+gallery('team',images('team'),'bm-gallery-two')+
      '<div class="bm-team">'+(d.teamMembers||[]).map(t=>'<div><h4>'+esc(t.title)+'</h4><p>'+esc(t.description)+'</p></div>').join('')+'</div>'+
      '<h3>Technologies & tools</h3>'+tags(d.technologies)+'<div class="bm-actions">'+action('../../index.html#projects','Back to Projects')+(valid(d.productWebsiteUrl)?action(d.productWebsiteUrl,'Visit Product Website',true,true):'')+(valid(d.githubUrl)?action(d.githubUrl,'View on GitHub',false,true):'')+'</div>','Team');
  $('bm-subnav-links').innerHTML=sections.map(s=>'<a href="#'+s.id+'" data-subnav="'+s.id+'">'+esc(s.nav)+'</a>').join('');
  $('bm-sections').innerHTML=sections.map(s=>'<section class="bm-section" id="'+s.id+'"><div class="bm-wrap"><div class="bm-section-head"><span class="bm-kicker">'+esc(s.kicker)+'</span><h2>'+esc(s.title)+'</h2></div>'+s.html+'</div></section>').join('');
}
function showLightbox(key,index) {
  if(!galleries[key]?.[index])return;
  activeGallery=key;activeIndex=index;previousFocus=document.activeElement;
  $('bm-lightbox').classList.remove('hidden');
  $('bm-lightbox').classList.add('flex');document.body.style.overflow='hidden';updateLightbox();$('bm-lb-close').focus();
}
function updateLightbox() {
  const a=galleries[activeGallery], item=a?.[activeIndex];if(!item)return;
  $('bm-lb-img').src=item.src;$('bm-lb-img').alt=item.caption||'Project media';$('bm-lb-caption').textContent=item.caption||'';
  $('bm-lb-counter').textContent=String(activeIndex+1).padStart(2,'0')+' / '+String(a.length).padStart(2,'0');
  $('bm-lb-prev').style.display=$('bm-lb-next').style.display=a.length>1?'':'none';
}
function navigateBmLightbox(n){const a=galleries[activeGallery];if(a){activeIndex=(activeIndex+n+a.length)%a.length;updateLightbox()}}
function closeBmLightbox(){const b=$('bm-lightbox');if(b.classList.contains('hidden'))return;b.classList.add('hidden');b.classList.remove('flex');document.body.style.overflow='';$('bm-lb-img').removeAttribute('src');previousFocus?.focus();activeGallery=null;}
function init() {
  if(!window.bottleMateData){$('bm-hero').innerHTML='<p class="bm-wrap">Project content not available.</p>';return;}
  renderPage(window.bottleMateData);
  const syncTheme=()=>{const dark=document.documentElement.classList.contains('dark');document.querySelectorAll('.theme-icon').forEach(e=>e.innerHTML=dark?'☀':'☾');};
  syncTheme();
  document.querySelectorAll('.theme-toggle').forEach(b=>b.addEventListener('click',()=>{const dark=document.documentElement.classList.toggle('dark');try{localStorage.setItem('theme',dark?'dark':'light')}catch{}syncTheme()}));
  const toggle=$('mobile-menu-toggle'),menu=$('mobile-menu');
  toggle?.addEventListener('click',()=>{const hidden=menu.classList.toggle('hidden');toggle.setAttribute('aria-expanded',String(!hidden))});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-gallery]');if(b)showLightbox(b.dataset.gallery,Number(b.dataset.index));});
  $('bm-lightbox').addEventListener('click',e=>{if(e.target===$('bm-lightbox'))closeBmLightbox()});
  window.addEventListener('keydown',e=>{if(!activeGallery)return;if(e.key==='Escape')closeBmLightbox();if(e.key==='ArrowLeft')navigateBmLightbox(-1);if(e.key==='ArrowRight')navigateBmLightbox(1);if(e.key==='Tab'){const focusable=['bm-lb-close','bm-lb-prev','bm-lb-next'].map($).filter(b=>b.style.display!=='none');const i=focusable.indexOf(document.activeElement);if((e.shiftKey&&i===0)||(!e.shiftKey&&i===focusable.length-1)){e.preventDefault();focusable[e.shiftKey?focusable.length-1:0].focus()}}});
  let sx=0;$('bm-lightbox').addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX},{passive:true});$('bm-lightbox').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)navigateBmLightbox(dx<0?1:-1)},{passive:true});
  const nav=[...document.querySelectorAll('[data-subnav]')], sections=nav.map(a=>$(a.dataset.subnav));
  function scrollSpy(){let selected=sections[0];for(const s of sections)if(s.getBoundingClientRect().top<=155)selected=s;nav.forEach(a=>{const on=a.dataset.subnav===selected?.id;a.classList.toggle('bm-active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
  window.addEventListener('scroll',scrollSpy,{passive:true});scrollSpy();
}
document.addEventListener('DOMContentLoaded',init);
