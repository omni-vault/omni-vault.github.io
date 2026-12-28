// Search and the page list on small screens. No dependencies; the only request is search.json from this site.
(() => {
  // the page list is open in the HTML so that it works without JavaScript; on small screens it starts closed
  const small = matchMedia('(max-width: 800px)');
  const menu = document.querySelector('.menu');
  const fit = () => { menu.open = !small.matches; };
  small.addEventListener('change', fit);
  fit();
  // on long lists, scroll the list (not the page) to the current entry
  const side = document.querySelector('.side');
  const current = menu.querySelector('[aria-current]');
  if (current && !small.matches) side.scrollTop = current.offsetTop - side.clientHeight / 2;

  const input = document.getElementById('q');
  const list = document.getElementById('results');
  const status = document.getElementById('search-status');
  document.getElementById('search').hidden = false;

  let index;
  const load = () => (index ??= fetch('search.json').then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).then((all) => all.map((s) => ({ ...s, lowTitle: `${s.page} ${s.title}`.toLowerCase(), low: s.text.toLowerCase() })))
    .catch((e) => { index = undefined; throw e; }));

  function find(all, query) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return all.map((s) => {
      let score = 0;
      for (const w of words) {
        const inTitle = s.lowTitle.includes(w);
        const inText = s.low.includes(w);
        if (!inTitle && !inText) return null;
        score += (inTitle ? 5 : 0) + (inText ? 1 : 0);
      }
      return { s, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12).map((x) => x.s);
  }

  function show(hits) {
    list.replaceChildren(...hits.map((s) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = s.url;
      a.textContent = s.title;
      if (s.title !== s.page) {
        const where = document.createElement('span');
        where.textContent = s.page;
        a.append(where);
      }
      li.append(a);
      return li;
    }));
    list.hidden = !hits.length;
  }

  input.addEventListener('focus', () => { load().catch(() => {}); });
  input.addEventListener('input', async () => {
    const query = input.value.trim();
    if (query.length < 2) { show([]); status.textContent = ''; return; }
    try {
      const all = await load();
      if (input.value.trim() !== query) return; // typed on in the meantime
      const hits = find(all, query);
      show(hits);
      status.textContent = hits.length ? '' : `Nothing found for “${query}”.`;
    } catch {
      show([]);
      status.textContent = 'The search could not be loaded. Reload the page to try again.';
    }
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') list.querySelector('a')?.click();
    if (e.key === 'Escape') { input.value = ''; show([]); status.textContent = ''; }
  });
})();
