(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const view = $('.view'), world = $('.world'), traveler = $('#traveler');
  const ctx = $('canvas').getContext('2d');
  const dialog = $('dialog'), hint = $('#hint'), room = $('#room');
  const places = [
    {x:49,y:36,name:'Home',ids:['profile','about','education','honors']},
    {x:141,y:36,name:'Research lab',ids:['research','experience']},
    {x:51,y:85,name:'Library',ids:['publications']},
    {x:133,y:84,name:'Workshop',ids:['opensource']}
  ];
  document.querySelectorAll('.place').forEach((link,i)=>{
    const p=places[i];
    p.link=link;
    link.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault(); walk(p.x,p.y,p);
    });
  });
  // A 200 by 100 grid keeps collisions aligned with the illustrated map at any zoom.
  const open=(x,y)=>{
    if(x<2||x>198||y<14||y>89)return false;
    if(y>=46&&y<=52)return true;
    if(x>=83&&x<=107&&y>=20&&y<=65)return true;
    if(x>=85&&x<=101&&y>=59&&y<=88)return true;
    if(y>=41&&y<=54&&x>=10&&x<=173)return true;
    if(y>=86&&y<=89&&x>=33&&x<=153)return true;
    if(y>=67&&y<=86&&x>=83&&x<=101)return true;
    if(y>=35&&y<=44&&((x>=47&&x<=51)||(x>=139&&x<=143)))return true;
    if(y>=83&&y<=89&&((x>=49&&x<=53)||(x>=131&&x<=135)))return true;
    return false;
  };
  const dirs={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
  const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',a:'left',w:'up',s:'down',d:'right'};
  let x=96,y=50,face='down',held=null,route=[],goal=null,last=0,anim=0,step=0,timer;
  // Original pixel explorer in a sun hat, with a gold scarf and orange hiking pack.
  const colors={k:'#152838',h:'#793b21',o:'#ce4d1a',r:'#f36b28',y:'#ffbd31',l:'#fff08c',w:'#fffde0',t:'#169998',b:'#155975',s:'#ffcf89',p:'#e68d51'};
  const hat=[
    '.......kkkkkkkk.......','.....kkllllllllkk.....','....kllwyyyyyyyyyk....','....klyyyyyyyyyyyk....',
    '...klyyyyyyyyyyyyyk...','...kyyyyyyyyyyyyyyk...','...koorrrrrrrrrrohk...','..klooooooooooooohyk..',
    '.klllyyyyyyyyyyyyyyyk.','klyyyyyyyyyyyyyyyyyyyk','kyyyyyykkkkkkkkyyyyyyk','..kkkkkhhhhhhhhkkkkk..'
  ];
  const front=['...khhhpppppppphhhk...','...khsskssssssksshk...','...kpsskssssssksspk...','....kpsssssssssspk....','.....kkpsssssspkk.....','....krokkyyyykkork....','...krrktylllyytkrrk...','...krokbtwywwtbkork...','...kskktbwwwtbtkksk...','...kpkkttbwwbttkkpk...','....kkkbbbbbbbbkkk....'];
  const back=['...khhhhhhhhhhhhhhk...','...khhhhhhhhhhhhhhk...','...kkhhkhhhhhhhkhkk...','....kkhhhhhhhhhhkk....','.....kkhhhhhhhhkk.....','....ktyyyykkyyyytk....','...kttkkrrrrrrkkttk...','...kbkrryyyyyyrrkbk...','...kskrrrokkorrrksk...','...kpkorrryyrrrokpk...','....kkooooooooookk....'];
  const side=['...khhhhhhhpppphhk....','...khhhhhhpsssskpk....','...khhhhpsssssskpk....','...kkhhhhhpsssssssk...','...krkkhhhpsssspkk....','..krrrkkkyyyyykk......','..kryrrktwwttbtk......','..krrorkbttttkbk......','..krrorkbtttbksk......','..kooookkssskbk.......','...kkkkbbkppkbk.......'];
  function sprite(moving){
    const leg=moving?Math.floor(step/4)%2:2;
    ctx.clearRect(0,0,24,30);
    const legs=['.......kbbkkbbk.......','......kbbbk.kbbk......','......krrok.kork......','.....krrrok.korrk.....','.....kwwwk..kwwwk.....','.....kkkkk..kkkkk.....'];
    const rows=hat.concat(face==='down'?front:face==='up'?back:side,legs);
    rows.forEach((row,j)=>[...row].forEach((c,i)=>{
      if(!colors[c])return;
      ctx.fillStyle=colors[c];
      const raised=j>=24&&leg===(i<11?0:1);
      ctx.fillRect(face==='left'?22-i:i+1,j+1-(raised?2:0)-(moving&&step%4<2&&j<23?1:0),1,1);
    }));
  }
  function paint(moving=false){
    traveler.style.left=x/2+'%';traveler.style.top=y+'%';
    const width=world.offsetWidth, viewport=view.clientWidth;
    const pan=Math.max(0,Math.min(width-viewport,width*x/200-viewport/2));
    world.style.transform='translateX('+-pan+'px)';
    for(const p of places){
      const label=p.link.firstElementChild, dx=width*p.x/200-pan;
      const limit=label.offsetWidth/2+5;
      label.style.left=width>viewport?Math.max(limit-dx,Math.min(0,viewport-limit-dx))+'px':'0px';
      label.classList.toggle('west',dx<0);
      label.classList.toggle('east',dx>viewport);
    }
    sprite(moving);
  }
  function notice(msg){
    clearTimeout(timer); hint.textContent=msg; hint.hidden=false;
    timer=setTimeout(()=>hint.hidden=true,2200);
  }
  function stop(){
    held=null; route=[]; goal=null; $('.target').hidden=true;
    places.forEach(p=>p.link.classList.remove('approach'));
  }
  function enter(p){
    stop();exitFrom=p;face='up';paint();hint.hidden=true;
    $('#destination').textContent=p.name;
    for(const id of p.ids){
      const section=$('#'+id), marker=document.createComment(id);
      section.replaceWith(marker);
      room.append(section);
      section.townMarker=marker;
    }
    dialog.showModal();dialog.scrollTop=0;
  }
  function restore(){
    for(const section of [...room.children]){
      section.townMarker.replaceWith(section);delete section.townMarker;
    }
    view.focus({preventScroll:true});paint();
  }
  dialog.addEventListener('close',restore);
  $('#return').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  window.addEventListener('beforeprint',()=>{if(dialog.open){dialog.close();restore()}});
  const nearby=()=>places.find(p=>Math.abs(x-p.x)<=2 && Math.abs(y-p.y)<=(p.y>80?5:2));
  function walk(tx,ty,p){
    stop();view.focus({preventScroll:true});
    // Shortest path over four-directional streets. A grass or fence tap resolves to the closest reachable tile.
    const start=y*200+x, queue=[start], prev=new Map([[start,-1]]);
    let best=start,cost=Infinity;
    for(let i=0;i<queue.length;i++){
      const n=queue[i],u=n%200,v=Math.floor(n/200);
      const dist=(tx-u)**2+(ty-v)**2;
      if(dist<cost){cost=dist;best=n}
      if(!dist)break;
      for(const [dx,dy] of Object.values(dirs)){
        const next=n+dx+dy*200;
        if(!prev.has(next)&&open(u+dx,v+dy)){prev.set(next,n);queue.push(next)}
      }
    }
    while(best!==start){route.push(best);best=prev.get(best)}
    if(!route.length){if(p)enter(p);return}
    const target=$('.target');
    target.style.left=route[0]%200/2+'%';target.style.top=Math.floor(route[0]/200)+'%';
    target.hidden=false;
    goal=p;
    if(p)p.link.classList.add('approach');
    run();
  }
  function frame(time){
    anim=0;
    if(!held&&!route.length||dialog.open||Meadow.open()){paint();return}
    if(time-last>=1000/58){
      last=time;
      const next=route.pop();
      const [dx,dy]=held?dirs[held]:[next%200-x,Math.floor(next/200)-y];
      face=dx?(dx>0?'right':'left'):(dy>0?'down':'up');
      if(open(x+dx,y+dy)){
        x+=dx;y+=dy;step++;
        $('.hello').hidden=true;
        if(!goal&&Meadow.walk(x,y)){stop();paint();return}
        const p=nearby();
        if(p&&p!==exitFrom&&(!goal||goal===p)&&(!route.length||held)){
          exitFrom=p;enter(p);return;
        }
        if(!p)exitFrom=null;
      }
      paint(true);
      if(!held&&!route.length){
        if(goal)enter(goal);
        else {stop();paint()}
        return;
      }
    }
    anim=requestAnimationFrame(frame);
  }
  let exitFrom=null;
  $('#exploreGrass').onclick=()=>walk(95,y>50?21:84);
  $('#myPets').onclick=()=>{stop();paint();Meadow.guide()};
  window.render_game_to_text=()=>JSON.stringify({...Meadow.state(),room:dialog.open?$('#destination').textContent:null,player:{x,y,face,held,steps:route.length},coordinates:'200 x 100 from top left, +x right, +y down'});
  window.advanceTime=ms=>{
    for(let i=0;i<Math.round(ms*60/1000);i++){
      if(Meadow.open())Meadow.step(1000/60);
      else if(held||route.length){cancelAnimationFrame(anim);frame(last+18)}
    }
    last=performance.now();
  };
  function run(){if(!anim)anim=requestAnimationFrame(frame)}
  view.addEventListener('click',e=>{
    if(e.target.closest('a'))return;
    const box=world.getBoundingClientRect();
    walk(Math.round((e.clientX-box.left)*200/box.width),Math.round((e.clientY-box.top)*100/box.height));
  });
  function begin(dir){
    stop();held=dir;
    cancelAnimationFrame(anim);anim=0;
    last=-100;frame(performance.now());
  }
  function end(){if(held){held=null;paint()}}
  for(const button of document.querySelectorAll('[data-dir]')){
    button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);begin(button.dataset.dir)};
    button.onlostpointercapture=end;
    button.onclick=e=>{if(e.detail===0){const [dx,dy]=dirs[button.dataset.dir];walk(x+dx*4,y+dy*4)}};
  }
  window.addEventListener('blur',end);
  const key=e=>keys[e.key]||keys[e.key.toLowerCase()];
  window.addEventListener('keydown',e=>{
    if(Meadow.open())return;
    const rect=view.getBoundingClientRect();
    if(dialog.open||e.altKey||e.metaKey||e.ctrlKey||e.target.closest('input,textarea,[contenteditable]')||rect.bottom<Math.min(innerHeight*.45,rect.height))return;
    const dir=key(e);
    if(dir){e.preventDefault();if(!e.repeat)begin(dir)}
    if(e.key==='Enter'&&!e.repeat&&!e.target.closest('a,button')){e.preventDefault();const p=nearby();if(p)enter(p);else notice('Walk to a door or select a building.')}
  });
  window.addEventListener('keyup',e=>{if(key(e)===held)end()});
  document.querySelectorAll('a:not(.place)').forEach(a=>a.addEventListener('click',()=>{if(!dialog.open)stop()}));
  new ResizeObserver(()=>paint()).observe(view);
  paint();
})();
