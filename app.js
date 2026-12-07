(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const read = key => {try{return localStorage.getItem(key);}catch{return null;}};
  const save = (key,value) => {try{localStorage.setItem(key,value);}catch{/* Preferences are optional. */}};
  let lang = read('xy-language') === 'zh' ? 'zh' : 'en';
  let filter = 'all';
  const tr = value => Array.isArray(value) ? value[lang === 'zh' ? 1 : 0] : value;
  const element = (tag,className,text) => {const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
  const link = (url,text) => {const node=element('a','',text);node.href=url;node.target='_blank';node.rel='noopener noreferrer';return node;};
  function renderPapers(ignoreFilters=false){
    const query=ignoreFilters?'':$('#paper-search').value.trim().toLowerCase();
    const papers=siteContent.publications.filter(p=>(ignoreFilters||filter==='all'||p.category===filter)&&(!query||`${p.title} ${p.venue} ${p.year} ${p.role.join(' ')}`.toLowerCase().includes(query)));
    $('#papers').replaceChildren();
    papers.forEach(p=>{
      const item=element('article','paper');
      const venue=element('div','paper-venue',p.venue);venue.append(element('span','',String(p.year)));
      const body=element('div','paper-body');const title=element('h3');
      if(p.short&&p.title.startsWith(p.short+':')){title.append(element('strong','',p.short+':'),document.createTextNode(p.title.slice(p.short.length+1)));}else title.textContent=p.title;
      const meta=element('div','paper-meta');meta.append(element('span','',tr(p.role)));
      if(p.pdf){
        const pdf=link(p.pdf,p.pdfKind==='publisher'?'PDF · '+p.publisher:'PDF');
        pdf.setAttribute('aria-label',p.title+' — PDF');
        pdf.title=tr(p.pdfKind==='publisher'?['Publisher PDF; institutional access may be required','出版社 PDF，可能需要机构访问权限']:p.pdfKind==='manuscript'?['Author manuscript PDF','作者稿 PDF']:['Read paper PDF','阅读论文 PDF']);
        meta.append(pdf);
        if(p.pdfKind==='publisher')meta.append(element('span','access-note',tr(['Access may be required','可能需要访问权限'])));
      }
      if(p.pdfPending)meta.append(element('span','pdf-pending',tr(['PDF pending publication','PDF 待发布'])));
      if(p.doi)meta.append(link('https://doi.org/'+p.doi,'DOI'));
      else if(p.publication)meta.append(link(p.publication,tr(p.program?['Conference program','会议议程']:['Publication','出版记录'])));
      if(p.code)meta.append(link(p.code,tr(['Code','代码'])));
      body.append(title,meta);item.append(venue,body);$('#papers').append(item);
    });
    if(!papers.length)$('#papers').append(element('p','empty',tr(['No publications match your search. Try another title, venue or year.','未找到匹配的论文，请尝试其他标题、会议名或年份。'])));
    $('#paper-count').textContent=tr([`${papers.length} publications`,`${papers.length} 篇论文`]);
  }
  function renderTimeline(id,items){
    const container=$(id);container.replaceChildren();
    items.forEach(item=>{const row=element('article','timeline-item');const body=element('div');body.append(element('h3','',tr(item.title)),element('p','subtitle',tr(item.subtitle)),element('p','description',tr(item.description)));row.append(element('div','timeline-date',tr(item.date)),body);container.append(row);});
  }
  function renderProjects(){
    $('#project-list').replaceChildren();siteContent.projects.forEach(p=>{const card=element('article','project');const h=element('h3');h.append(link(p.url,p.name));const meta=element('div','project-meta');meta.append(element('span','',p.language),link(p.url,tr(['Repository','项目仓库'])));card.append(h,element('p','',tr(p.description)),meta);$('#project-list').append(card);});
  }
  function setTheme(theme){document.documentElement.dataset.theme=theme;save('xy-theme',theme);$('#theme').setAttribute('aria-label',tr(theme==='dark'?['Switch to light theme','切换浅色主题']:['Switch to dark theme','切换深色主题']));$('#theme').title=tr(theme==='dark'?['Light theme','浅色主题']:['Dark theme','深色主题']);}
  function renderLanguage(){
    document.documentElement.lang=lang==='zh'?'zh-CN':'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(node=>{const text=node.dataset[lang];if(node.matches('.intro-title,.lead'))node.innerHTML=text;else node.textContent=text;});
    $('#language').textContent=lang==='zh'?'EN':'中文';$('#language').setAttribute('aria-label',tr(['Switch to Chinese','切换英文']));
    $('#paper-search').placeholder=tr(['Search title or venue…','搜索标题、会议或年份…']);$('#paper-search').setAttribute('aria-label',tr(['Search publications','搜索论文']));
    renderPapers();renderTimeline('#education-list',siteContent.education);renderTimeline('#experience-list',siteContent.experience);renderProjects();setTheme(document.documentElement.dataset.theme);save('xy-language',lang);
  }
  $('#language').addEventListener('click',()=>{lang=lang==='en'?'zh':'en';renderLanguage();});
  $('#theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderPapers();}));
  $('#paper-search').addEventListener('input',()=>renderPapers());
  $('#print').addEventListener('click',()=>window.print());
  window.addEventListener('beforeprint',()=>renderPapers(true));window.addEventListener('afterprint',()=>renderPapers());
  const saved=read('xy-theme');setTheme(saved==='dark'?'dark':'light');renderLanguage();
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.topbar nav a').forEach(a=>{const active=a.hash==='#'+entry.target.id;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('main>section[id]').forEach(section=>observer.observe(section));}
})();
