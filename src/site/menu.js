// Phone menu: a "Menu" button in the top bar opens a full-screen list of large,
// bold links. Desktop keeps the inline navigation; this only shows at 900px and below.
// The header outlives page changes, so the menu is mounted once for the whole visit.

import { gsap, reduced } from '../shared/core.js';

const SHOP = 'https://www.wemakeshirts.net/page/team-stores/mike-astyn';
const ICO_NE = '<i class="ico ico--ne" aria-hidden="true"></i>';

const ITEMS = [
  { label: 'Music', href: '/music/' },
  { label: 'Album', href: '/#album' },
  { label: 'Shop', href: SHOP, external: true },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'About', href: '/#about' },
  { label: '01.01.27', href: '/#event', note: 'Release party' },
  { label: 'Booking', href: '/#booking' },
];

const pad = (n) => String(n).padStart(2, '0');
const FOCUSABLE = 'a[href], button:not([disabled])';

/** Adds the button and the panel to the page. Call before initMode() so its colour switch is wired. */
export function buildMenu() {
  const header = document.querySelector('.nav');
  if (!header) return { init() {} };

  header.insertAdjacentHTML(
    'beforeend',
    `<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" data-intro="nav">
      <span class="menu-btn__label">Menu</span><span class="menu-btn__lines" aria-hidden="true"><i></i><i></i></span>
    </button>`,
  );

  const links = ITEMS.map(
    (it, i) => `
      <li>
        <a class="menu__link" href="${it.href}"${it.external ? ' target="_blank" rel="noopener"' : ''}>
          <span class="menu__n">${pad(i + 1)}</span>
          <span class="menu__mask"><span class="menu__label">${it.label}${it.external ? ` ${ICO_NE}` : ''}</span></span>
          ${it.note ? `<span class="menu__note">${it.note}</span>` : ''}
        </a>
      </li>`,
  ).join('');

  document.body.insertAdjacentHTML(
    'beforeend',
    `<div class="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
      <div class="menu__glow" aria-hidden="true"></div>
      <div class="menu__top">
        <a class="menu__brand" href="/">Astyn</a>
        <button class="menu__close" type="button" data-menu-close>Close <span class="menu__x" aria-hidden="true"><i></i><i></i></span></button>
      </div>
      <nav aria-label="Site"><ol class="menu__list">${links}</ol></nav>
      <div class="menu__foot">
        <button class="mode" type="button" data-mode-toggle><span class="mode__dot"></span><span data-mode-label>Light</span></button>
        <a class="ulink" href="https://music.apple.com/us/artist/mike-astyn/1451420860" target="_blank" rel="noopener">Apple Music ${ICO_NE}</a>
        <a class="ulink" href="https://youtube.com/@mikeastynsings" target="_blank" rel="noopener">YouTube ${ICO_NE}</a>
        <a class="ulink" href="mailto:MikeAstynExp@gmail.com">Email</a>
      </div>
    </div>`,
  );

  return { init: (opts) => initMenu(opts) };
}

function initMenu({ lenis } = {}) {
  const root = document.documentElement;
  const btn = document.querySelector('.menu-btn');
  const panel = document.getElementById('site-menu');
  if (!btn || !panel) return;
  const labels = [...panel.querySelectorAll('.menu__label')];
  const extras = panel.querySelectorAll('.menu__n, .menu__note, .menu__foot');
  let open = false;
  let tl = null;

  // Mark the link for the page or section the visitor is on, as the desktop nav does.
  function markCurrent() {
    const here = location.pathname;
    const active = document.querySelector('.nav__links a[aria-current]');
    const activeHref = active ? new URL(active.href).pathname + new URL(active.href).hash : null;
    panel.querySelectorAll('.menu__link').forEach((a) => {
      const u = new URL(a.href, location.href);
      const key = u.pathname + u.hash;
      const on = u.origin === location.origin && (key === activeHref || (!u.hash && u.pathname === here && here !== '/'));
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  function show() {
    if (open) return;
    open = true;
    markCurrent();
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    root.classList.add('menu-open', 'overlay-open');
    lenis?.stop();
    tl?.kill();
    if (reduced) {
      gsap.set([panel, ...labels, ...extras], { clearProps: 'all' });
    } else {
      tl = gsap
        .timeline({ defaults: { ease: 'lux' } })
        .fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'cut' })
        .fromTo(labels, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.045 }, 0.28)
        .fromTo(extras, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.02 }, 0.4);
    }
    panel.querySelector('[data-menu-close]').focus({ preventScroll: true });
  }

  function hide({ restoreFocus = true } = {}) {
    if (!open) return;
    open = false;
    btn.setAttribute('aria-expanded', 'false');
    root.classList.remove('menu-open', 'overlay-open');
    lenis?.start();
    tl?.kill();
    const done = () => {
      panel.hidden = true;
      gsap.set(panel, { clearProps: 'clipPath' });
    };
    if (reduced) done();
    else {
      tl = gsap
        .timeline({ onComplete: done })
        .to(labels, { yPercent: -110, duration: 0.35, stagger: 0.02, ease: 'power2.in' })
        .to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'cut' }, 0.12);
    }
    if (restoreFocus) btn.focus({ preventScroll: true });
  }

  btn.addEventListener('click', () => (open ? hide() : show()));
  panel.querySelector('[data-menu-close]').addEventListener('click', () => hide());

  // Following a link closes the menu first, so the page scrolls or changes underneath it.
  panel.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) hide({ restoreFocus: false });
  });

  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') {
      hide();
      return;
    }
    if (e.key === 'Tab') {
      const f = [...panel.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null);
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Turning a phone sideways past the desktop width shouldn't leave the page locked.
  window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => m.matches && hide({ restoreFocus: false }));
  window.addEventListener('popstate', () => hide({ restoreFocus: false }));
}
