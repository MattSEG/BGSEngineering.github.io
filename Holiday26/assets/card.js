window.BGSHoliday = (() => {
  // Silhouettes and punched details, laid out in 480 × 400 design units.
  const cards=[
    {name:'Roadrunner in a Santa hat',fill:[
      'M45 131 171 177Q196 157 234 172L261 183 290 151Q280 123 297 104Q316 86 348 94L395 113 433 126 393 132 355 139 331 179 313 223Q280 257 209 241L130 220 66 193 145 203 122 192 61 163 153 184Z',
      'M298 97Q308 67 327 46Q347 26 378 50L390 62 383 70Q367 56 352 56L350 97Z',
      'M295 99Q295 87 309 86L348 87Q362 88 361 97L359 108 296 108Z',
      'M384 70a11 11 0 1 0 22 0a11 11 0 1 0-22 0',
      'M215 229 231 232 222 275 253 287 246 298 209 287 205 274Z',
      'M257 228 274 223 280 271 311 283 305 296 271 284 265 272Z'],
      holes:['M333 117a7 7 0 1 0 14 0a7 7 0 1 0-14 0','M160 207Q206 176 265 203Q225 229 167 216Z'],
      tail:'M50 300h97v7H50zm15 19h69v6H65zm246-16h107v7H311zm25 17h55v6h-55z'},
    {name:'Crooked Christmas tree',fill:[
      'M240 62 291 133 274 133 322 197 299 197 352 261 325 261 377 325 260 325 260 359 218 359 218 325 103 325 157 261 129 261 184 197 160 197 205 133 188 133Z',
      'M240 20 246 36 264 41 246 47 240 64 234 47 216 41 234 35Z',
      'M351 249 357 248 368 274 362 278Z',
      'M374 264a20 20 0 1 0 0 40a20 20 0 1 0 0-40'],
      holes:['M205 149Q248 173 282 141L290 151Q250 190 197 159Z','M173 207Q239 242 298 208L306 219Q240 257 164 221Z','M139 273Q240 310 327 267L338 280Q235 319 130 285Z','M204 200a8 8 0 1 0 16 0a8 8 0 1 0-16 0','M259 257a9 9 0 1 0 18 0a9 9 0 1 0-18 0','M371 274a5 5 0 1 0 10 0a5 5 0 1 0-10 0']},
    {name:'Wobbly dreidel',fill:[
      'M130 114 281 72 339 102 339 239 263 332 192 314 130 259Z',
      'M215 59 210 31 223 22 244 27 251 66 234 81Z',
      'M78 359Q130 337 181 349L186 357Q136 346 79 371Z',
      'M302 348Q355 340 400 359L400 370Q346 351 302 360Z'],
      holes:['M146 126 156 124 157 253 205 293 199 304 145 258Z','M281 80 291 83 288 273 262 320 252 317 278 271Z','M192 156 253 140 254 153 233 159 233 240 218 244 218 164 193 172Z','M304 147 319 150 319 223 303 243Z']},
    {name:'Snowman waving',fill:[
      'M243 188a64 52 0 1 0 0 104a64 52 0 1 0 0-104',
      'M247 257a84 64 0 1 0 0 128a84 64 0 1 0 0-128',
      'M149 99a48 47 0 1 0 96 0a48 47 0 1 0-96 0',
      'M147 57 171 54 165 23 218 14 228 41 247 38 251 51 151 69Z',
      'M235 98 277 101 240 109Z',
      'M177 234 127 198 92 200 93 190 114 187 100 171 107 165 130 186 184 224Z',
      'M297 232 342 190 356 173 362 180 355 197 377 188 381 197 344 207 306 243Z',
      'M164 174Q220 165 280 185L278 200Q218 185 166 191Z',
      'M275 185 295 186 306 219 291 226Z'],
      holes:['M174 92a7 7 0 1 0 14 0a7 7 0 1 0-14 0','M206 86a6 6 0 1 0 12 0a6 6 0 1 0-12 0','M182 120Q208 133 227 112L233 117Q213 144 182 128Z','M227 224a8 8 0 1 0 16 0a8 8 0 1 0-16 0','M239 256a8 8 0 1 0 16 0a8 8 0 1 0-16 0','M245 311a9 9 0 1 0 18 0a9 9 0 1 0-18 0']},
    {name:'Forklift with a giant present',fill:[
      'M45 223H137V155H223L245 250H259V183H275V300H251L240 319H53L37 291Z',
      'M260 285H455V300H260Z',
      'M84 313a37 37 0 1 0 74 0a37 37 0 1 0-74 0',
      'M174 315a36 36 0 1 0 72 0a36 36 0 1 0-72 0',
      'M273 104H443V282H273Z',
      'M260 91H455V126H260Z',
      'M344 92Q292 87 288 50Q285 20 314 28Q347 37 357 78Q358 50 384 28Q414 7 424 42Q430 81 363 92Z'],
      holes:['M152 171H213L228 247H152Z','M63 239H116V253H63Z','M100 313a21 21 0 1 0 42 0a21 21 0 1 0-42 0','M190 315a20 20 0 1 0 40 0a20 20 0 1 0-40 0','M346 94H370V282H346Z','M273 126H443V134H273Z','M346 79Q337 49 310 45Q297 43 302 57Q309 73 346 79Z','M370 79Q402 70 409 48Q409 36 395 47Q378 61 370 79Z']}
    ,{name:'Striped candy cane',fill:[
      'M180 342V122C180 77 216 43 261 43C306 43 342 78 342 122V148C342 160 332 170 320 170C308 170 298 160 298 148V122C298 101 282 86 261 86C240 86 224 101 224 122V342C224 354 214 363 202 363C190 363 180 354 180 342Z']}
  ];
  const randomFirst=[0,3,4];
  let selected=(new URLSearchParams(location.hash.slice(1)).get('s')==='2'||new URLSearchParams(location.search).get('surprise')==='dreidel')?2:randomFirst[Math.floor(Math.random()*randomFirst.length)];
  const points=cards.map(spec=>{
    const c=document.createElement('canvas'); c.width=480;c.height=400;
    const k=c.getContext('2d',{willReadFrequently:true});
    k.fillStyle='#fff';
    for(const p of spec.fill)k.fill(new Path2D(p));
    if(spec.tail)k.fill(new Path2D(spec.tail));
    k.globalCompositeOperation='destination-out';
    for(const p of spec.holes||[])k.fill(new Path2D(p));
    const raw=k.getImageData(0,0,480,400).data,face=[],edge=[];
    const filled=(x,y)=>raw[(y*480+x)*4+3]>155;
    const depth=new Uint16Array(480*400);
    for(let y=1;y<399;y++)for(let x=1;x<479;x++){
      const j=y*480+x;
      if(filled(x,y))depth[j]=Math.min(120,depth[j-1]+1,depth[j-480]+1,depth[j-481]+1,depth[j-479]+1);
    }
    for(let y=398;y>0;y--)for(let x=478;x>0;x--){
      const j=y*480+x;
      if(depth[j])depth[j]=Math.min(depth[j],depth[j+1]+1,depth[j+480]+1,depth[j+481]+1,depth[j+479]+1);
    }
    for(let y=8;y<392;y+=2)for(let x=8;x<472;x+=2){
      const d=depth[y*480+x];if(!d)continue;
      const bevel=Math.min(d/14,1);
      face.push([x,y,23+9*bevel+Math.min(d/85,1)*10]);
      if(d<=3)edge.push([x,y,0]);
    }
    return {face,edge};
  });
  let remaining=cards.map((_,i)=>i).filter(i=>i!==selected);
  let first=true;
  function advance(){
    if(first){first=false;return;}
    if(!remaining.length) remaining=cards.map((_,i)=>i);
    const options=remaining.filter(i=>i!==selected);
    selected=options[Math.floor(Math.random()*options.length)];
    remaining=remaining.filter(i=>i!==selected);
  }
  return{index:()=>selected,point:(i)=>{const {face,edge}=points[selected];
    if(i%10<3&&edge.length){
      const [x,y]=edge[(i*2791)%edge.length];
      return [x,y,-36+((i*83)%71)];
    }
    return face[(i*2791)%face.length];},name:()=>cards[selected].name,advance};
})();

