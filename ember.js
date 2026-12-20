(() => {
  const toggle = document.querySelector('#fire');
  const host = document.querySelector('.gpu');
  const sparks = document.querySelector('#sparks');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = true, shader, pending = false;
  try { enabled = localStorage.getItem('dovis-ember') !== 'off' } catch {}
  const active = () => enabled && !motion.matches;
  function seed() {
    const count = innerWidth < 760 ? 27 : 58;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('i');
      const size = 1 + Math.random() * 1.9;
      const life = 5 + Math.random() * 9;
      spark.style.cssText = 'left:'+ Math.random()*100 +'%;width:'+size+'px;height:'+
        size*(1+Math.random()*1.7)+'px;--life:'+life+'s;--drift:'+(Math.random()-.5)*160+
        'px;animation-delay:-'+Math.random()*life+'s';
      sparks.append(spark);
    }
  }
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
      const url = new URL('ember.jpg',document.baseURI).href;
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
    if (document.hidden || !active()) shader?.pause();
    else shader?.resume();
  }
  function refresh() {
    const on = active();
    document.body.classList.toggle('calm',!on);
    toggle.setAttribute('aria-pressed',String(on));
    toggle.hidden = motion.matches;
    toggle.style.display = motion.matches ? 'none' : '';
    if (on && !sparks.childElementCount) seed();
    if (on && !shader) startHeat();
    syncPlayback();
  }
  toggle.addEventListener('click',()=>{
    enabled = !enabled;
    try { localStorage.setItem('dovis-ember',enabled ? 'on':'off') } catch {}
    refresh();
  });
  document.addEventListener('visibilitychange',syncPlayback);
  motion.addEventListener('change',refresh);
  addEventListener('pageshow',event=>{if(event.persisted)refresh()});
  refresh();
})();
