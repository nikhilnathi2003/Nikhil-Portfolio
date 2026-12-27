// Shared by every page: smooth scrolling and the scroll animations.
// Everything is readable with scripts off or with reduced motion; this only adds movement.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = !!(window.gsap && window.ScrollTrigger) && !calm;
if (!motion) root.classList.remove('js');

// Make a line of huge lettering exactly as wide as its container.
function fitText() {
  document.querySelectorAll('[data-fit]').forEach(el => {
    const inner = el.querySelector('.fit-in');
    if (!inner) return;
    el.style.fontSize = '100px';
    const w = inner.offsetWidth, box = el.clientWidth;
    if (w > 0) el.style.fontSize = (100 * box / w * 0.992).toFixed(2) + 'px';
  });
}

// Wrap each word so it can brighten as the paragraph scrolls past.
function splitWords(el) {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return el.querySelectorAll('.w');
}

function boot() {
  fitText();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitText(); if (motion) ScrollTrigger.refresh(); });
  addEventListener('resize', fitText);
  if (!motion) return;
  try {
    gsap.registerPlugin(ScrollTrigger);
    const ease = 'expo.out';

    if (window.Lenis) {
      const lenis = new Lenis({ anchors: { offset: -70 }, lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Lines of lettering rise out of a mask: straight away in the first screen, on arrival further down.
    document.querySelectorAll('[data-rise]').forEach(el => {
      const lines = el.querySelectorAll('.ln > span');
      const tween = () => gsap.fromTo(lines, { yPercent: 112, y: 0 }, { yPercent: 0, duration: 1.25, ease, stagger: 0.09, delay: el.dataset.rise === 'now' ? 0.15 : 0 });
      if (el.dataset.rise === 'now') tween();
      else { gsap.set(lines, { yPercent: 112, y: 0 }); ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: tween }); }
    });
    gsap.fromTo('[data-fade]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.75 });

    // Everything else fades up as it comes into view.
    gsap.set('[data-reveal]', { opacity: 0, y: 44 });
    ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true,
      onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.07, overwrite: true }) });

    // Paragraphs that brighten word by word with the scroll.
    document.querySelectorAll('[data-words]').forEach(el => {
      gsap.fromTo(splitWords(el), { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: true } });
    });

    // Numbers count up once.
    document.querySelectorAll('[data-count]').forEach(el => {
      const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
      const pre = el.dataset.pre || '', suf = el.dataset.suf || '', o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = pre + o.v.toFixed(dec) + suf; } }) });
    });

    // A picture of the project follows the pointer over the work list.
    const pv = document.querySelector('.preview');
    if (pv && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const img = pv.querySelector('img');
      const x = gsap.quickTo(pv, 'x', { duration: 0.55, ease: 'power3' }), y = gsap.quickTo(pv, 'y', { duration: 0.55, ease: 'power3' });
      addEventListener('mousemove', e => { x(e.clientX); y(e.clientY); });
      document.querySelectorAll('.item[data-img]').forEach(r => {
        r.addEventListener('mouseenter', () => { img.src = r.dataset.img; pv.classList.toggle('fit', r.dataset.fit === '1'); gsap.to(pv, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' }); });
        r.addEventListener('mouseleave', () => gsap.to(pv, { autoAlpha: 0, scale: 0.92, duration: 0.3 }));
      });
    }

    // On wide screens a pinned row of cards slides sideways as you scroll.
    gsap.matchMedia().add('(min-width: 901px)', () => {
      document.querySelectorAll('.hscroll').forEach(sec => {
        const track = sec.querySelector('.track');
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: sec, start: 'center center', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      });
    });

    // The header slips away while reading down and returns on the way up.
    const bar = document.querySelector('.nav');
    if (bar) ScrollTrigger.create({ start: 120, end: 'max', onUpdate: s => bar.classList.toggle('away', s.direction === 1), onLeaveBack: () => bar.classList.remove('away') });

    // The marquee leans with the scroll speed.
    const mq = document.querySelector('.marquee div');
    if (mq) ScrollTrigger.create({ onUpdate: s => gsap.to(mq, { skewX: gsap.utils.clamp(-8, 8, s.getVelocity() / -260), duration: 0.4, overwrite: true }) });

    addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    // If anything goes wrong, show the page plainly rather than leave it hidden.
    root.classList.remove('js');
    document.querySelectorAll('[data-reveal],[data-fade],.ln > span').forEach(e => e.removeAttribute('style'));
    console.error(err);
  }
}
