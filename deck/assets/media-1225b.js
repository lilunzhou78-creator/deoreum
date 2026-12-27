// 2026-12-25: phones get phone-size films; desktop films are unchanged. Loaded before the app bundle.
(() => {
  const phone = matchMedia('(max-width:620px) and (max-aspect-ratio:3/5)').matches;
  const small = matchMedia('(max-width:620px)').matches;
  const map = {
    ...(phone && { 'under-crOUNsbb.mp4': 'under-hq-m1225.mp4', 'yoonseul-D408O5fn.mp4': 'yoonseul-m1225.mp4' }),
    ...(small && { 'board-C9XJrAaq.mp4': 'board-m1225.mp4', 'hmw-DS8SYoas.mp4': 'hmw-m1225.mp4' }),
  };
  const swap = v => {
    const src = v.getAttribute('src') || '', name = src.split('/').pop();
    if (map[name]) v.setAttribute('src', src.replace(name, map[name]));
  };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'VIDEO') swap(n);
    n.querySelectorAll('video').forEach(swap);
  }))).observe(document.documentElement, { childList: true, subtree: true });
})();
