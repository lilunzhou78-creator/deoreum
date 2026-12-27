(() => {
  const tiers = [
    ['Package 1', '100+', '3 months', 'Tier 1', 'Support item one'],
    ['Package 2', '200+', '6 months', 'Tier 2', 'Support item two'],
    ['Package 3', '300+', '9 months', 'Tier 3', 'Support item three', 1],
    ['Package 4', '400+', '12 months', 'Tier 4', 'Support item four'],
  ];
  const line = [["tt","tt-BcqEvpjA.webp",192,734,0.92,"Product A"],["glow","glow-Ceno70ds.webp",230,801,0.88,"Product B"],["pc","pc-D9jTKYlG.webp",90,377,0.86,"Product C"],["cap","cap-DVrLW0kH.webp",151,375,0.74,"Product H"],["pdm","pdm-Ck9Zmmia.webp",550,620,0.66,"Product I"],["exo","exo-DCSTui6M.webp",163,382,0.74,"Product J"],["glm","glm-D9z9X-B2.webp",550,620,0.66,"Product K"],["zinc","zinc-CjdXBxEa.webp",220,548,0.74,"Product L"],["blue","blue-Cu-JqPJu.webp",140,800,0.86,"Product D"],["pe","pe-DI6ymm5s.webp",116,377,0.88,"Product E"],["ato","ato-BmShy8bS.webp",220,503,0.84,"Product F"],["mist","mist-6jTtHsP9.webp",150,595,1,"Product G"]];
  // each product opens the site's own product window, as in the appendix
  const shelf = line.map(([k, f, w, h, s, t], i) => `<li style="--i:${i};--s:${s}"><button type="button" data-k="${k}" aria-haspopup="dialog" aria-label="${t}" title="${t}"><img src="./assets/${f}" width="${w}" height="${h}" alt="" draggable="false"></button></li>`).join('');
  const words = t => t.split(' ').map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(' ');
  const html = `<div class="wrap pk-a"><div class="chap"><span class="rule" aria-hidden="true"></span><p>Partnership Packages</p></div>
<div><h2 class="h">${words('Start: Just')} <span class="mk nw"><span class="w" style="--i:2">00</span> <span class="w" style="--i:3">Units</span></span> <span class="nw"><span class="w" style="--i:4" aria-label="per">/</span> <span class="w" style="--i:5">Product</span></span></h2>
<p class="lead">One line about the offer, with a live countdown until <span class="nw"><u class="pk-u">the end date</u>.</span><span class="pk-c" role="timer" hidden><span><b data-c="d"></b> days</span><span><b data-c="h"></b> hours</span><span><b data-c="m"></b> min</span><span><b data-c="s"></b> sec left</span></span></p></div>
<a class="btn" href="#contact">Get a Quote<i class="x" aria-hidden="true"></i></a></div>
<div class="pk-s"><ul class="wrap">${shelf}</ul></div>
<div class="wrap pk-b"><div class="pk-t"><h3>Packages for Bigger Orders</h3>
<table><thead><tr><th scope="col">Package</th><th scope="col">Units</th><th scope="col">Over</th><th scope="col">Volume price</th><th scope="col">Support we add at each level</th></tr></thead>
<tbody>${tiers.map(([n, u, t, p, w, r]) => `<tr${r ? ' class="rec"' : ''}><th scope="row">${n}${r ? '<mark>Recommended</mark>' : ''}</th><td class="u">${u}</td><td class="t">${t}</td><td class="p">${p}</td><td class="w-s">${w}</td></tr>`).join('')}</tbody></table>
<p class="pk-n">Sample table. Package names, units and terms are placeholders.</p></div>
<p class="pk-z"><b>Short question?</b> One sentence about another way to order. For larger orders, <a href="#contact">contact us</a>.</p>
<div class="pk-p"><p class="pk-q">A closing proof line with <span class="mk">123+</span> as the highlighted figure.</p>
<p class="pk-n">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.</p></div></div>`;
  const put = () => {
    const c = document.getElementById('contact');
    if (!c || document.getElementById('partnership')) return;
    const s = document.createElement('section');
    s.id = 'partnership'; s.setAttribute('data-page', ''); s.setAttribute('aria-label', 'Partnership Packages');
    s.innerHTML = html; c.before(s); mo.disconnect();
    // MOQ deadline: end of the end date in US Pacific time. The timer hides itself afterwards.
    const end = Date.now() + 2592e6 + 36e5 * 7, box = s.querySelector('.pk-c');
    const calm = matchMedia('(prefers-reduced-motion:reduce)');
    const root = document.documentElement;
    // only the digits that change roll: old one up and out, new one in from below
    const roll = (el, t) => {
      if (el.children.length !== t.length) { el.innerHTML = [...t].map(n => '<i><span>' + n + '</span></i>').join(''); return; }
      [...t].forEach((n, i) => {
        const cell = el.children[i], old = cell.lastElementChild;
        if (old.textContent === n) return;
        const now = document.createElement('span'); now.textContent = n;
        if (calm.matches || document.hidden || root.dataset.motion === 'off' || root.classList.contains('still')) return cell.replaceChildren(now);
        cell.replaceChildren(old, now);
        const o = { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' };
        old.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], { ...o, fill: 'forwards' }).onfinish = () => old.remove();
        now.animate([{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], o);
      });
    };
    const tick = () => {
      const r = Math.floor((end - Date.now()) / 1000);
      box.hidden = r <= 0;
      if (r <= 0) return clearInterval(tm);
      const v = { d: Math.floor(r / 86400), h: Math.floor(r / 3600) % 24, m: Math.floor(r / 60) % 60, s: r % 60 };
      for (const k in v) roll(box.querySelector('[data-c=' + k + ']'), k === 'd' ? String(v[k]) : String(v[k]).padStart(2, '0'));
      if (box.dataset.d !== String(v.d)) { box.dataset.d = v.d; box.setAttribute('aria-label', v.d + ' days left'); }
    };
    const tm = setInterval(tick, 1000); tick();
    // same trigger as the other pages: play once when the block is 8% inside the screen
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '-40px 0px -8% 0px' });
    s.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) dispatchEvent(new CustomEvent('dd-product', { detail: { k: b.dataset.k, list: line.map(x => x[0]), el: b } })); });
    s.querySelectorAll('.h,.pk-s,.mk').forEach(e => io.observe(e));
  };
  const mo = new MutationObserver(put);
  mo.observe(document.documentElement, { childList: true, subtree: true });
})();
