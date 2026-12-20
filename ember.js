(() => {
  const toggle = document.querySelector('#fire');
  const host = document.querySelector('.gpu');
  const sparks = document.querySelector('#sparks');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let preference = null, shader, pending = false;
  try { preference = localStorage.getItem('dovis-ember') } catch {}
  const active = () => preference === 'on' || (preference !== 'off' && !motion.matches);
  // Draw each ember at the display's physical pixel density (up to UHD).
  const ctx = sparks.getContext('2d', {alpha:true});
  let frame = 0, particles = [], previous = 0, clock = 0, width = 0, height = 0;
  const maxUhd = 3840 * 2160;
  function ember(burst = false) {
    const depth = Math.random() ** 1.7;
    const origin = burst || Math.random() < .34;
    return {
      x:origin ? width*(.17 + Math.random() * .4) : width*Math.random(),
      y:origin ? height*(.28 + Math.random()*.32) : height*1.08,
      travel:height*(burst ? .28 : .8 + Math.random()*.43),
      age:burst ? 0 : Math.random(), life:burst ? .65+Math.random()*.45 : 5+Math.random()*9-depth*2,
      phase:Math.random()*Math.PI*2, drift:(Math.random()-.35)*(burst ? 260 : 120),
      depth, size:(.62+depth*1.48) * Math.max(1,Math.min(2.4,width/1600)),
      burst, tilt:Math.random()*1.6-.8
    };
  }
  function fit() {
    if(!ctx || !active()) return;
    width = sparks.clientWidth;
    height = sparks.clientHeight;
    if(!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, Math.sqrt(maxUhd/(width*height)), 3840/Math.max(width,height));
    sparks.width = Math.round(width*scale);
    sparks.height = Math.round(height*scale);
    ctx.setTransform(sparks.width/width,0,0,sparks.height/height,0,0);
    ctx.globalCompositeOperation = 'lighter';
    const count = Math.min(192,Math.round(38+width*height/20200));
    particles = Array.from({length:count},()=>ember());
    if(!sessionStorageUnavailable() && sessionStorage.getItem('emberArrival')){
      sessionStorage.removeItem('emberArrival');
      for(let i=0;i<25;i++) particles.push(ember(true));
    }
  }
  function sessionStorageUnavailable(){
    try { return !window.sessionStorage } catch { return true }
  }
  document.querySelectorAll('nav a:not([aria-current]),.brand').forEach(link=>{
    link.addEventListener('click',e=>{
      if(active() && !e.metaKey && !e.ctrlKey && !e.shiftKey && !sessionStorageUnavailable()){
        try { sessionStorage.setItem('emberArrival','1') } catch {}
      }
    });
  });
  function draw(now){
    frame = 0;
    if (!active() || document.hidden || !ctx) return;
    const dt = Math.min(.05,(now-previous)*.001);
    previous=now;
    clock+=dt;
    ctx.clearRect(0,0,width,height);
    for(let i=particles.length-1;i>=0;i--){
      const s=particles[i];
      s.age += dt/s.life;
      if(s.age>=1){
        if(s.burst) particles.splice(i,1);
        else { particles[i]=ember();particles[i].age=0 }
        continue;
      }
      const a=s.age;
      const wind=clock*.67 + s.phase;
      const x=s.x + s.drift*a + Math.sin(wind*1.8)*14 + Math.sin(wind*3.1)*5;
      const y=s.y - s.travel*a*(1.22-.22*a);
      if(y < -15 || x < -15 || x>width+15 || y>height+15) continue;
      const r=s.size;
      const t=Math.sin(a*Math.PI);
      const luminance=Math.sqrt(t)*(.56+.44*s.depth)*(.83+.17*Math.sin(clock*4+s.phase));
      ctx.globalAlpha=luminance*.07;
      ctx.fillStyle='#ff570f';
      ctx.beginPath();
      ctx.arc(x,y,r*4.1,0,Math.PI*2);
      ctx.fill();
      ctx.globalAlpha=luminance*.24;
      ctx.fillStyle='#ff5407';
      ctx.beginPath();
      ctx.arc(x,y,r*2.4,0,Math.PI*2);
      ctx.fill();
      ctx.globalAlpha=luminance;
      ctx.fillStyle=s.depth>.48?'#ffc06a':'#ff7a28';
      ctx.beginPath();
      ctx.ellipse(x,y,r*.74,r*(1.2+s.depth),s.tilt+.48*Math.sin(wind*4),0,Math.PI*2);
      ctx.fill();
    }
    frame=requestAnimationFrame(draw);
  }
  function syncSparks(){
    if(frame) cancelAnimationFrame(frame);
    frame=0;
    if(!ctx || !active() || document.hidden) return;
    if(width!==sparks.clientWidth || height!==sparks.clientHeight || !particles.length) fit();
    previous=performance.now();
    frame=requestAnimationFrame(draw);
  }
  let resizeFrame;
  window.addEventListener('resize',()=>{
    cancelAnimationFrame(resizeFrame);
    resizeFrame=requestAnimationFrame(fit);
  });
  async function startHeat() {
    if (!navigator.gpu || pending || shader || !active() || navigator.connection?.saveData) return;
    pending = true;
    try {
      if (!await navigator.gpu.requestAdapter()) return;
      const {createShader} = await import('./heat.js');
      if (!active()) return;
      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'width:100%;height:100%;display:block';
      host.append(canvas);
      const url = new URL('ember-4k.webp',document.baseURI).href;
      shader = await createShader(canvas,{components:[
        {type:'ImageTexture',id:'kitchen',props:{url,objectFit:'cover'}},
        {type:'FlowField',id:'heat',props:{strength:.012,detail:4.8,speed:1.4,evolutionSpeed:2.2,edges:'mirror'}}
      ]},{
        colorSpace:'srgb',disableTelemetry:true,
        onReady:()=>host.classList.add('ready'),
        onError:()=>host.classList.remove('ready')
      });
      syncPlayback();
    } catch {
      host.classList.remove('ready');
      host.replaceChildren();
    } finally { pending = false }
  }
  function syncPlayback() {
    syncSparks();
    if (document.hidden || !active()) shader?.pause();
    else shader?.resume();
  }
  function refresh() {
    const on = active();
    document.body.classList.toggle('calm',!on);
    toggle.setAttribute('aria-pressed',String(on));
    document.documentElement.classList.toggle('motion-on',on);
    
    if (on && !shader) startHeat();
    syncPlayback();
  }
  toggle.addEventListener('click',()=>{
    preference = active() ? 'off' : 'on';
    try { localStorage.setItem('dovis-ember',preference) } catch {}
    refresh();
  });
  document.addEventListener('visibilitychange',syncPlayback);
  motion.addEventListener('change',()=>{
    if(motion.matches && preference==='on'){
      preference=null;
      try{localStorage.removeItem('dovis-ember')}catch{}
    }
    refresh();
  });
  addEventListener('pageshow',event=>{if(event.persisted)refresh()});
  refresh();
})();