window.BGSVolume = (() => {
  const PI=Math.PI,T=2*PI;
  const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,s)=>a.map(v=>v*s);
  const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/(Math.hypot(...a)||1)), lerp=(a,b,t)=>add(a,mul(sub(b,a),t));
  const R=()=>{let n=0xb65f2;return()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};};
  const build=()=>{
    let rng=R(),sets=[];
    function make(fn){let a=[];sets.push(a);fn(a);}
    function push(a,p,n,tag=0,accent=0){a.push({p,n,tag,accent});}
    function box(a,c,sz,N,tag=0,accent=0){
      const weights=[sz[1]*sz[2],sz[0]*sz[2],sz[0]*sz[1]],area=weights.reduce((p,q)=>p+q);
      for(let i=0;i<N;i++){
        let k=rng()*area,axis=0;while(axis<2&&k>weights[axis])k-=weights[axis++];
        const side=rng()<.5?-1:1,n=[0,0,0],p=sz.map(s=>(rng()-.5)*s);p[axis]=sz[axis]*side*.5;n[axis]=side;
        push(a,add(c,p),n,tag,accent);
      }
    }
    function ell(a,c,r,N,tag=0,accent=0,dir=[1,0,0]){
      const u=unit(dir),v=unit(cross([0,0,1],u)),w=cross(u,v);
      for(let i=0;i<N;i++){
        const s=(rng()-.5)*2,aa=rng()*T,f=Math.sqrt(1-s*s);
        const d=[s,Math.cos(aa)*f,Math.sin(aa)*f];
        const p=add(c,add(add(mul(u,d[0]*r[0]),mul(v,d[1]*r[1])),mul(w,d[2]*r[2])));
        const n=unit(add(add(mul(u,d[0]/r[0]),mul(v,d[1]/r[1])),mul(w,d[2]/r[2])));
        push(a,p,n,tag,accent);
      }
    }
    function cone(a,A,B,r0,r1,N,tag=0,accent=0){
      const d=unit(sub(B,A)),along=Math.hypot(...sub(B,A)),u=unit(cross(Math.abs(d[2])<.87?[0,0,1]:[0,1,0],d)),v=cross(d,u);
      for(let i=0;i<N;i++){
        const z=rng(),theta=rng()*T,rr=r0+(r1-r0)*z;
        const around=add(mul(u,Math.cos(theta)),mul(v,Math.sin(theta)));
        push(a,add(lerp(A,B,z),mul(around,rr)),unit(add(around,mul(d,(r0-r1)/along))),tag,accent);
      }
    }
    function cubicTip(a,top,tip,half,N){
      for(let i=0;i<N;i++){
        const side=i%4,t=Math.sqrt(rng()),u=(rng()-.5)*2, h=half*t;
        const angle=side*PI*.5,s=Math.sin(angle),c=Math.cos(angle);
        push(a,[u*h*c+h*s,tip+(top-tip)*t,h*c-u*h*s],unit([s,-half/(top-tip),c]),0,.08);
      }
    }
    const birdLegs=[{hip:[.23,-.14,.24],knee:[.25,-.54,.24],ankle:[.31,-.98,.24]},
                    {hip:[.23,-.14,-.24],knee:[.25,-.54,-.24],ankle:[.31,-.98,-.24]}];
    make(a=>{
      ell(a,[.01,.04,0],[.71,.37,.31],1750,0,.11,[1,.13,0]);
      for(const z of [-1,1])ell(a,[-.14,.03,z*.24],[.49,.19,.105],280,0,.19,[1,.10,0]);
      ell(a,[.53,.31,0],[.53,.20,.20],780,0,.10,[.43,.90,0]);
      ell(a,[.72,.73,0],[.30,.23,.21],680,0,.21,[1,.03,0]);
      cone(a,[.88,.71,0],[1.36,.64,0],.118,.006,430,0,.33);
      for(const z of [-1,1])ell(a,[.846,.775,z*.17],[.056,.056,.038],80,0,.74);
      for(let i=0;i<4;i++){const off=(i-1.5)*.07;
        ell(a,[-.79,.24+off,off],[.86,.080,.067],240,0,.12,[1,-.34+off,0]);}
      ell(a,[.68,.93,0],[.32,.073,.225],250,0,.76);
      cone(a,[.67,.95,0],[.48,1.24,-.05],.225,.025,430,0,.40);
      ell(a,[.46,1.24,-.05],[.095,.088,.09],140,0,.86);
      for(const [j,L] of birdLegs.entries()){
        const part=11+j*3;
        cone(a,L.hip,L.knee,.042,.036,190,part,.27);
        cone(a,L.knee,L.ankle,.036,.026,225,part+1,.27);
        for(const z of [-1,0,1])cone(a,L.ankle,[L.ankle[0]+.19,L.ankle[1]-.025,L.ankle[2]+z*.066],.028,.006,75,part+2,.33);
      }
    });
    make(a=>{
      cone(a,[0,-1.13,0],[0,-.71,0],.15,.15,220,0,.25);
      for(const [y,w] of [[-.70,1.02],[-.31,.85],[.08,.68],[.43,.49],[.72,.3]])cone(a,[0,y,0],[0,y+.66,0],w,.026,690,0,.09);
      const star=[];
      for(let j=0;j<10;j++){const t=j*PI/5,r=j%2?.125:.28;star.push([r*Math.sin(t),1.37+r*Math.cos(t),0]);}
      for(let j=0;j<10;j++)for(let k=0;k<38;k++){
        let p=lerp(star[j],star[(j+1)%10],rng());p=lerp([0,1.37,0],p,.4+rng()*.59);p[2]=(rng()-.5)*.065;push(a,p,[0,0,1],3,.91);
      }
    });
    make(a=>{
      box(a,[0,.12,0],[1.24,1.15,1.24],3000,0,.21);
      cubicTip(a,-.455,-1.28,.62,1350);
      cone(a,[0,.65,0],[0,1.20,0],.15,.142,450,0,.37);
      const c=document.createElement('canvas');c.width=c.height=110;const q=c.getContext('2d',{willReadFrequently:true});
      q.font='900 85px Arial';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';
      ['נ','ג','ה','ש'].forEach((ch,k)=>{
        q.clearRect(0,0,110,110);q.fillText(ch,55,57);const bits=q.getImageData(0,0,110,110).data;
        const A=k*PI/2,si=Math.sin(A),co=Math.cos(A);
        for(let y=11;y<99;y+=2)for(let x=13;x<98;x+=2)if(bits[(y*110+x)*4+3]>190){
          const u=(x-55)*.0104,v=.15-(y-55)*.0104,z=.633;
          push(a,[u*co+z*si,v,z*co-u*si],[si,0,co],0,.92);
        }
      });
    });
    make(a=>{
      ell(a,[0,-.63,0],[.73,.59,.60],2150,0,.14);
      ell(a,[0,.14,0],[.56,.48,.51],1540,0,.14);
      ell(a,[0,.83,.02],[.43,.40,.39],930,4,.16);
      ell(a,[0,1.17,.01],[.50,.075,.43],265,4,.58);
      cone(a,[0,1.17,.01],[0,1.52,.01],.29,.27,400,4,.32);
      cone(a,[.155,.84,.31],[.64,.78,.39],.115,.008,220,4,.50);
      for(const x of [-.15,.10])ell(a,[x,.955,.345],[.057,.057,.047],60,4,.71);
      for(const y of [-.06,.15,.39])ell(a,[0,y,.49],[.069,.068,.042],67,0,.72);
      cone(a,[-.47,.16,0],[-.99,.46,-.07],.043,.029,260,0,.45);
      cone(a,[.43,.16,0],[.95,.48,.12],.051,.039,280,8,.48);
      for(const f of [-.10,.03,.15])cone(a,[.90,.44,.12],[1.03+f*.35,.68+f,.15+f*.5],.027,.014,105,8,.55);
    });
    const axles=[{x:-1.08,y:-.65,r:.31},{x:.10,y:-.62,r:.35}];
    make(a=>{
      box(a,[-.46,-.27,0],[1.68,.47,.95],1280,0,.30);
      box(a,[-1.16,.06,0],[.43,.48,.98],430,0,.27);
      box(a,[-.49,.17,0],[.49,.13,.52],172,0,.33);
      box(a,[-.68,.36,0],[.11,.36,.54],157,0,.27);
      for(const x of [-.96,.30])for(const z of [-.43,.43])box(a,[x,.48,z],[.066,.94,.068],155,0,.55);
      box(a,[-.33,1.0,0],[1.39,.089,.98],480,0,.39);
      for(const z of [-.30,.30]){
        box(a,[.50,.13,z],[.075,1.62,.075],270,0,.53);
        box(a,[.96,-.58,z],[.96,.086,.12],255,0,.55);
      }
      box(a,[.52,-.46,0],[.085,.39,.77],270,0,.44);
      const c=[1.00,.21,0];
      box(a,c,[.91,1.45,.85],1740,0,.24);
      box(a,[c[0],.951,0],[.97,.105,.91],433,0,.30);
      for(const z of [-.435,.435]){
        box(a,[c[0],.22,z],[.13,1.45,.024],220,0,.95);
        box(a,[c[0],.42,z],[.91,.115,.024],190,0,.97);
      }
      for(const x of [c[0]-.463,c[0]+.463])box(a,[x,.22,0],[.023,1.45,.13],160,0,.91);
      for(const side of [-1,1]){
        const P=[c[0],1.009,.03], freq=.34;
        for(let j=0;j<15;j++){
          const a0=j/15*T,a1=(j+1)/15*T, point=t=>[P[0]+side*freq*.5*(1-Math.cos(t)),P[1]+.16*Math.pow(Math.sin(t*.5),1.2)+.098*Math.sin(t),P[2]+.042*Math.sin(t)];
          cone(a,point(a0),point(a1),.032,.032,26,0,.95);
        }
      }
      for(const [i,w] of axles.entries())for(const side of [-1,1]){
        const a0=side*.41,a1=side*.61,part=21+i;
        cone(a,[w.x,w.y,a0],[w.x,w.y,a1],w.r,w.r,280,part,.17);
        for(let j=0;j<315;j++){
          const theta=rng()*T,rad=Math.sqrt(rng())*w.r;
          const spoke=Math.abs(Math.sin(theta*3))<.14&&rad>w.r*.19&&rad<w.r*.75;
          const tint=rad>w.r*.77?.25:spoke?.82:rad<w.r*.24?.62:.31;
          push(a,[w.x+rad*Math.cos(theta),w.y+rad*Math.sin(theta),a1],[0,0,side],part,tint);
        }
      }
    });
    make(a=>{
      const cx=.10,cy=.61,bend=.56,r=.17,stem=1.91,tip=.25;
      const length=stem+PI*bend+tip;
      for(let i=0;i<5400;i++){
        const along=rng()*length,phi=rng()*T;
        let pos,normal;
        if(along<stem){pos=[cx-bend,cy-stem+along,0];normal=[1,0,0];}
        else if(along<stem+PI*bend){const u=PI-(along-stem)/bend;pos=[cx+bend*Math.cos(u),cy+bend*Math.sin(u),0];normal=[-Math.cos(u),-Math.sin(u),0];}
        else {pos=[cx+bend,cy-(along-stem-PI*bend),0];normal=[-1,0,0];}
        const n=[normal[0]*Math.cos(phi),normal[1]*Math.cos(phi),Math.sin(phi)];
        const stripe=((along/.40+phi/T)%1)<.38;
        push(a,add(pos,mul(n,r)),n,stripe?31:30,.88);
      }
      ell(a,[cx-bend,cy-stem,0],[r,r,r],190,30,.88);
      ell(a,[cx+bend,cy-tip,0],[r,r,r],190,31,.88);
    });
    return sets;
  };
  let meshes;
  return {point:(type,i)=>{meshes??=build();const m=meshes[type];return m[(Math.imul(i+1,2654435761)>>>0)%m.length];}};
})();


