(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const read = key => {try{return localStorage.getItem(key);}catch{return null;}};
  const save = (key,value) => {try{localStorage.setItem(key,value);}catch{/* Preferences are optional. */}};
  let filter = 'all';
  const total = siteContent.publications.length;
  $('.place.library span').textContent = `Publications (${total})`;
  const element = (tag,className,text) => {const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
  const link = (url,text) => {const node=element('a','',text);node.href=url;node.target='_blank';node.rel='noopener noreferrer';return node;};
  // The venue year determines the group. Keep the curated order inside each year.
  const archive=new Map();
  for(const p of siteContent.publications){
    const year=String(p.year);
    if(!archive.has(year))archive.set(year,[]);
    archive.get(year).push(p);
  }
  const years=[...archive.keys()].sort((a,b)=>Number(b)-Number(a));
  $('#year-range').textContent=years.length>1?years.at(-1)+' — '+years[0]:years[0]||'';
  const initialYear=new URLSearchParams(location.search).get('year');
  let selectedYear=archive.has(initialYear)?initialYear:'all';
  const yearBar=$('#paper-years');
  for(const key of ['all',...years]){
    const button=element('button','',key==='all'?'All years':key);
    button.dataset.year=key;
    button.addEventListener('click',()=>selectYear(key));
    yearBar.append(button);
  }
  function selectYear(key){
    selectedYear=key;
    const url=new URL(location.href);
    if(key==='all')url.searchParams.delete('year');
    else url.searchParams.set('year',key);
    if(location.protocol.startsWith('http'))history.replaceState(history.state,'',url);
    renderPapers();
  }
  function paperCard(p){
      const item=element('article','paper');
      const venue=element('div','paper-venue',p.venue);
      const body=element('div','paper-body');const title=element('h4');
      if(p.short&&p.title.startsWith(p.short+':')){title.append(element('strong','',p.short+':'),document.createTextNode(p.title.slice(p.short.length+1)));}else title.textContent=p.title;
      const meta=element('div','paper-meta');meta.append(element('span','',p.role));
      if(p.pdf){
        const pdf=link(p.pdf,p.pdfKind==='publisher'?'PDF · '+p.publisher:'PDF');
        pdf.setAttribute('aria-label',p.title+' — PDF');
        pdf.title=p.pdfKind==='publisher'?`Open PDF on ${p.publisher}`:'Read paper PDF';
        meta.append(pdf);
      }
      if(p.pdfPending)meta.append(element('span','pdf-pending','PDF pending publication'));
      if(p.doi)meta.append(link('https://doi.org/'+p.doi,'DOI'));
      else if(p.publication)meta.append(link(p.publication,p.publicationLabel || (p.program?'Conference program':'Publication')));
      if(p.code)meta.append(link(p.code,'Code'));
      body.append(title,meta);item.append(venue,body);
      return item;
  }
  function renderPapers(ignoreFilters=false){
    const query=ignoreFilters?'':$('#paper-search').value.trim().toLowerCase();
    const currentYear=new Date().getFullYear();
    const list=$('#papers');
    list.replaceChildren();
    let visible=0;
    for(const button of yearBar.children)button.setAttribute('aria-pressed',String(button.dataset.year===selectedYear));
    for(const button of document.querySelectorAll('[data-filter]')){
      const active=button.dataset.filter===filter;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    }
    for(const year of years){
      if(!ignoreFilters&&selectedYear!=='all'&&selectedYear!==year)continue;
      const papers=archive.get(year).filter(p=>
        (ignoreFilters||filter==='all'||p.category===filter)&&
        (!query||`${p.title} ${p.venue} ${year} ${p.role}`.toLowerCase().includes(query)));
      if(!papers.length)continue;
      visible+=papers.length;
      const group=element('section','paper-group');
      const heading=element('h3','year-heading',year);
      heading.id='papers-'+year;
      group.setAttribute('aria-labelledby',heading.id);
      if(Number(year)>currentYear)heading.append(element('span','upcoming','Upcoming'));
      heading.append(element('span','year-count',papers.length+(papers.length===1?' paper':' papers')));
      group.append(heading,...papers.map(paperCard));
      list.append(group);
    }
    if(!visible)list.append(element('p','empty','No publications match these filters.'));
    $('#reset-papers').hidden=selectedYear==='all'&&filter==='all'&&!query;
    const count = visible === total ? total : `${visible} of ${total}`;
    $('#paper-count').textContent = `${count} publication${total===1?'':'s'}`;
  }
  function renderTimeline(id,items){
    const container=$(id);container.replaceChildren();
    items.forEach(item=>{const row=element('article','timeline-item');const body=element('div');body.append(element('h3','',item.title),element('p','subtitle',item.subtitle),element('p','description',item.description));row.append(element('div','timeline-date',item.date),body);container.append(row);});
  }
  function renderProjects(){
    $('#project-list').replaceChildren();siteContent.projects.forEach(p=>{const card=element('article','project');const h=element('h3');h.append(link(p.url,p.name));const meta=element('div','project-meta');meta.append(element('span','',p.language),link(p.url,'Repository'));card.append(h,element('p','',p.description),meta);$('#project-list').append(card);});
  }
  function setTheme(theme){document.documentElement.dataset.theme=theme;save('xy-theme',theme);$('#theme').setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');$('#theme').title=theme==='dark'?'Light theme':'Dark theme';}
  $('#theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;renderPapers();}));
  $('#reset-papers').addEventListener('click',()=>{
    filter='all';
    $('#paper-search').value='';
    selectYear('all');
    yearBar.firstElementChild.focus({preventScroll:true});
  });
  $('#paper-search').addEventListener('input',()=>renderPapers());
  window.addEventListener('beforeprint',()=>renderPapers(true));window.addEventListener('afterprint',()=>renderPapers());
  const saved=read('xy-theme');setTheme(saved==='dark'?'dark':'light');
  renderPapers();renderTimeline('#education-list',siteContent.education);renderTimeline('#experience-list',siteContent.experience);renderProjects();
  // Keep replay data off the critical path for the town and the publication list.
  const preview=$('.flow-preview');
  function loadPreview(){
    const script=element('script');
    script.src=preview.dataset.file;
    script.onerror=()=>{preview.replaceChildren(link('hilbertflow.html','Open the 3D demo ↗'));};
    document.head.append(script);
  }
  if('IntersectionObserver' in window){
    const loader=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){loader.disconnect();loadPreview();}
    },{rootMargin:'180px'});
    loader.observe(preview);
  }else loadPreview();
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting&&!document.querySelector('dialog[open]')){document.querySelectorAll('.topbar nav a').forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('#town,main>section[id]').forEach(section=>observer.observe(section));}
})();
