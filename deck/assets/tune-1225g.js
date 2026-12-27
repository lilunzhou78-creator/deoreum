(() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const phone = matchMedia('(max-width:620px)').matches;
  const HOLD = calm ? 0 : 3000; // logo 3s, then deep water 2s, then a 1s fade
  const nativeTimeout = window.setTimeout, nativeAnimate = Element.prototype.animate;
  let intro = null, folded = false;

  const speedUp = () => {
    const map = { 1500: calm ? 0 : 1900, 1850: calm ? 0 : 2000 };
    window.setTimeout = (fn, ms, ...a) => nativeTimeout.call(window, fn, map[ms] ?? ms, ...a);
    Element.prototype.animate = function (frames, opt) {
      if (opt && typeof opt === 'object' && this.closest('.in'))
        opt = calm ? { ...opt, duration: 0, delay: 0 } : this.matches('.in') ? { ...opt, duration: 1000, easing: 'cubic-bezier(.45,0,.55,1)' } : { ...opt, duration: opt.duration === 1250 ? 900 : opt.duration };
      return nativeAnimate.call(this, frames, opt);
    };
  };
  const restore = () => { window.setTimeout = nativeTimeout; Element.prototype.animate = nativeAnimate; };

  const check = () => {
    const el = document.querySelector('#root > .in');
    if (el && !intro) { intro = el; speedUp(); nativeTimeout.call(window, () => el.isConnected && el.click(), HOLD); }
    if (intro && !intro.isConnected) { intro = null; restore(); }

    const soc = document.querySelector('.stage .soc-l');
    if (soc && !soc.parentElement.querySelector('.offer')) {
      const a = document.createElement('a');
      a.className = 'offer'; a.href = '#partnership';
      a.innerHTML = '<b>Start with a small first order</b> <span>Sample offer</span>';
      soc.after(a);
    }
    const lead = document.querySelector('#contact .big-l');
    if (lead && lead.firstChild.data?.includes('xx'))
      lead.firstChild.data = 'Let’s plan your first order over ';
    if (!folded) {
      const b = document.querySelector('#appendix .ap-h button');
      if (b) { folded = true; if (phone && !location.hash.startsWith('#a-') && b.textContent.trim() === 'Close all') b.click(); }
    }
  };
  new MutationObserver(check).observe(document.documentElement, { childList: true, subtree: true });
})();