const cardEase=(a,b,x)=>{const z=Math.max(0,Math.min(1,(x-a)/(b-a)));return z*z*(3-2*z);};
function cardScene(mode,t){
  const e=cardEase;
  if(mode==='ready')return {phase:'ready',time:8,p:1,holiday:0,lift:1,white:1,burst:0,fade:1};
  if(mode==='still')return {phase:'surprise',time:2.5,p:0,holiday:1,lift:0,white:0,burst:0,fade:1};
  if(mode==='intro')return {phase:'forming',time:t,p:e(.08,1.32,t),holiday:0,lift:e(1.30,1.63,t),white:e(1.63,1.95,t),burst:0,fade:e(0,.42,t)};
  const out=e(.01,.48,t), settle=e(.45,1.52,t), returning=e(4.23,5.75,t);
  return {
    phase:t<.53?'burst':t<1.32?'resolving':t<3.86?'surprise':'returning', time:t,
    p:1-e(1.51,2.02,t)+returning,holiday:settle*(1-e(3.78,4.54,t)),
    lift:1-e(.12,.87,t)+e(5.78,6.28,t),white:1-e(0,.16,t)+e(6.31,6.71,t),
    burst:out*(1-e(.62,1.55,t)),fade:1
  };
}

function cardController(stage,render,setVariant=()=>{}){
  const pref=matchMedia('(prefers-reduced-motion: reduce)');
  const trigger=stage.querySelector('[data-logo-trigger]');
  const prompt=stage.querySelector('[data-logo-prompt]');
  const status=stage.querySelector('[data-card-status]');
  const pause=document.querySelector('[data-replay]');
  const event=new AbortController(), signal=event.signal;
  let mode=pref.matches?'ready':'intro', time=0, raf=0, last=0, paused=false, played=false;
  const active=()=>mode==='intro'||mode==='reveal';
  function draw(){
    const scene=cardScene(mode,time);render(scene);stage.dataset.phase=scene.phase;
  }
  function state(){
    if(trigger){trigger.hidden=false;trigger.setAttribute('aria-disabled',String(mode==='reveal'));trigger.setAttribute('aria-label','Play the holiday surprise animation');}
    if(prompt){prompt.hidden=mode==='reveal';const label=played?' the logo for another surprise':' the logo to play a surprise';
      // Keep the click/tap wording responsive without replacing the accessibility target.
      if(!prompt.querySelector('[data-instruction]'))prompt.innerHTML='<span class="desk">Click</span><span class="touch">Tap</span><span data-instruction></span>';
      prompt.querySelector('[data-instruction]').textContent=label;
    }
    if(pause){pause.hidden=!active();pause.textContent=paused?'Resume animation':'Pause animation';}
  }
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function resume(){if(active()&&!paused&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);}
  function frame(now){
    raf=0;
    if(!active()||paused||document.hidden){last=0;return;}
    if(last)time+=Math.min(.12,(now-last)/1000);
    last=now;
    if(time>=(mode==='intro'?1.98:6.75)){mode='ready';time=0;last=0;state();}
    draw();resume();
  }
  function next(){
    if(mode==='reveal')return;
    stop();paused=false;time=0;mode='reveal';played=true;window.BGSHoliday.advance();
    if(status)status.textContent=window.BGSHoliday.name();
    setVariant();state();draw();resume();
  }
  if(trigger)trigger.addEventListener('click',()=>next(),{signal});
  if(pause)pause.addEventListener('click',()=>{if(!active())return;paused=!paused;if(paused)stop();else resume();state();},{signal});
  pref.addEventListener('change',()=>{stop();mode='ready';time=0;paused=false;state();draw();},{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else resume();},{signal});
  window.addEventListener('pageshow',resume,{signal});
  state();draw();resume();
  return {draw, dispose(){stop();event.abort();},seek(modeName,t){stop();render(cardScene(modeName,t));stage.dataset.phase=cardScene(modeName,t).phase;}};
}
window.cardFallback = () => {
  'use strict';
  const canvas=document.querySelector('[data-carbon]'), replay=document.querySelector('[data-replay]');
  if(!canvas || !replay || !window.Path2D)return;
  const stage=canvas.parentElement;
  const fresh=canvas.cloneNode();const ctx=fresh.getContext('2d',{alpha:false}); if(!ctx)return;
  canvas.replaceWith(fresh);
  const W=960,H=680, Tau=2*Math.PI;
  const tree=new Path2D('M287 217 480 107 673 217 673 329 480 218 287 329Z M480 257 586 314 330 463 287 438 287 370Z M361 482 618 333 673 363 673 438 480 549Z');
  const rng=(()=>{let n=0xB651226;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};})();
  const smooth=(a,b,x)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const shades=Array.from({length:256},(_,n)=>'rgb('+n+','+n+','+n+')');
  const count=innerWidth<600?1180:1790;
  const dust=[];
  for(let i=0;i<count;i++){
    let x,y;const fixed=i<count*.85;
    if(fixed){do{x=286+rng()*389;y=107+rng()*443;}while(!ctx.isPointInPath(tree,x,y));}
    dust.push({x,y,fixed,inTree:true,th:rng()*Tau,rx:145+Math.pow(rng(),.58)*420,ry:65+rng()*230,lag:rng(),z:rng(),a:rng()*Tau,l:5+Math.pow(rng(),1.3)*32,b:.65+Math.pow(rng(),2)*6.5,seed:rng()});
  }
  let mx=0,my=0,px=0,py=0;
  window.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;},{passive:true});
  let scale=1,ox=0,oy=0,dpr=1,controller;
  function size(){
    const dim=stage.getBoundingClientRect();if(dim.width<10||dim.height<10)return;
    dpr=Math.min(devicePixelRatio||1,2);fresh.width=Math.round(dim.width*dpr);fresh.height=Math.round(dim.height*dpr);
    scale=Math.min(dim.width/W,dim.height/H)*dpr;ox=(fresh.width-W*scale)/2;oy=(fresh.height-H*scale)/2;
    controller?.draw();
  }
  function flame(x,y,e){
    const g=ctx.createRadialGradient(x,y-36,1,x,y-36,26);
    g.addColorStop(0,'rgba(255,247,231,.22)');g.addColorStop(1,'rgba(255,247,231,0)');
    ctx.fillStyle=g;ctx.globalAlpha=e;ctx.beginPath();ctx.arc(x,y-36,26,0,Tau);ctx.fill();
    ctx.fillStyle='#f6f1e8';ctx.beginPath();ctx.moveTo(x,y-50);ctx.bezierCurveTo(x+3,y-41,x+8,y-38,x+5,y-32);ctx.quadraticCurveTo(x,y-26,x-5,y-32);ctx.bezierCurveTo(x-8,y-38,x-2,y-42,x,y-50);ctx.fill();
  }
  function chip(x,y,a,l,b,c,alpha,striped,seed,red=0){
    const ux=Math.cos(a),uy=Math.sin(a),vx=-uy,vy=ux;
    const ax=x-ux*l/2,ay=y-uy*l/2,bx=x+ux*l/2,by=y+uy*l/2;
    ctx.globalAlpha=alpha;ctx.fillStyle=red?"rgb("+Math.min(255,c+35)+","+Math.round(c*.38)+","+Math.round(c*.46)+")":shades[c];ctx.beginPath();
    ctx.moveTo(ax+vx*b/2,ay+vy*b/2);ctx.lineTo(bx+vx*b*.4,by+vy*b*.4);ctx.lineTo(bx+ux*b*.32-vx*b/2,by+uy*b*.32-vy*b/2);ctx.lineTo(ax+ux*b*.31-vx*b*.43,ay+uy*b*.31-vy*b*.43);ctx.fill();
    if(striped&&b>2){
      ctx.strokeStyle=shades[Math.min(250,c+29)];ctx.lineWidth=.43;ctx.beginPath();ctx.moveTo(ax+vx*b*.17,ay+vy*b*.17);ctx.lineTo(bx+vx*b*.16,by+vy*b*.16);
      if(b>4&&seed>.15){ctx.moveTo(ax-vx*b*.21,ay-vy*b*.21);ctx.lineTo(bx-vx*b*.23,by-vy*b*.23);}
      ctx.stroke();
    }
  }
  function render(scene){
    const {time:sec,p:assembled,holiday,lift,white,burst,fade}=scene;
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle='#050505';ctx.fillRect(0,0,fresh.width,fresh.height);ctx.setTransform(scale,0,0,scale,ox,oy);
    const fixed=sec;
    ctx.translate(W/2,H/2-58*lift);ctx.scale(1-.15*lift,1-.15*lift);ctx.translate(-W/2,-H/2);
    const stable=scene.phase==='ready';
    const sweep=stable?-1000:((sec*.31)%1)*1400-190;
    px+=(mx-px)*.08;py+=(my-py)*.08;
    if(assembled>.70){ctx.globalAlpha=assembled*.63;ctx.fillStyle='#171717';ctx.fill(tree);}
    const variant=window.BGSHoliday.index(), beat=Math.max(0,fixed-1.35), travel=smooth(1.1,3.85,fixed);
    for(const [idx,d] of dust.entries()){
      const angle=d.th+(stable?1.65:sec)*(.59+d.z*.39);
      const orbitX=501+Math.cos(angle)*d.rx,orbitY=329+Math.sin(angle)*d.ry-(orbitX-501)*.25;
      let f=d.fixed?smooth(d.lag*.32,.68+d.lag*.32,assembled):0;
      const curl=Math.sin(f*Math.PI)*(25+d.z*86),near=.64+.55*(Math.sin(angle)+1)*.55;
      let x=mix(orbitX,d.x||0,f)-Math.sin(angle)*curl+(stable?0:px*24*d.z), y=mix(orbitY,d.y||0,f)+Math.cos(angle)*curl*.69+(stable?0:py*20*d.z);
      if(burst>0&&d.fixed){
        const dx=d.x-W/2,dy=d.y-H/2,len=Math.hypot(dx,dy)||1;
        x+=(dx/len*(48+185*d.z)-dy*.28)*burst;
        y+=(dy/len*(45+145*d.z)+dx*.20)*burst;
      }
      const [hx,hy,hz]=window.BGSHoliday.point(idx);
      let tx=(hx-240)*1.13+hz*.48,ty=(hy-200)*1.18-hz*.24;
      if(variant===0){
        const gait=Math.sin(beat*15);tx+=mix(-98,98,travel);ty-=Math.abs(gait)*13;
        if(hy>243){const leg=hx<253?gait:-gait;tx+=leg*34;ty-=Math.max(0,leg)*26;}
      }else if(variant===1&&hy<64){tx*=1+.14*Math.sin(beat*3);}
      else if(variant===2){const a=beat*4.1;tx=(hx-240)*1.15*Math.cos(a)+hz*Math.sin(a);ty+=Math.sin(beat*5.2)*8;}
      else if(variant===3&&hx>310&&hy>169&&hy<237){ty-=smooth(1.6,2.25,fixed)*(16+12*Math.sin(beat*9.));}
      else if(variant===4){tx+=mix(-89,98,travel);}
      else if(variant===5){const lean=.11+.18*Math.sin(beat*2.9),x0=tx;tx=tx*Math.cos(lean)-ty*Math.sin(lean);ty=x0*Math.sin(lean)+ty*Math.cos(lean);}
      x=mix(x,W*.5+tx,holiday);y=mix(y,H*.46+ty,holiday);
      const tilt=angle+Math.PI/2+Math.sin(sec*1.1+d.a)*1.02;
      const a=mix(tilt,d.a,f)+burst*(d.seed-.5)*4.4;
      const spec=(.5+.5*Math.sin(angle*2+d.seed*8+sec*.22));
      const glint=stable?0:Math.max(0,1-Math.abs(x-sweep)/76)*62*(.31+spec);
      let c=Math.min(250,Math.round(mix(33+spec*134,(d.inTree?41:104)+d.seed*(d.inTree?137:111),Math.max(f,holiday))+glint));
      const len=mix(d.l*near,Math.min(d.l*.60,d.inTree?16:9),f);
      const width=mix(d.b*(.22+.72*Math.abs(Math.cos(angle+d.a))),d.b*.64,f);
      if(holiday>.1)c=Math.max(0,Math.round(c-48*holiday*(hz<0?1:0)));
      if(variant===1&&hy<64)c=Math.min(255,c+Math.round((.5+.5*Math.sin(7.3*fixed-1.4))*112*holiday));
      const strength=d.fixed?mix(.37+d.z*.48,.70+d.z*.29,f):(.22+d.z*.59)*(1-assembled*.34);
      chip(x,y,a,len,width,c,strength*fade,true,d.seed,variant===5&&holiday>.7&&((Math.floor((hy+hx*.50)/22)%3)===0));
    }
    ctx.globalAlpha=white;ctx.fillStyle='#fff';ctx.fill(tree);
    ctx.globalAlpha=1;stage.dataset.ready='true';stage.dataset.engine='canvas';stage.dataset.finish=white>=1?'white':lift>0?'lifting':holiday>.9?'surprise':'fiber';stage.dataset.holiday=String(window.BGSHoliday.index());
  }
  size();controller=cardController(stage,render);
  new ResizeObserver(size).observe(stage);
};

  (function initFibers() {
    const canvas = document.querySelector("[data-carbon]");
    if(!canvas)return;
    const stage=canvas.parentElement;
    if (typeof window.THREE === "undefined") { window.cardFallback(); return; }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "default", preserveDrawingBuffer: location.hostname==="127.0.0.1" }); }
    catch (e) { window.cardFallback(); return; }
    const hero={prog:0,white:0}; const MOBILE=()=>innerWidth<710;
    renderer.setClearColor(0x050505, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 9.5);

  // BGS mark, native coordinates (viewBox 0 0 1250 1442)
  const POLYS = [
    [[0,360],[625,2],[1250,360],[1250,722],[625,362],[0,722]],
    [[625,489],[968,675],[140,1160],[0,1080],[0,857]],
    [[241,1220],[1071,735],[1250,831],[1250,1080],[625,1440]]
  ];
  const inPoly = (x, y, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  };
  const corners = (cx, cy, a, L, W) => {
    const ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux, l = L / 2, w = W / 2;
    return [[cx+ux*l+vx*w, cy+uy*l+vy*w],[cx+ux*l-vx*w, cy+uy*l-vy*w],[cx-ux*l+vx*w, cy-uy*l+vy*w],[cx-ux*l-vx*w, cy-uy*l-vy*w],[cx+ux*l, cy+uy*l],[cx-ux*l, cy-uy*l]];
  };
  const fits = (poly, cs) => cs.every(([x, y]) => inPoly(x, y, poly));
  const nearestEdge = (poly, x, y) => {
    let best = null;
    for (let i = 0; i < poly.length; i++) {
      const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length];
      const dx = bx - ax, dy = by - ay, len2 = dx*dx + dy*dy;
      const t = Math.max(0, Math.min(1, ((x-ax)*dx + (y-ay)*dy) / len2));
      const px = ax + dx*t, py = ay + dy*t, d = Math.hypot(x-px, y-py);
      if (!best || d < best.d) best = { d, ang: Math.atan2(dy, dx), nx: (x-px)/(d||1), ny: (y-py)/(d||1) };
    }
    return best;
  };

  // Chip recipe (mark px units; the mark is 1250 px wide). 3/8 in tow reads as ~60 px chips here.
  const BASE_L = 62;
  const makeChip = () => {
    const r = Math.random();
    if (r < 0.55) return { L: BASE_L * (0.85 + Math.random()*0.35), W: 14 + Math.random()*22, kind: 0 };   // bundle
    if (r < 0.86) return { L: BASE_L * (0.8 + Math.random()*0.4),  W: 4 + Math.random()*7,  kind: 1 };    // split strip
    return { L: BASE_L * (0.9 + Math.random()*0.8), W: 1.2 + Math.random()*1.3, kind: 2 };                // single filament
  };

  const chips = [];
  const N_FILL = MOBILE() ? 2300 : 4400;
  // 2) random fill, quasi-isotropic; chips that would cross an edge align to it instead
  let guard = 0;
  while (chips.length < N_FILL && guard++ < N_FILL * 20) {
    const x = Math.random()*1250, y = Math.random()*1442;
    const poly = POLYS.find(p => inPoly(x, y, p));
    if (!poly) continue;
    const c = makeChip();
    let a = Math.random() * Math.PI, cx = x, cy = y;
    if (!fits(poly, corners(cx, cy, a, c.L, c.W))) {
      const e = nearestEdge(poly, cx, cy);
      const need = c.W/2 + 1;
      if (e.d < need) { cx += e.nx*(need - e.d); cy += e.ny*(need - e.d); }
      let ok = false;
      for (let s = 0; s < 6 && !ok; s++) {
        a = e.ang + (Math.random()-0.5) * 0.9;
        ok = fits(poly, corners(cx, cy, a, c.L, c.W));
        if (!ok) c.L *= 0.8;
      }
      if (!ok) continue;
    }
    chips.push({ ...c, x: cx, y: cy, a, z: Math.random() });
  }

  // ---------- GPU buffers ----------
  const S = 3.1 / 1442;
  const n = chips.length;
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.setAttribute("position", base.getAttribute("position"));
  geo.setAttribute("uv", base.getAttribute("uv"));
  geo.instanceCount = n;
  const A = (k) => new Float32Array(n * k);
  const aHoliday=A(3),aPart=A(1),aAccent=A(1),aHolidayNormal=A(3);
  const aStart = A(3), aTarget = A(3), aUs = A(3), aNs = A(3), aUt = A(3), aSize = A(2), aRnd = A(4);
  const randUnit = () => { const u = Math.random()*2-1, p = Math.random()*Math.PI*2, q = Math.sqrt(1-u*u); return [q*Math.cos(p), q*Math.sin(p), u]; };
  chips.forEach((c, i) => {
    const r = 1.6 + Math.pow(Math.random(), 0.7) * 5.2, th = Math.random()*Math.PI*2;
    aStart.set([Math.cos(th)*r, (Math.random()-0.5)*3.6*(0.5 + r/7), Math.sin(th)*r*0.7 - 1.0], i*3);
    const layer = c.kind === 2 ? 0.012 : c.z * 0.008;
    aTarget.set([(c.x - 625)*S, -(c.y - 721)*S, layer], i*3);
    const u = randUnit(); let nn = randUnit();
    const d = u[0]*nn[0] + u[1]*nn[1] + u[2]*nn[2];
    nn = [nn[0]-d*u[0], nn[1]-d*u[1], nn[2]-d*u[2]];
    aUs.set(u, i*3); aNs.set(nn, i*3);
    aUt.set([Math.cos(c.a), -Math.sin(c.a), (Math.random()-0.5)*0.05], i*3);
    aSize.set([c.L*S, c.W*S], i*2);
    const strands = c.kind === 2 ? 1 : Math.max(3, Math.round(c.W * 1.6));
    aRnd.set([Math.random(), Math.random(), strands, Math.random()], i*4);
  });
  const IA = (arr, k) => new THREE.InstancedBufferAttribute(arr, k);
  geo.setAttribute("aStart", IA(aStart, 3)); geo.setAttribute("aTarget", IA(aTarget, 3));
  geo.setAttribute("aUs", IA(aUs, 3)); geo.setAttribute("aNs", IA(aNs, 3)); geo.setAttribute("aUt", IA(aUt, 3));
  geo.setAttribute("aSize", IA(aSize, 2)); geo.setAttribute("aRnd", IA(aRnd, 4));

  const holidayAttribute=IA(aHoliday,3),partAttribute=IA(aPart,1),accentAttribute=IA(aAccent,1),normalAttribute=IA(aHolidayNormal,3);
  geo.setAttribute("aHoliday",holidayAttribute);geo.setAttribute("aPart",partAttribute);
  geo.setAttribute("aAccent",accentAttribute);geo.setAttribute("aHolidayNormal",normalAttribute);
  function setHoliday(){
    for(let i=0;i<n;i++){
      const g=window.BGSVolume.point(window.BGSHoliday.index(),i);
      aHoliday.set(g.p,i*3); aHolidayNormal.set(g.n,i*3);aPart[i]=g.tag;aAccent[i]=g.accent;
    }
    holidayAttribute.needsUpdate=true;partAttribute.needsUpdate=true;accentAttribute.needsUpdate=true;normalAttribute.needsUpdate=true;
    stage.dataset.holiday=String(window.BGSHoliday.index());
  }
  setHoliday();
  const uniforms = {
    uHoliday:{value:0},uVariant:{value:0},uBurst:{value:0},
    uTime: { value: 0 }, uProg: { value: 0 }, uFade: { value: 0 }, uWhite: { value: 0 }, uTurns: { value: 2 },
    uL1: { value: new THREE.Vector3(0.6, 0.5, 0.8) }, uL2: { value: new THREE.Vector3(-0.7, -0.3, 0.6) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide,
    vertexShader: `
      attribute vec3 aStart; attribute vec3 aTarget; attribute vec3 aUs; attribute vec3 aHoliday; attribute vec3 aHolidayNormal; attribute float aPart; attribute float aAccent; attribute vec3 aNs; attribute vec3 aUt;
      attribute vec2 aSize; attribute vec4 aRnd;
      uniform float uTime; uniform float uProg; uniform float uTurns; uniform float uHoliday; uniform float uVariant; uniform float uBurst;
      varying vec2 vUv; varying vec3 vT; varying vec3 vW; varying vec4 vRnd; varying float vK; varying float vP; varying vec3 vFigureNormal; varying float vPart; varying float vAccent;
      vec3 rot(vec3 v, vec3 k, float a){ return v*cos(a) + cross(k,v)*sin(a) + k*dot(k,v)*(1.0-cos(a)); }
      float ease(float t){ return t < .5 ? 4.*t*t*t : 1. - pow(-2.*t + 2., 3.) / 2.; }
      mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      float signedAngle(vec2 u,vec2 v){return atan(u.x*v.y-u.y*v.x,dot(u,v));}
      void main(){
        float ang = uTime * (0.04 + 0.10*aRnd.w);
        float c = cos(ang), s = sin(ang);
        vec3 st = vec3(c*aStart.x - s*aStart.z, aStart.y + sin(uTime*.5 + aRnd.w*6.2831)*.12, s*aStart.x + c*aStart.z);
        float t = ease(clamp((uProg - aRnd.x*0.38) / 0.62, 0., 1.));
        float W = pow(1.0 - smoothstep(0.2, 0.95, uProg), 1.6) * (1.5708 + 6.2832 * uTurns);
        float cw = cos(W), sw = sin(W);
        vec3 tgt = vec3(cw*aTarget.x + sw*aTarget.z, aTarget.y, -sw*aTarget.x + cw*aTarget.z);
        vec3 ut = vec3(cw*aUt.x + sw*aUt.z, aUt.y, -sw*aUt.x + cw*aUt.z);
        vec3 nt = vec3(sw, 0.0, cw);
        vec3 ctr = mix(st, tgt, t);
        ctr += normalize(vec3(-st.z, 0.2, st.x) + 1e-4) * sin(t*3.14159) * (0.4 + 0.9*aRnd.w);
        vec3 holiday=aHoliday, shapeN=aHolidayNormal;
        float beat=max(0.,uTime-1.30);
        float travel=smoothstep(1.05,3.95,uTime);
        float yaw=.37 + .16*sin(uTime*2.12-.75);
        float pitch=.13;
        if(uVariant<.5){
          yaw=.21+.16*sin(beat*1.9);pitch=.095;
          float cycle=fract(beat*1.90);
          holiday.y+=.07*sin(cycle*12.566);
          if(aPart>10.5){
            float tag=aPart-11.;
            float leg=step(2.5,tag);
            float which=tag-leg*3.;
            float s=fract(cycle+leg*.5);
            float x=s<.57?mix(.27,-.27,s/.57):mix(-.27,.27,(s-.57)/.43);
            float y=s<.57?0.:sin((s-.57)/.43*3.141593)*.19;
            vec2 hip=vec2(.23,-.14),k0=vec2(.25,-.54),f0=vec2(.31,-.98);
            vec2 foot=vec2(.22+x,-.90+y),delta=foot-hip;
            float d=min(length(delta),.822),lu=.4005,ll=.444;
            vec2 u=normalize(delta);
            float mid=(lu*lu-ll*ll+d*d)/(2.*d);
            vec2 knee=hip+u*mid+vec2(u.y,-u.x)*sqrt(max(0.,lu*lu-mid*mid));
            if(which<.5){
              mat2 rr=rotate2(signedAngle(k0-hip,knee-hip));
              holiday.xy=hip+rr*(holiday.xy-hip);shapeN.xy=rr*shapeN.xy;
            }else if(which<1.5){
              mat2 rr=rotate2(signedAngle(f0-k0,foot-knee));
              holiday.xy=knee+rr*(holiday.xy-k0);shapeN.xy=rr*shapeN.xy;
            }else{holiday.xy+=foot-f0;}
          }
          holiday.x+=mix(-.72,.76,travel);
        }else if(uVariant<1.5){
          yaw=beat*.70;
        }else if(uVariant<2.5){
          yaw=beat*4.38+.34;
          pitch=.14 + .12*sin(beat*4.);
          mat2 wob=rotate2(sin(beat*4.38)*.13);
          vec2 pivot=vec2(0.,-1.25);holiday.xy=pivot+wob*(holiday.xy-pivot);shapeN.xy=wob*shapeN.xy;
        }else if(uVariant<3.5){
          yaw=.27;
          if(aPart>7.5&&aPart<8.5){
            float lift=smoothstep(1.6,2.25,uTime);
            float wave=lift*(.28+.23*sin(beat*9.0));
            vec2 pivot=vec2(.43,.16);
            mat2 rr=rotate2(wave);
            holiday.xy=pivot+rr*(holiday.xy-pivot);shapeN.xy=rr*shapeN.xy;
          }
        }else if(uVariant<4.5){
          yaw=-.08+.045*travel;pitch=.105;
          if(aPart>20.5){
            float rear=1.-step(21.5,aPart);
            vec2 pivot=mix(vec2(.10,-.62),vec2(-1.08,-.65),rear);
            mat2 rr=rotate2(-travel*1.65/mix(.35,.31,rear));
            holiday.xy=pivot+rr*(holiday.xy-pivot);shapeN.xy=rr*shapeN.xy;
          }
          holiday.x+=mix(-.77,.80,travel);
        }else{
          yaw=.27*sin(beat*2.4);
          pitch=.10;
          mat2 rr=rotate2(-.14+.18*sin(beat*2.9));
          holiday.xy=rr*holiday.xy;shapeN.xy=rr*shapeN.xy;
        }
        holiday.xz=rotate2(yaw)*holiday.xz;shapeN.xz=rotate2(yaw)*shapeN.xz;
        holiday.yz=rotate2(pitch)*holiday.yz;shapeN.yz=rotate2(pitch)*shapeN.yz;
        vec3 radial=normalize(vec3(aTarget.xy,.13)+vec3(aRnd.y-.5,aRnd.w-.5,aRnd.x-.5)*.26);
        vec3 arc=vec3(-radial.y,radial.x,0.);
        ctr+=uBurst*(radial*(.5+2.35*aRnd.w)+arc*.84*(.25+aRnd.y)+vec3(0.,0.,(aRnd.y-.35)*1.35));
        float hs=smoothstep(aRnd.x*.15,.82+aRnd.x*.18,uHoliday);
        ctr=mix(ctr,holiday,hs);
        vec3 u = normalize(mix(aUs, ut, max(t,hs)) + 1e-4);
        vec3 n = normalize(mix(mix(aNs,nt,t),shapeN,hs)+1e-4);
        float spin = uTime * (1.0 - max(t,hs)) * (0.6 + aRnd.w) + uBurst*(aRnd.y-.5)*5.2;
        vec3 ax = normalize(vec3(aRnd.w-.5, aRnd.y-.5, 1.2));
        u = rot(u, ax, spin); n = rot(n, ax, spin);
        u = normalize(u - dot(n,u)*n+vec3(.00001,.00004,.00006));
        n = normalize(n - dot(n,u)*u+vec3(.00002,.00005,.00004));
        vec3 v = cross(n, u);
        vec3 p = ctr + (u*position.x*aSize.x + v*position.y*aSize.y)*mix(1.,.73,hs);
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vW = wp.xyz; vT = normalize(mat3(modelMatrix) * u);
        vUv = uv; vRnd = aRnd; vK = aSize.y; vP = max(t,hs); vFigureNormal=shapeN; vPart=aPart; vAccent=aAccent;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      uniform vec3 uL1; uniform float uFade; uniform float uWhite; uniform float uHoliday; uniform float uTime;
      varying vec2 vUv; varying vec3 vT; varying vec3 vW; varying vec4 vRnd; varying float vK; varying float vP; varying vec3 vFigureNormal; varying float vPart; varying float vAccent;
      float h(float x){ return fract(sin(x*127.1 + 311.7) * 43758.5453); }
      void main(){
        float strands = vRnd.z;
        float id = floor(vUv.y * strands);
        float sid = id + vRnd.w * 1000.0;
        float e0 = h(sid) * 0.07, e1 = h(sid + 7.0) * 0.07;
        if (strands > 2. && (vUv.x < e0 || vUv.x > 1.0 - e1)) discard;
        if (strands > 4. && h(sid + 3.0) < 0.05) discard;
        float streak = 0.72 + 0.28 * h(sid + 11.0);
        float g = pow(abs(dot(normalize(vT), normalize(uL1))), 5.0);
        float lum = (0.2 + 0.8 * g) * mix(0.45, 1.0, vP) * mix(0.6, 1.0, vRnd.y) * streak;
        float face = .18 + .43*max(0.,dot(normalize(vFigureNormal),normalize(vec3(.4,.74,.73))));
        float tint = face*(.62+.69*vAccent)+lum*.33+.32*vAccent;
        lum = mix(lum, tint, smoothstep(.30,.95,uHoliday));
        if(vPart>2.5&&vPart<3.5){
          float glint=pow(.5+.5*sin(uTime*7.3-1.4),2.5);
          lum=mix(lum,1.2,smoothstep(.35,.95,uHoliday)*(.33+.67*glint));
        }
        lum = mix(lum, 0.95, smoothstep(0.0, 0.8, uWhite));
        vec3 ink=vec3(lum);
        if(vPart>30.5&&vPart<31.5)ink=mix(ink,vec3(min(1.,lum*1.40),lum*.24,lum*.33),smoothstep(.55,.95,uHoliday));
        gl_FragColor = vec4(ink * uFade, 1.0);
      }`
  });
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geo, mat));
  group.children[0].frustumCulled = false;
  scene.add(group);
  const logoMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
  POLYS.forEach((poly) => {
    const shape = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2((x - 625) * S, -(y - 721) * S)));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), logoMat);
    m.position.z = 0.03; m.renderOrder = 10;
    group.add(m);
  });

  const mouse={x:0,y:0,sx:0,sy:0};
  let controller;
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
    controller?.draw();
  }
  window.addEventListener('pointermove',e=>{
    mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1;
  },{passive:true});
  window.addEventListener('pointerout',e=>{if(!e.relatedTarget){mouse.x=mouse.y=0;}});
  function draw(sceneState){
    const {phase,time,p,holiday,lift,white,burst,fade}=sceneState;
    const moving=phase!=='ready'&&phase!=='surprise';
    uniforms.uHoliday.value=holiday;uniforms.uVariant.value=window.BGSHoliday.index();
    uniforms.uTime.value=time;uniforms.uProg.value=p;
    uniforms.uBurst.value=burst;uniforms.uWhite.value=white;logoMat.opacity=white;
    uniforms.uFade.value=fade*(.68+.32*Math.max(p,holiday));
    const asp=camera.aspect;
    if(moving){mouse.sx+=(mouse.x-mouse.sx)*.081;mouse.sy+=(mouse.y-mouse.sy)*.081;}else {mouse.sx=mouse.sy=0;}
    uniforms.uL1.value.set(Math.cos(time*.44)+mouse.sx*1.85,Math.sin(time*.30)-mouse.sy*1.65,.38);
    group.rotation.y=moving?.15*Math.sin(time*.8)*(1-p)+mouse.sx*.31*(1-white):0;
    group.rotation.x=moving?mouse.sy*.18*(1-white):0;
    camera.position.z=9.5-p*1.1;
    group.scale.setScalar(Math.min(1.06,Math.max(.53,asp*1.06))*(1-.15*lift+.20*holiday));
    group.position.set(0,.22+.45*lift+.21*holiday,0);
    renderer.render(scene,camera);
    stage.dataset.ready='true';stage.dataset.engine='webgl';stage.dataset.finish=white>=1?'white':lift>0?'lifting':holiday>.9?'surprise':'fiber';
  }
  resize();controller=cardController(stage,draw,setHoliday);
  const observer=new ResizeObserver(resize);observer.observe(stage);
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();controller.dispose();observer.disconnect();window.cardFallback();
  },{once:true});
  if(location.hostname==='127.0.0.1' && new URLSearchParams(location.search).has('render')) {
    window.renderCardFrame=(at,mode='reveal')=>controller.seek(mode,at);
  }
})();
