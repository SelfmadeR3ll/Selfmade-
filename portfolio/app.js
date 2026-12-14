(async function(){
  const d = await (await fetch('site.json')).json();
  const $ = s => document.querySelector(s);
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // wrap [PLACEHOLDERS] so they show up highlighted
  const ph = t => esc(t).replace(/\[[A-Z0-9][^\]]*\]/g, m => `<span class="ph">${m}</span>`);
  const isMedia = u => /^(videos|images|assets)\//.test(u) && /\.(mp4|webm|mov)$/i.test(u);
  const isImg = u => /\.(jpe?g|png|webp|gif)$/i.test(u);
  const link = (url, text, cls = 'chip') => url ? `<a class="${cls}" href="${esc(url)}">${esc(text)}</a>` : `<span class="${cls}">${ph(text)}</span>`;

  function mediaBlock(m, label) {
    if (m.video && isMedia(m.video)) return `<video src="${esc(m.video)}" ${m.poster ? `poster="${esc(m.poster)}"` : ''} controls muted loop playsinline preload="metadata"></video>`;
    if (m.video) return `<div class="media"><a class="btn" href="${esc(m.video)}">Watch on the original site</a></div>`;
    if (m.images && m.images.length) return m.images.map(i => `<img src="${esc(i)}" alt="" loading="lazy">`).join('');
    return `<div class="media" role="img" aria-label="Media placeholder">${ph(m.label || label || '[ADD MEDIA]')}<br>Replace in site.json</div>`;
  }

  document.title = `${d.short || d.name} | ${d.role}`;
  $('#nm').textContent = d.name;
  if (d.hero.kinetic) {
    let n = 0;
    const h1 = $('#h1'); h1.classList.add('k'); h1.setAttribute('aria-label', d.hero.kinetic.join(' '));
    h1.innerHTML = d.hero.kinetic.map(line => `<span class="kl" aria-hidden="true">${line.split(' ').map(w => `<span class="kw"><span style="--i:${n++}">${esc(w)}</span></span>`).join(' ')}</span>`).join('');
  } else $('#h1').innerHTML = d.hero.headline;
  const rh = d.rhythm || [];
  const unit = rh.map(r => `<span>${esc(r.w)}</span>`).join('');
  $('#marquee').innerHTML = unit.repeat(8);
  $('#rhythm').innerHTML = rh.map((r, i) => `<div class="beat"><span class="num">0${i + 1}</span><h2 class="big">${esc(r.w)}</h2><p>${esc(r.d)}</p></div>`).join('');
  $('#closing-lines').innerHTML = ((d.closing || {}).lines || []).map(l => `<div class="cl"><span>${esc(l)}</span></div>`).join('') + `<p class="who">${esc(d.name)}</p>`;
  $('#lede').textContent = d.hero.lede;
  $('#role').textContent = d.role;
  $('#loc').innerHTML = ph(d.location);
  $('#reel').innerHTML = (d.reel.video ? mediaBlock({video: d.reel.video, poster: d.reel.poster}) : `<div class="media" role="img" aria-label="Reel placeholder">${ph(d.reel.label)}<br>${esc(d.reel.caption)}</div>`);

  $('#projects').innerHTML = d.projects.map(p => `
    <a class="card proj reveal" href="#case-${esc(p.id)}">
      <span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="go">Read case study →</span>
    </a>`).join('');

  const kinds = {creator: 'Independent & founder work', work: 'Paid employment', additional: 'Additional experience'};
  $('#xp').innerHTML = Object.keys(kinds).map(k => {
    const rows = d.experience.filter(e => e.kind === k); if (!rows.length) return '';
    return `<h4>${kinds[k]}</h4><div class="xp">${rows.map(e => `
      <div class="card"><h3>${ph(e.title)} <small>${ph([e.org, e.dates, e.place].filter(Boolean).join(' · '))}</small></h3>
      <ul>${e.bullets.map(b => `<li>${ph(b)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  }).join('');

  if (d.education) $('#xp').insertAdjacentHTML('beforeend', `<h4>Education</h4><div class="xp">${d.education.map(e => `<div class="card"><h3>${ph(e.school)} <small>${ph(e.detail)} · ${ph(e.place)}</small></h3></div>`).join('')}</div>`);
  $('#fit').innerHTML = `<table><thead><tr><th>What the role needs</th><th>What I bring</th></tr></thead><tbody>${d.fit.map(f => `<tr><td>${esc(f.need)}</td><td>${esc(f.bring)}</td></tr>`).join('')}</tbody></table>`;
  $('#skillgrid').innerHTML = d.skills.map(s => `<div class="card skill"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('');
  $('#tools').innerHTML = d.tools.map(g => `<div class="card"><h3>${esc(g.group)}</h3><ul>${g.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

  const t = d.terminal;
  $('#term').innerHTML = `<p class="sub">${esc(t.intro)}</p>
    <div class="steps">${t.steps.map(s => `<div class="card"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('')}</div>
    <pre aria-label="Example terminal session"><code>${esc(t.code)}</code></pre>
    <div class="grid">${t.examples.map(e => `<div class="card skill"><h3>${esc(e.t)}</h3><p>${esc(e.d)}</p></div>`).join('')}</div>
    <p class="note" style="margin-top:18px">${esc(t.note)}</p>`;

  $('#about').innerHTML = d.about.map(p => `<p>${esc(p)}</p>`).join('');
  $('#em').innerHTML = /@/.test(d.email) ? `<a class="big" href="mailto:${esc(d.email)}">${esc(d.email)}</a>` : `<span class="big">${ph(d.email)}</span>`;
  $('#links').innerHTML = d.socials.map(s => link(s.url, s.url ? s.label : s.ph)).join('') + (d.resume ? `<a class="chip" href="${esc(d.resume)}" download>${esc(d.resumeLabel)}</a>` : '');
  $('#loc2').innerHTML = ph(d.location);

  function caseView(id) {
    const p = d.projects.find(x => x.id === id); if (!p) return false;
    const c = p.case;
    $('#case').innerHTML = `<div class="wrap case"><a class="back" href="#work">← All projects</a>
      <span class="eyebrow">${esc(p.tag)}</span><h2>${esc(p.title)}</h2><p class="lede">${esc(c.overview)}</p>
      <div style="margin-top:26px">${mediaBlock(p.media, p.media.label)}</div>
      ${p.gallery ? `<div class="gal">${p.gallery.map(g => `<figure><video src="${esc(g.video)}" poster="${esc(g.poster)}" controls muted loop playsinline preload="none"></video><figcaption>${esc(g.cap)}</figcaption></figure>`).join('')}</div>` : ''}
      <div class="cols"><div><h4>What I did</h4><ul class="list">${c.did.map(x => `<li>${ph(x)}</li>`).join('')}</ul></div>
      <div><h4>Process</h4><ul class="list">${c.process.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h4>What I learned</h4><p class="note">${ph(c.learned)}</p></div></div></div>`;
    return true;
  }

  // scroll-triggered reveals (transform/opacity only)
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12}) : null;
  function prep() {
    document.querySelectorAll('h2:not(.big), .card, .reel-box, .about p, .beat, .cl, .who, .gal figure, tbody tr').forEach((el, i) => {
      if (el.classList.contains('rv')) return;
      el.classList.add('rv'); el.style.setProperty('--d', ((i % 4) * 0.08) + 's');
      io ? io.observe(el) : el.classList.add('in');
    });
  }

  function route() {
    const h = location.hash.slice(1);
    const isCase = h.startsWith('case-') && caseView(h.slice(5));
    $('#main').hidden = isCase; $('#case').hidden = !isCase;
    prep();
    if (isCase) window.scrollTo(0, 0);
    else if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 0);
  }
  addEventListener('hashchange', route); route();
})().catch(e => { document.getElementById('main').insertAdjacentHTML('afterbegin', '<p class="wrap" style="padding:30px">Content failed to load. Open the site through a web server, not as a local file.</p>'); console.error(e); });
