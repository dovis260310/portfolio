const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lang = 'vi';
try {
  if (sessionStorage.dovisVisit) {
    $('.intro').remove();
    document.body.style.setProperty('--start','0s');
  }
  sessionStorage.dovisVisit = 'yes';
  if (localStorage.dovisLang === 'en') lang = 'en';
} catch {}

const t = (vi,en) => lang === 'vi' ? vi : en;
function updateView() {
  const viewing = document.body.classList.contains('scene');
  $('#view').setAttribute('aria-pressed',String(viewing));
  $('#view span').textContent = viewing ? t('Quay lại','Go back') : t('Ngắm cảnh','View scenery');
}
function translate() {
  document.documentElement.lang = lang;
  all('[data-en]').forEach(el => {
    el.dataset.vi ??= el.textContent;
    el.textContent = t(el.dataset.vi,el.dataset.en);
  });
  all('[data-label]').forEach(el => {
    el.dataset.original ??= el.getAttribute('aria-label');
    el.title = t(el.dataset.original,el.dataset.label);
    el.setAttribute('aria-label',el.title);
  });
  $('#lang').setAttribute('aria-label',t('Switch to English','Chuyển sang tiếng Việt'));
  document.title = 'Dovis · ' + $('nav [aria-current]').textContent;
  updateView();
  tick();
}
function tick() {
  $('time').textContent = new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
}
translate();
setInterval(tick,10000);
$('#lang').onclick = () => {
  lang = t('en','vi');
  try { localStorage.dovisLang = lang } catch {}
  translate();
};
$('#view').onclick = () => {
  document.body.classList.toggle('scene');
  updateView();
};
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && document.body.classList.contains('scene')) $('#view').click();
});
let timer;
function toast(message) {
  clearTimeout(timer);
  $('output').textContent = message;
  timer = setTimeout(() => $('output').textContent = '',3400);
}
async function copyText(value,message) {
  try {
    await navigator.clipboard.writeText(value);
    toast(message);
  } catch {
    window.prompt(t('Sao chép nội dung này','Copy this text'),value);
  }
}
$('#share').onclick = async () => {
  const url = new URL('./',location.href).href;
  if (navigator.share) {
    try { await navigator.share({title:'Dovis',url}); return }
    catch (error) { if(error.name === 'AbortError') return }
  }
  await copyText(url,t('Đã sao chép liên kết','Link copied'));
};
if ($('#copy')) $('#copy').onclick = () => copyText($('.email a').textContent,t('Đã sao chép email','Email copied'));
document.addEventListener('click',e => {
  if (!navigator.onLine && e.target.closest('a[href^="https:"]')) {
    e.preventDefault();
    toast(t('Bạn cần kết nối mạng để mở liên kết này.','Go online to open this link.'));
  }
});
if (!reduced.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('wait');
      observer.unobserve(target);
    }
  });
  all('.reveal').forEach((el,i) => {
    if (el.getBoundingClientRect().top >= innerHeight) {
      el.classList.add('wait');
      el.style.setProperty('--start','0s');
      observer.observe(el);
    } else el.style.setProperty('--order',i);
  });
}
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.addEventListener('pointermove',e => {
    if(reduced.matches || document.body.classList.contains('calm')) return;
    $('.glow').style.setProperty('--x',e.clientX+'px');
    $('.glow').style.setProperty('--y',e.clientY+'px');
  });
  all('.magnetic').forEach(el => {
    el.onpointermove = e => {
      if(reduced.matches || document.body.classList.contains('calm')) return;
      const box = el.getBoundingClientRect();
      const x = (e.clientX-box.left)/box.width-.5, y = (e.clientY-box.top)/box.height-.5;
      el.style.setProperty('--dx',x*10+'px');
      el.style.setProperty('--dy',y*10+'px');
      el.style.setProperty('--rx',-y*13+'deg');
      el.style.setProperty('--ry',x*13+'deg');
    };
    el.onpointerleave = () => ['--dx','--dy','--rx','--ry'].forEach(key=>el.style.removeProperty(key));
  });
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Offline cache unavailable',err));
}
