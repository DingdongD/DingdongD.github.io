(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const regions=[
    ['na','North America',105,57],['sa','South America',143,140],
    ['eu','Europe',236,48],['af','Africa',235,111],
    ['as','Asia',321,59],['oc','Oceania',374,154]
  ];
  // Approximate country/region centers from the Google DSPL country table. No visitor coordinates.
  const centers={"AG":["na",142,93],"AI":["na",140,92],"AN":["na",133,99],"AW":["na",132,99],"BB":["na",145,98],"BL":["na"],"BM":["na",138,74],"BQ":["na"],"BS":["na",123,83],"BZ":["na",110,93],"CA":["na",88,43],"CR":["na",115,103],"CU":["na",123,88],"CW":["na"],"DM":["na",142,95],"DO":["na",132,91],"GD":["na",142,99],"GL":["na",165,23],"GP":["na",142,93],"GT":["na",108,95],"HN":["na",113,96],"HT":["na",129,91],"JM":["na",123,92],"KN":["na",141,93],"KY":["na",119,90],"LC":["na",143,97],"MF":["na"],"MQ":["na",143,96],"MS":["na",141,94],"MX":["na",93,85],"NI":["na",114,99],"PA":["na",119,104],"PM":["na",148,55],"PR":["na",136,92],"SV":["na",109,97],"SX":["na"],"TC":["na",130,87],"TT":["na",143,101],"US":["na",101,68],"VC":["na",142,98],"VG":["na",138,92],"VI":["na",138,92],"AR":["sa",140,164],"BO":["sa",140,136],"BR":["sa",154,133],"CL":["sa",130,161],"CO":["sa",127,109],"EC":["sa",122,117],"FK":["sa",145,181],"GF":["sa",152,110],"GY":["sa",145,109],"PE":["sa",126,127],"PY":["sa",146,145],"SR":["sa",149,110],"UY":["sa",149,157],"VE":["sa",136,107],"GS":["sa",172,185],"AD":["eu",218,61],"AL":["eu",240,62],"AT":["eu",233,54],"AX":["eu"],"BA":["eu",237,59],"BE":["eu",221,50],"BG":["eu",247,60],"BY":["eu",250,46],"CH":["eu",226,55],"CZ":["eu",235,51],"DE":["eu",229,50],"DK":["eu",227,43],"EE":["eu",246,40],"ES":["eu",212,63],"FI":["eu",247,36],"FO":["eu",208,36],"FR":["eu",219,56],"GB":["eu",212,44],"GG":["eu",213,52],"GI":["eu",210,69],"GR":["eu",242,65],"HR":["eu",234,57],"HU":["eu",239,55],"IE":["eu",206,47],"IM":["eu",211,46],"IS":["eu",193,32],"IT":["eu",231,62],"JE":["eu",213,52],"LI":["eu",227,55],"LT":["eu",245,45],"LU":["eu",223,51],"LV":["eu",246,42],"MC":["eu",225,59],"MD":["eu",250,54],"ME":["eu",239,60],"MK":["eu",242,62],"MT":["eu",233,69],"NL":["eu",222,48],"NO":["eu",226,38],"PL":["eu",239,49],"PT":["eu",206,65],"RO":["eu",246,56],"RS":["eu",241,59],"RU":["eu",342,36],"SE":["eu",238,38],"SI":["eu",234,56],"SJ":["eu",244,16],"SK":["eu",240,53],"SM":["eu",231,59],"UA":["eu",253,53],"VA":["eu",231,61],"XK":["eu",241,61],"AO":["af",237,129],"BF":["af",214,99],"BI":["af",252,119],"BJ":["af",219,103],"BW":["af",246,144],"CD":["af",242,120],"CF":["af",241,107],"CG":["af",235,115],"CI":["af",209,105],"CM":["af",231,106],"CV":["af",187,95],"DJ":["af",267,100],"DZ":["af",218,79],"EG":["af",253,81],"EH":["af",201,84],"ER":["af",264,96],"ET":["af",265,103],"GA":["af",230,116],"GH":["af",215,105],"GM":["af",198,98],"GN":["af",204,102],"GQ":["af",228,113],"GW":["af",198,100],"KE":["af",261,115],"KM":["af",269,130],"LR":["af",205,107],"LS":["af",250,153],"LY":["af",237,81],"MA":["af",207,74],"MG":["af",272,139],"ML":["af",211,93],"MR":["af",203,88],"MU":["af",285,141],"MW":["af",257,132],"MZ":["af",259,139],"NA":["af",238,144],"NE":["af",226,93],"NG":["af",226,103],"RE":["af",283,142],"RW":["af",252,118],"SC":["af",283,121],"SD":["af",252,99],"SH":["af",204,146],"SL":["af",202,104],"SN":["af",199,97],"SO":["af",271,108],"SS":["af"],"ST":["af",224,115],"SZ":["af",254,149],"TD":["af",238,95],"TG":["af",217,104],"TN":["af",227,72],"TZ":["af",258,123],"UG":["af",255,113],"YT":["af",270,131],"ZA":["af",244,154],"ZM":["af",249,132],"ZW":["af",251,139],"AE":["as",281,85],"AF":["as",297,72],"AM":["as",270,64],"AZ":["as",273,64],"BD":["as",324,85],"BH":["as",277,82],"BN":["as",354,109],"BT":["as",325,80],"CC":["as",332,131],"CN":["as",341,69],"CX":["as",343,128],"CY":["as",256,70],"GE":["as",268,61],"HK":["as",353,86],"ID":["as",353,116],"IL":["as",258,75],"IN":["as",311,89],"IO":["as",302,123],"IQ":["as",268,73],"IR":["as",280,74],"JO":["as",259,76],"JP":["as",382,69],"KG":["as",306,62],"KH":["as",342,99],"KP":["as",369,63],"KR":["as",369,69],"KW":["as",273,78],"KZ":["as",296,54],"LA":["as",339,90],"LB":["as",259,72],"LK":["as",313,105],"MM":["as",331,87],"MN":["as",341,55],"MO":["as",352,87],"MV":["as",304,111],"MY":["as",338,110],"NP":["as",317,79],"OM":["as",283,88],"PH":["as",362,99],"PK":["as",299,76],"PS":["as",258,74],"QA":["as",277,83],"SA":["as",270,85],"SG":["as",341,113],"SY":["as",263,71],"TH":["as",337,95],"TJ":["as",302,65],"TL":["as",367,126],"TM":["as",287,65],"TR":["as",258,65],"TW":["as",361,85],"UZ":["as",294,62],"VN":["as",346,97],"YE":["as",274,95],"AS":["oc",12,133],"AU":["oc",377,147],"CK":["oc",24,142],"FJ":["oc",431,136],"FM":["oc",397,106],"GU":["oc",390,98],"KI":["oc",14,119],"MH":["oc",421,106],"MP":["oc",390,93],"NC":["oc",415,142],"NF":["oc",418,152],"NR":["oc",416,116],"NU":["oc",12,139],"NZ":["oc",426,167],"PF":["oc",37,138],"PG":["oc",389,123],"PN":["oc",63,147],"PW":["oc",377,105],"SB":["oc",408,127],"TK":["oc",10,127],"TO":["oc",6,142],"TV":["oc",429,124],"UM":["oc"],"VU":["oc",416,135],"WF":["oc",3,133],"WS":["oc",9,133]};
  const live=location.hostname==='dingdongd.github.io';
  const privateMode=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
  const api='https://abacus.jasoncameron.dev/';
  const number=new Intl.NumberFormat('en-US');
  const show=value=>Number.isSafeInteger(value)?number.format(value):'—';
  const hangzhouDate=new Date(Date.now()+28800000).toISOString().slice(0,10);
  async function request(url){
    const stop=new AbortController();
    const timer=setTimeout(()=>stop.abort(),7500);
    try{
      const response=await fetch(url,{signal:stop.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error'});
      const data=await response.json();
      if(response.status===404&&data.error==='Key not found'&&url.startsWith(api+'get/'))return {value:0};
      if(!response.ok)throw Error();
      return data;
    } finally{clearTimeout(timer)}
  }
  async function count(key,increment=false){
    if(!live)return null;
    try{
      const path=(increment?'hit/':'get/')+'dingdongd.github.io/atlas-v1-'+key;
      const data=await request(api+path);
      const n=data.value;
      return Number.isSafeInteger(n)&&n>=0?n:null;
    }catch{return null}
  }
  const pins=new Map();
  const routes=document.querySelector('.atlas-routes');
  const position=(node,x,y)=>{
    node.style.left=(x/432*100)+'%';
    node.style.top=(y/202*100)+'%';
  };
  function route(x,y,mine){
    const line=document.createElementNS('http://www.w3.org/2000/svg','path');
    const bend=Math.max(8,Math.min(77,y)-Math.abs(360-x)*.18);
    line.setAttribute('d','M360 77 Q'+(360+x)/2+' '+bend+' '+x+' '+y);
    if(mine)line.classList.add('mine');
    routes.append(line);
  }
  function updateRegion(id,value){
    const region=pins.get(id);
    region.value=value;
    region.row.lastChild.textContent=show(value);
    region.row.classList.toggle('charted',value>0);
    region.mark.hidden=!(value>0);
    region.mark.textContent=show(value);
    region.mark.title=region.name+' · '+show(value)+' stamps';
    if(value>0&&!region.linked){
      route(region.x,region.y,false);region.linked=true;
    }
    const all=[...pins.values()].map(p=>p.value);
    $('atlas-stamps').textContent=show(all.every(Number.isSafeInteger)?all.reduce((a,b)=>a+b,0):null);
  }
  for(const [id,name,x,y] of regions){
    const row=document.createElement('span'),num=document.createElement('b');
    num.textContent='—';
    row.append(name,num);$('atlas-regions').append(row);
    const mark=document.createElement('span');
    mark.className='sea-pin';mark.hidden=true;
    position(mark,x,y);routes.parentNode.append(mark);
    pins.set(id,{row,mark,x,y,name,value:null});
  }
  let visited=false,regionsLoaded=false;
  function visit(){
    if(visited||document.visibilityState!=='visible'||document.prerendering)return;
    visited=true;
    for(const [key,node] of [['views','atlas-total'],['day-'+hangzhouDate,'atlas-today']]){
      count(key,!privateMode).then(n=>$(node).textContent=show(n));
    }
  }
  function loadStamps(){
    if(regionsLoaded)return;
    regionsLoaded=true;
    for(const [id,region] of pins){
      count('region-'+id).then(n=>{if(!region.sent)updateRegion(id,n)});
    }
  }
  document.addEventListener('visibilitychange',visit);
  visit();
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver(events=>{
      if(events.some(e=>e.isIntersecting)){obs.disconnect();loadStamps()}
    },{rootMargin:'250px'});
    obs.observe($('visitors'));
  }else loadStamps();

  const week=$('atlas-week'),bars=$('day-bars');
  week.addEventListener('toggle',async()=>{
    if(!week.open||bars.hasChildNodes())return;
    bars.textContent='Opening the log…';
    const dates=Array.from({length:7},(_,i)=>new Date(Date.parse(hangzhouDate)+(i-6)*86400000));
    const values=await Promise.all(dates.map(date=>{
      const key=date.toISOString().slice(0,10);
      return key<'2026-12-23'?null:count('day-'+key);
    }));
    const peak=Math.max(1,...values);
    bars.replaceChildren();
    dates.forEach((date,i)=>{
      const column=document.createElement('span');
      const num=document.createElement('b'),bar=document.createElement('i');
      num.textContent=show(values[i]);
      bar.style.height=Math.round(55*values[i]/peak)+'px';
      const label=date.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
      column.append(num,bar,label);bars.append(column);
    });
  });

  const locate=$('locate-me'),stamp=$('stamp-me'),reveal=$('reveal-ip'),message=$('atlas-message');
  let address='',masked='',selected=null,hideTimer;
  function hideIP(){
    $('my-ip').textContent=masked;
    reveal.textContent='Show IP';
    reveal.setAttribute('aria-pressed','false');
  }
  reveal.onclick=()=>{
    clearTimeout(hideTimer);
    if(reveal.getAttribute('aria-pressed')==='true')return hideIP();
    $('my-ip').textContent=address;
    reveal.setAttribute('aria-pressed','true');
    reveal.textContent='Hide IP';
    hideTimer=setTimeout(hideIP,12000);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&address)hideIP()});
  window.addEventListener('pagehide',hideIP);
  locate.onclick=async()=>{
    locate.disabled=true;message.textContent='Finding your flag…';
    try{
      const {ip,country}=await request('https://api.country.is/');
      if(typeof ip!=='string'||!(/^[0-9.]{7,15}$/.test(ip)||/^[a-f\d:]{2,39}$/i.test(ip)&&ip.includes(':')))throw Error();
      address=ip;
      masked=ip.includes(':')?(ip.split(':').filter(Boolean)[0]||'0')+':••••:…':ip.split('.').slice(0,2).join('.')+'.•••.•••';
      hideIP();
      locate.hidden=true;$('my-stop').hidden=false;
      $('atlas-note').hidden=true;
      const code=typeof country==='string'&&/^[A-Z]{2}$/.test(country)?country:'';
      let label=code||'Location unavailable';
      try{if(code)label=new Intl.DisplayNames(['en'],{type:'region'}).of(code)}catch{}
      $('my-country').textContent=label;
      if(!Object.hasOwn(centers,code)){
        message.textContent='No continent match. Your visit has no public stamp.';return;
      }
      const [id,x,y]=centers[code];
      const region=pins.get(id);selected=id;
      position($('your-flag'),Math.max(10,Math.min(421,x??region.x)),Math.max(14,y??region.y));
      $('your-flag').hidden=false;
      route(x??region.x,y??region.y,true);
      message.textContent='Your star is private. Add one public stamp for '+region.name+'?';
      stamp.hidden=false;
    }catch{
      message.textContent='IP lookup unavailable. No stamp was added.';
      locate.disabled=false;locate.textContent='Try again';
    }
  };
  stamp.onclick=async()=>{
    if(!selected||stamp.disabled)return;
    stamp.disabled=true;
    const region=pins.get(selected);
    region.sent=true;
    message.textContent='Stamping your passport…';
    const value=await count('region-'+selected,true);
    stamp.hidden=true;
    if(value===null){
      message.textContent='Could not confirm the stamp. Check the map on your next visit.';
      updateRegion(selected,await count('region-'+selected));return;
    }
    updateRegion(selected,value);
    message.textContent='Passport stamped in '+region.name+'!';
  };
})();
