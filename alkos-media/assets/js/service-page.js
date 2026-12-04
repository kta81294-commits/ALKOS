(async function () {
  const slug = document.body.dataset.serviceSlug;
  const data = await window.AlkosCMS.initShared();
  const m = p => window.AlkosCMS.resolveMedia(p, data.uploads);
  const all = (data.services && data.services.services) || [];
  const srv = all.find(s => s.slug === slug);
  if (!srv) return;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el && v) el.textContent = v; };
  setTxt('srv-category', srv.category);
  setTxt('srv-title', srv.title);
  setTxt('srv-headline', srv.heroHeadline);
  setTxt('srv-subheadline', srv.heroSubheadline);
  const img = document.getElementById('srv-cover');
  if (img) { img.src = m(srv.coverImage); img.alt = srv.title; }

  const outEl = document.getElementById('srv-outcomes');
  if (outEl && srv.outcomes) {
    outEl.innerHTML = srv.outcomes.map(o => `
      <div class="outcome-box">
        <strong>${o.metric}</strong>
        <span>${o.label}</span>
      </div>
    `).join('');
  }

  const delEl = document.getElementById('srv-deliverables');
  if (delEl && srv.deliverables) {
    delEl.innerHTML = srv.deliverables.map((d, i) => `
      <div class="process-step-card">
        <div class="step-badge">0${i + 1}</div>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
      </div>
    `).join('');
  }

  const relEl = document.getElementById('srv-related');
  if (relEl) {
    const related = all.filter(s => s.slug !== slug).slice(0, 3);
    relEl.innerHTML = related.map(r => `
      <a href="${r.slug}.html" class="service-card">
        <div class="service-card-media">
          <img src="${m(r.coverImage)}" alt="${r.title}" loading="lazy" />
          ${r.badge ? `<span class="service-card-badge">${r.badge}</span>` : ''}
        </div>
        <div class="service-card-body">
          <h3 class="service-card-title">${r.title}</h3>
          <p class="service-card-desc">${r.shortDesc}</p>
          <span class="service-card-link">Explore service →</span>
        </div>
      </a>
    `).join('');
  }
})();
