const Meadow=(()=>{
  'use strict';
  const {sprites,ball,grass,surface}=MeadowArt;
  const pets=[
    ['Mossbell','Leaf','Vine Whip','#16734c','#bce75b',2],
    ['Cindertail','Fire','Flare Rush','#af3923','#ff804a',0],
    ['Rainfin','Water','Tidal Flip','#155c9e','#52d2ff',1],
    ['Volthop','Spark','Arc Jump','#8d5302','#ffda42',5],
    ['Quartzback','Rock','Stone Roll','#524378','#a5a7fc',3],
    ['Duskwing','Wind','Sky Spiral','#664599','#e6bbff',4]
  ].map(([name,type,skill,color,fx,strong])=>({name,type,skill,color,fx,strong}));
  const $=s=>document.querySelector(s), box=$('#meadow'), field=$('#field'), ctx=field.getContext('2d');
  const saveKey='xy-meadow-1';
  let team=[0],lead=0,previous=-1,b=null,anim=0,fx=null,scene,clock=0,stamp=0;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  try{
    const saved=JSON.parse(localStorage.getItem(saveKey));
    if(saved&&Array.isArray(saved.team)){
      team=[...new Set([0,...saved.team.filter(i=>Number.isInteger(i)&&pets[i])])];
      if(team.includes(saved.lead))lead=saved.lead;
    }
  }catch{}
  function save(){
    $('#teamSize').textContent=team.length+'/6';
    try{localStorage.setItem(saveKey,JSON.stringify({team,lead}))}catch{$('#storageNote').hidden=false}
  }
  save();
  document.querySelectorAll('.wildGrass').forEach(el=>el.src=grass.toDataURL());
  document.querySelectorAll('.ballIcon').forEach(el=>el.src=ball.toDataURL());
  function backdrop(w){
    const {c,box:r,oval:o,poly:p}=surface(w,156);
    let seed=83;
    function rand(n){seed=(1664525*seed+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
    ['#56b9ed','#70d1f6','#89dffc','#b8ebf8','#f7f4c4'].forEach((col,i)=>r(col,0,i*14,w,15));
    for(let x=-32;x<w;x+=53+rand(48)){
      const y=14+rand(28);
      for(let k=0;k<6;k++)o('#fffef0',x+k*6,y,9,3+rand(8));
      r('#d2f5fa',x-8,y+3,49,5);r('#fffef0',x-15,y+6,28,2);
    }
    for(let x=-20;x<w+35;x+=38){
      const y=27+rand(24);
      p('#70b9be',x-53,74,x,y,x+60,74);p('#4b99aa',x,74,x,y,x+60,74);
      p('#ebffff',x-14,y+12,x,y,x+15,y+11,x+6,y+8,x+1,y+13,x-6,y+8);
    }
    r('#498d72',0,65,w,28);
    for(let i=0;i<2;i++){
      for(let x=-4;x<w+9;x+=6+rand(8)){
        const y=40+rand(16)+i*9;
        for(let j=0;j<4;j++){
          const a=y+j*6;
          p(i?'#246857':'#39947a',x-6-j,a+12,x,a,x+6+j,a+12);
          p(i?'#52a448':'#77be74',x-5-j,a+9,x,a,x+2,a+7);
        }
      }
    }
    for(let x=0;x<w;x+=6){
      const y=Math.round(81+Math.sin(x*.05)*3);
      o('#276f45',x,y,9,10);o('#69ad37',x,y-4,8,7);o('#b9db4d',x-1,y-7,6,3);
    }
    r('#bddc4d',0,86,w,70);r('#99cd40',0,95,w,66);r('#7dbe3d',0,123,w,33);
    for(let i=0;i<w;i++)r(['#78b645','#d5e962','#a8de47'][rand(3)],rand(w),87+rand(69),2+rand(13),1+rand(2));
    for(const [x,y,a] of [[Math.round(w*.74),89,Math.round(w*.226)],[Math.round(w*.255),140,Math.round(w*.27)]]){
      o('#498c48',x,y+3,a,12);o('#84b638',x,y+1,a,12);o('#e1f464',x,y-1,a,12);o('#c5e54c',x,y-2,a-6,9);
      o('#76ac37',x,y-1,29,5);
    }
    for(let i=0;i<100;i++){
      const x=rand(w),y=92+rand(64);
      if(y<108&&x>w*.5||y>123&&x<w*.52)continue;
      p('#448d41',x,y,x-2,y-4,x+1,y-2,x+3,y-6,x+3,y);
      if(i%3===0){o(i%2?'#fffade':'#ff9157',x,y-4,2,2);r('#ffcd2d',x,y-5,2,2)}
    }
    return c;
  }
  function draw(){
    if(!b)return;
    const w=field.clientWidth<510?238:360;
    if(!scene||field.width!==w){
      field.width=w;field.height=156;scene=backdrop(w);ctx.imageSmoothingEnabled=false;
    }
    ctx.drawImage(scene,0,0);
    const ax=Math.round(w*.255),ex=Math.round(w*.74),t=fx?Math.min(1,fx.time/fx.duration):0;
    const {kind,side}=fx||{};
    const arc=Math.sin(Math.PI*t);
    function actor(id,x,y,enemy){
      if(enemy&&(b.result==='caught'||b.result==='won'||kind==='ball'&&t>.5)||!enemy&&b.result==='lost')return;
      const attack=kind==='move'&&side===enemy;
      const hit=kind==='move'&&!attack&&t>.52;
      let dx=attack?(enemy?-1:1)*Math.round(10*arc):hit?Math.round(3*Math.sin(36*t)):0;
      const hop=motion.matches?0:Math.round(1.2+1.3*Math.sin(clock/310+(enemy?1:0)));
      const size=enemy?60:68;
      ctx.save();ctx.translate(x+dx,y-hop);if(enemy)ctx.scale(-1,1);
      if(hit&&t<.86)ctx.filter='brightness(1.8)';
      ctx.drawImage(sprites[id],-size/2,-size+4,size,size);ctx.restore();
    }
    actor(b.foe,ex,88,true);actor(lead,ax,139,false);
    function burst(x,y,count,rad,color){
      for(let i=0;i<count;i++){
        const a=i*Math.PI*2/count;
        ctx.fillStyle=i%2?color:'#fffde0';
        const u=Math.round(x+Math.cos(a)*rad),v=Math.round(y+Math.sin(a)*rad);
        ctx.fillRect(u-3,v,7,1);ctx.fillRect(u,v-3,1,7);ctx.fillRect(u-1,v-1,3,3);
      }
    }
    if(kind==='move'){
      const a=side?ex:ax,z=side?ax:ex,y=side?63:109,h=side?109:63;
      const col=fx.color;
      if(t<.62){
        const element=fx.element;
        for(let j=0;j<7;j++){
          const q=Math.max(0,t/.62-j*.046);
          const x=Math.round(a+(z-a)*q),v=Math.round(y+(h-y)*q-16*Math.sin(q*Math.PI));
          ctx.save();ctx.translate(x,v);ctx.fillStyle=j%2?'#fffcef':col;
          const r=7-j;
          if(element===0){
            ctx.rotate(q*12+j);ctx.fillRect(-r,-2,2*r,5);ctx.fillRect(1-r,-3,r,7);
          }else if(element===2){
            ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-2,-r+1,3,2);
          }else if(element===3){
            ctx.fillRect(-1,-6,3,9);ctx.fillRect(-5,0,6,3);ctx.fillRect(-5,2,3,4);
          }else if(element===5){
            ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r*1.8,q*10,q*10+4);ctx.stroke();
          }else{
            if(element===4)ctx.rotate(q*10);
            ctx.fillRect(-r,-r,2*r,2*r);
            if(element===1){ctx.fillStyle='#ffe56e';ctx.fillRect(-r/2,-r/2,r,r)}
          }
          ctx.restore();
        }
      }else burst(z,h,10,Math.round(76*(t-.62)),col);
    }
    if(kind==='ball'||b.result==='caught'){
      const q=kind==='ball'?Math.min(1,t*2):1;
      const x=Math.round(ax+(ex-ax)*q+(t>.56?4*Math.sin(t*42):0)),y=Math.round(109-35*q-65*Math.sin(q*Math.PI));
      ctx.drawImage(ball,x-12,y-12);if(t>.45)burst(ex,68,7,18+arc*10,'#ffd83a');
      if(b.result==='caught')burst(ex,69,8,24,'#ffb939');
    }
  }
  function step(ms){
    clock+=ms;
    if(fx){
      fx.time+=ms;
      if(fx.time>=fx.duration){const done=fx.done;fx=null;done()}
    }
    draw();
  }
  function loop(now){
    anim=0;if(!b||!box.open)return;
    step(Math.min(100,now-stamp));stamp=now;
    if(!motion.matches||fx)anim=requestAnimationFrame(loop);
  }
  function animate(kind,side,color,done){
    fx={kind,side,color,element:pets.findIndex(p=>p.fx===color),time:0,duration:motion.matches?70:kind==='ball'?1100:550,done};
    if(!anim){stamp=performance.now();anim=requestAnimationFrame(loop)}
  }
  function plate(sel,i,hp){
    const el=$(sel),m=pets[i];
    el.querySelector('strong').textContent=m.name;
    el.querySelector('em').textContent=m.type;
    el.querySelector('em').style.background=m.color;
    el.querySelector('span').textContent=hp+' / 100';
    const bar=el.querySelector('i');
    bar.style.width=hp+'%';bar.style.background=hp<=25?'#ec6955':hp<=50?'#f8be38':'#33b77a';
  }
  const chance=()=>b.wild<=25?100:Math.round(24+(100-b.wild)*.88);
  function sync(){
    plate('#foe',b.foe,b.wild);plate('#ally',lead,b.hp);
    $('#round').textContent=b.result?({won:'Victory',lost:'Rest time',caught:'Caught!'})[b.result]:'Turn '+b.turn;
    $('#line').textContent=b.text;
    $('#moves').hidden=!!b.result;$('#finish').hidden=!b.result;$('#recruit').hidden=b.result!=='caught';
    $('#leaveFight').textContent=b.result?'Close ×':'Run away ↗';
    $('#skillName').textContent=pets[lead].skill;
    $('#skillType').textContent=pets[lead].type+' · '+(damage(lead,b.foe))+' dmg';
    $('#skill').style.setProperty('--element',pets[lead].color);
    $('#odds').textContent=b.balls+' left · '+chance()+'%';
    for(const btn of $('#moves').children)btn.disabled=b.busy||btn.id==='throw'&&!b.balls;
    draw();
  }
  function damage(a,z){return pets[a].strong===z?46:pets[z].strong===a?25:34}
  function end(result,text){
    b.result=result;b.text=text;b.busy=false;sync();$('#resume').focus({preventScroll:true});
  }
  function counter(message){
    const foe=pets[b.foe],hit=damage(b.foe,lead)-15;
    b.text=message+' '+foe.name+' used '+foe.skill+'!';sync();
    animate('move',true,foe.fx,()=>{
      b.hp=Math.max(0,b.hp-hit);
      if(!b.hp)return end('lost',pets[lead].name+' needs a rest. Your team will recover back in town.');
      b.turn++;b.busy=false;
      b.text=message+' '+foe.skill+' dealt '+hit+' damage.';sync();
    });
  }
  function act(move){
    if(!b||b.busy||b.result||move==='throw'&&!b.balls)return;
    const enemy=pets[b.foe];
    b.busy=true;
    if(move==='throw'){
      b.balls--;
      const success=Math.random()*100<chance();
      b.text='You threw a Field Ball!';sync();
      animate('ball',false,'',()=>{
        if(!success)return counter(enemy.name+' broke free!');
        const known=team.includes(b.foe);
        if(!known)team.push(b.foe);
        save();end('caught',enemy.name+' caught! '+(known?'Already in your team.':'Added to My pets.'));
      });
    }else{
      const soft=move==='soft',hit=soft?Math.min(b.wild-1,25):damage(lead,b.foe);
      b.text=pets[lead].name+' used '+(soft?'Soft Strike':pets[lead].skill)+'!';sync();
      animate('move',false,soft?'#ffdd64':pets[lead].fx,()=>{
        b.wild-=hit;
        if(b.wild<=0){b.wild=0;return end('won',enemy.name+' fainted. You won the battle!')}
        counter((hit>34?'Super effective! ':'')+'You dealt '+hit+' damage.');
      });
    }
  }
  function show(fight){
    $('#battle').hidden=!fight;$('#guide').hidden=fight;
    $('#meadowTitle').textContent=fight?'Wild encounter':'My pets';
    box.showModal();box.scrollTop=0;
  }
  function meet(){
    const pool=pets.map((_,i)=>i).filter(i=>i!==lead&&i!==previous);
    previous=pool[Math.floor(Math.random()*pool.length)];
    const p=pets[previous];
    b={foe:previous,hp:100,wild:100,turn:1,balls:3,text:'A wild '+p.name+' appeared! Lower its HP to improve your catch.',busy:false,result:null};
    show(true);sync();stamp=performance.now();loop(stamp);
  }
  function guide(){
    $('#roster').replaceChildren();
    pets.forEach((p,i)=>{
      const owned=team.includes(i),btn=document.createElement('button');
      btn.disabled=!owned;btn.style.setProperty('--element',p.color);
      btn.innerHTML='<img alt=""><strong>'+ (owned?p.name:'???')+'</strong><small>'+p.type+' · '+(i===lead?'Lead':owned?'Select':'Wild')+'</small>';
      btn.setAttribute('aria-pressed',String(i===lead));
      btn.firstChild.src=sprites[i].toDataURL();
      btn.onclick=()=>{lead=i;save();box.close()};
      $('#roster').append(btn);
    });
    $('#round').textContent=team.length+' / 6';$('#leaveFight').textContent='Back ×';show(false);
  }
  $('#skill').onclick=()=>act('skill');$('#soft').onclick=()=>act('soft');$('#throw').onclick=()=>act('throw');
  $('#leaveFight').onclick=$('#resume').onclick=()=>box.close();
  $('#recruit').onclick=()=>{lead=b.foe;save();box.close()};
  box.addEventListener('keydown',e=>{
    if(e.repeat||!b||e.altKey||e.ctrlKey||e.metaKey)return;
    const id={'1':'skill','2':'soft','3':'throw'}[e.key];
    if(id){e.preventDefault();act(id)}
  });
  box.addEventListener('close',()=>{
    cancelAnimationFrame(anim);anim=0;fx=null;b=null;$('.view').focus({preventScroll:true});
  });
  const path=()=>7+Math.floor(Math.random()*9);
  let until=path();
  return {
    guide,open:()=>box.open,
    walk(x,y){
      if(x<83||x>107||y<20||y>86||y>=44&&y<=54)return false;
      if(--until>0)return false;
      until=path();meet();return true;
    },
    step(ms){if(b)step(ms)},
    state:()=>({mode:b?(b.result||'battle'):box.open?'guide':'town',lead:pets[lead].name,team:team.map(i=>pets[i].name),grassSteps:until,
      battle:b&&{...b,foe:pets[b.foe].name,type:pets[b.foe].type,catchPercent:chance(),action:fx?.kind,keys:'1 skill, 2 soft strike, 3 field ball, Esc leave'}})
  };
})();
