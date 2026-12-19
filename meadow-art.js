// Original low-resolution sprites. Each layer snaps to the same pixel grid.
const MeadowArt = (() => {
  const ink='#162c40', white='#fffbe0', gold='#ffd54b';
  function surface(w,h){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const g=c.getContext('2d');
    g.imageSmoothingEnabled=false;
    function box(color,x,y,w=1,h=1){
      g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
    }
    function oval(color,x,y,a,b){
      for(let i=-b;i<=b;i++){
        const r=Math.floor(a*Math.sqrt(1-(i/(b+.35))**2));
        box(color,x-r,y+i,2*r+1);
      }
    }
    function poly(color,...p){
      const ys=p.filter((_,i)=>i%2);
      for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
        let xs=[];
        for(let i=0;i<p.length;i+=2){
          const j=(i+2)%p.length;
          if((p[i+1]>y)!==(p[j+1]>y))xs.push(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1]));
        }
        xs.sort((a,b)=>a-b);
        for(let i=0;i<xs.length;i+=2) box(color,Math.round(xs[i]),y,1+Math.round(xs[i+1])-Math.round(xs[i]));
      }
    }
    return {c,g,box,oval,poly};
  }
  function outline(c){
    const s=surface(c.width,c.height);
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])s.g.drawImage(c,dx,dy);
    s.g.globalCompositeOperation='source-in';s.box(ink,0,0,c.width,c.height);
    s.g.globalCompositeOperation='source-over';s.g.drawImage(c,0,0);
    return s.c;
  }
  function pet(n){
    const {c,box:b,oval:o,poly:p}=surface(52,52);
    const [base,shade,light,tint]=[
      ['#8ed443','#247358','#e0fa6b','#ff9976'],
      ['#ff7139','#b63d42','#ffb843','#ffdd50'],
      ['#40b9ed','#3356af','#98f9f6','#ffa4a5'],
      ['#ffbc2d','#af552c','#fff277','#ff7a48'],
      ['#8e90b0','#45446d','#c2c8e2','#66f6de'],
      ['#ac91ef','#57479b','#e5ceff','#ffd972']
    ][n];
    function eye(x,y){
      o(ink,x,y,2,3);b('white',x,y-2,2,2);b('#66888b',x-1,y+2,2);
    }
    function flower(x,y){
      for(const [dx,dy] of [[0,-3],[0,3],[3,0],[-3,0]])o(white,x+dx,y+dy,2,2);
      o('#f98930',x,y,2,2);b(gold,x-1,y-1,2,2);
    }
    if(n===0){ // Mossbell, a meadow ram with a crown of leaves
      p(shade,23,18,13,13,10,4,21,7,26,15,31,5,40,3,38,11,28,18);
      p(light,23,15,14,10,11,5,20,8);p(base,26,14,32,6,39,4,34,10);
      o(shade,10,34,7,6);o(base,10,32,6,5);
      for(const x of [14,24,34]){o(shade,x,43,4,4);b('#613849',x-3,45,7,3)}
      for(const [x,y] of [[18,33],[28,34],[35,32],[30,21],[19,22]]){
        o(shade,x,y,10,9);o(base,x,y-2,10,8);o(light,x-2,y-6,5,3);
      }
      o('#d38848',29,27,12,11);o('#ffe9ad',29,25,12,11);
      o(shade,40,19,6,5);o(base,40,17,6,5);
      o('#9b4e34',15,22,8,9);o('#ffb648',15,21,8,8);o('#fff3ad',14,18,6,4);
      o('#ad582a',16,22,5,5);o('#ffbe5c',17,23,4,4);b('#9b4e34',16,21,3,3);
      for(const x of [22,28,33])o(base,x,15,5,4);
      flower(21,13);eye(27,26);eye(37,25);b(tint,23,30,4,2);b(ink,31,29,3,1);b(ink,32,30);
      b('#e04530',26,38,9,2);o('#c27927',31,41,3,3);o(gold,31,40,3,2);b(white,30,39,2);
    }else if(n===1){ // Hearth-tail
      p(shade,23,40,8,43,3,36,5,22,14,32,24,31);
      p(base,17,38,6,35,3,20,8,25,9,11,16,24,13,33);
      p(light,10,34,6,26,10,29,11,20,15,30);b(white,10,29,3,4);
      for(const x of [20,34]){o(shade,x,44,6,3);o(base,x+1,43,5,2)}
      o(shade,26,35,12,10);o(base,26,32,11,10);o(white,30,36,7,7);
      p(shade,15,23,16,10,24,13,28,4,32,12,43,8,41,24);
      p(base,16,21,17,11,25,15,28,6,32,14,42,10,38,23);
      o(shade,30,24,14,9);o(base,29,21,14,10);o(light,28,15,8,3);
      p(white,20,26,30,27,33,24,45,23,42,30,34,32,26,31);
      eye(28,22);eye(39,21);b(ink,34,25,3,2);b('#cc3141',22,25,4,2);
      o(shade,20,35,4,5);o(base,21,34,4,5);b(light,19,31,4,2);
      b(gold,31,17,3);b(gold,32,15,1,4);
    }else if(n===2){ // Rainfin, a rain cloud ray
      p(shade,18,32,10,40,3,39,8,33,2,27,11,28,20,22);
      p(base,18,29,5,38,9,33,4,28,12,29,19,24);
      p(light,22,20,22,9,26,12,31,4,32,12,37,8,34,22);
      b(shade,25,13,3,6);o(shade,29,29,16,14);o(base,28,26,16,13);
      o(light,26,19,10,4);o(white,23,18,4,2);
      o(white,32,34,12,6);p(shade,22,31,13,40,11,30,16,26);
      p(light,21,29,14,37,12,30,17,27);
      eye(27,27);eye(39,26);b(tint,22,30,4,2);b(ink,32,31,4);b(ink,33,32,2);
      for(const [x,y,r] of [[10,14,3],[16,8,2],[43,12,2]]){o(light,x,y,r,r);b(white,x-1,y-1,2)}
    }else if(n===3){ // Volthop, a spring-footed hare
      p(shade,24,25,11,13,8,4,17,7,25,17,30,6,39,2,37,13,32,24);
      p(base,23,21,12,13,9,5,17,9,25,19,31,7,38,3,34,14,31,21);
      p(ink,10,5,17,8,13,11);p(ink,30,9,38,3,36,11,34,9);
      p(tint,15,11,22,15,23,21);p(tint,29,19,33,10,34,14);
      p(shade,19,36,6,40,9,31,3,31,9,21,12,25,9,28,15,28,12,35,20,31);
      o(shade,25,36,11,10);o(base,26,34,10,10);o(light,30,37,6,6);
      for(const x of [19,33]){o(shade,x,45,6,2);o(light,x+1,44,5,2)}
      o(shade,29,26,14,9);o(base,29,24,14,9);
      p(light,27,16,35,16,30,20,34,20,28,24,30,20,26,20);
      eye(27,26);eye(39,26);b(ink,32,29,3);b(white,32,30,2,2);b(tint,21,29,4,2);
      o(shade,21,37,4,4);o(base,22,36,4,4);b(white,21,36,4);
    }else if(n===4){ // Quartzback
      for(const [x,y] of [[14,13],[23,6],[31,10]]){
        p('#157d83',x-5,25,x-4,y+3,x,y,x+6,y+6,x+5,24);
        p(tint,x-3,22,x-3,y+4,x,y+1,x+2,y+5,x+1,23);
        b(white,x-2,y+4,2,4);
      }
      for(const x of [17,33]){o(shade,x,43,6,4);b(base,x-4,42,9,3)}
      p(shade,10,34,12,20,21,15,35,15,42,22,41,36,34,43,18,43);
      p(base,11,31,13,20,23,16,35,16,41,23,37,34,22,37);
      p(light,14,22,22,16,35,16,38,20,26,22);
      o(ink,31,28,10,6);for(const x of [27,36]){b(tint,x,25,3,6);b(white,x,25,2,2)}
      for(const x of [10,42]){o(shade,x,36,6,7);o(base,x,34,6,6);b(light,x-4,30,7,3);b(tint,x-2,36,5,2)}
      b(tint,29,37,4,3);
    }else{ // Duskwing, a wind owl
      for(const x of [6,11,16])p(shade,24,40,x,44,x+6,36,22,31);
      p(shade,23,28,15,8,29,16,42,7,38,28);p(light,23,22,16,10,29,18,41,9,35,24);
      o(shade,26,31,15,13);o(base,26,28,15,13);o(white,31,35,8,7);
      for(const x of [25,36]){o(light,x,25,7,7);o(white,x,25,6,6);eye(x+1,25);b(gold,x-2,43,5,2)}
      p('#ed853f',28,29,35,29,31,34);b(gold,29,29,5,2);
      for(let i=0;i<3;i++){o(shade,11+i*2,21+i*5,8,5);o(base,11+i*2,19+i*5,8,4);b(light,5+i*2,17+i*5,8,3)}
      b(white,29,15,3,6);b(white,27,17,7,2);
    }
    return outline(c);
  }
  function ball(){
    const {c,box:b,oval:o,poly:p}=surface(24,24);
    o('#bf6b23',12,12,10,10);o(gold,12,11,10,9);o('#057577',12,11,8,8);
    o('#24d7bf',12,9,7,6);b(white,8,5,4,2);b(white,6,7,2,3);
    p(ink,2,10,12,14,22,10,21,14,12,18,3,14);o(ink,12,14,5,5);o(gold,12,14,4,4);
    b(white,11,11,2,6);b(white,9,13,6,2);
    return outline(c);
  }
  function grass(){
    const {c,box:b,poly:p,oval:o}=surface(120,106);
    let seed=312;
    function rand(n){seed=(seed*16807)%2147483647;return seed%n}
    for(let j=0;j<10;j++)for(let i=0;i<10;i++){
      const x=8+11*i+rand(5),y=12+j*9+rand(6);
      if(((x-60)/62)**2+((y-57)/51)**2>1||rand(12)===0)continue;
      o('#498d2f',x,y,7,2);
      for(const dir of [-1,1,0]){
        const u=x+dir*3,h=y-6-rand(6),v=u+dir*4+rand(4)-2;
        p('#136a34',u-3,y,v,h,u+3,y-4,u+2,y+2);
        p('#37a632',u-2,y-2,v,h,u+2,y-5,u+2,y);
        p('#8ed827',u-1,y-4,v,h,u+1,y-5);
        b('#e0f854',v,h,1,2);
      }
      if(rand(10)===1){o(white,x,y-6,2,2);b('#ffb217',x-1,y-7,2,2)}
    }
    return c;
  }
  return {sprites:Array.from({length:6},(_,i)=>pet(i)),ball:ball(),grass:grass(),surface};
})();
