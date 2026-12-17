(() => {
  const TARGET_EMAIL = 'biuro.bangels@gmail.com';
  const WHATSAPP_PHONE = '48505600129';

  // 13 MIAST BEAUTY ANGELS — REALNE WSPÓŁRZĘDNE GEOGRAFICZNE WGS-84 ZRZUTOWANE DO VIEWBOX 900x620
  const CITIES = [
    { id: 'ketrzyn', name: 'Kętrzyn', base: true, x: 529.1, y: 196.3, dx: 0, dy: -21, anchor: 'middle', note: 'Baza stała: ul. Traugutta 5, lok. 222 (DH Centrum) — stałe terminy w tygodniu.' },
    { id: 'orneta', name: 'Orneta', base: false, x: 248.0, y: 182.5, dx: -13, dy: 4, anchor: 'end', note: 'Dzień Laserowy w Ornecie — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'mragowo', name: 'Mrągowo', base: false, x: 513.3, y: 275.0, dx: 0, dy: 21, anchor: 'middle', note: 'Dzień Laserowy w Mrągowie — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'gizycko', name: 'Giżycko', base: false, x: 616.9, y: 210.6, dx: 13, dy: 4, anchor: 'start', note: 'Dzień Laserowy w Giżycku — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'bisztynek', name: 'Bisztynek', base: false, x: 421.6, y: 193.5, dx: 0, dy: 20, anchor: 'middle', note: 'Dzień Laserowy w Bisztynku — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'biskupiec', name: 'Biskupiec', base: false, x: 434.3, y: 274.1, dx: -8, dy: 21, anchor: 'end', note: 'Dzień Laserowy w Biskupcu — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'wegorzewo', name: 'Węgorzewo', base: false, x: 610.8, y: 145.9, dx: 12, dy: -9, anchor: 'start', note: 'Dzień Laserowy w Węgorzewie — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'olsztyn', name: 'Olsztyn', base: false, x: 327.0, y: 306.9, dx: 0, dy: 22, anchor: 'middle', note: 'Dzień Laserowy w Olsztynie — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'goldap', name: 'Gołdap', base: false, x: 738.6, y: 111.1, dx: 12, dy: 4, anchor: 'start', note: 'Dzień Laserowy w Gołdapi — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'lomza', name: 'Łomża', base: false, x: 683.5, y: 529.4, dx: 14, dy: 5, anchor: 'start', note: 'Dzień Laserowy w Łomży — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'bartoszyce', name: 'Bartoszyce', base: false, x: 401.1, y: 130.8, dx: 0, dy: -14, anchor: 'middle', note: 'Dzień Laserowy w Bartoszycach — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'lidzbark', name: 'Lidzbark Warmiński', base: false, x: 349.5, y: 178.1, dx: -6, dy: -14, anchor: 'end', note: 'Dzień Laserowy w Lidzbarku Warmińskim — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
    { id: 'dobre_miasto', name: 'Dobre Miasto', base: false, x: 308.0, y: 229.5, dx: -13, dy: 4, anchor: 'end', note: 'Dzień Laserowy w Dobrym Mieście — liczba miejsc jest ograniczona. Po zapisie wyślemy najbliższy wolny termin.' },
  ];

  // OFICJALNY CENNIK 2027 (C:\Biznes\Beauty Angels\Cennik 2027.md)
  const SINGLE_PARTS = [
    { id: 'wasik', name: 'Wąsik', price: 70, s4: 250, s6: 355, save6: '65 zł (15,5%)' },
    { id: 'twarz', name: 'Twarz / kontur', price: 90, s4: 325, s6: 460, save6: '80 zł (14,8%)' },
    { id: 'pachy', name: 'Pachy', price: 150, s4: 540, s6: 765, save6: '135 zł (15,0%)' },
    { id: 'bikini', name: 'Bikini', price: 200, s4: 720, s6: 1020, save6: '180 zł (15,0%)' },
    { id: 'bikini_gl', name: 'Bikini głębokie', price: 240, s4: 865, s6: 1225, save6: '215 zł (14,9%)' },
    { id: 'lydki', name: 'Łydki', price: 220, s4: 790, s6: 1120, save6: '200 zł (15,2%)' },
    { id: 'uda', name: 'Uda', price: 240, s4: 865, s6: 1225, save6: '215 zł (14,9%)' },
    { id: 'cale_nogi', name: 'Całe nogi', price: 400, s4: 1440, s6: 2040, save6: '360 zł (15,0%)' },
    { id: 'tors', name: 'Tors (męski)', price: 250, from: true, s4: 900, s6: 1275, save6: 'od 225 zł (15,0%)' },
  ];

  const PACKAGES = [
    { id: 'bestseller', name: 'Bestseller', badge: 'Najczęściej wybierany', popular: true, parts: ['pachy', 'bikini_gl', 'lydki'], desc: 'Pachy + Bikini głębokie + Łydki', catalog: 610, price: 530, save: 80, s6: 2925 },
    { id: 'full_total', name: 'Full Body Total', badge: 'Największa oszczędność', popular: true, parts: ['pachy', 'bikini_gl', 'cale_nogi'], desc: 'Pachy + Bikini głębokie + Całe nogi', catalog: 790, price: 680, save: 110, s6: 3755 },
    { id: 'komfort', name: 'Komfort', badge: 'Hit na start', popular: true, parts: ['pachy', 'bikini_gl'], desc: 'Pachy + Bikini głębokie', catalog: 390, price: 345, save: 45, s6: 1905 },
    { id: 'klasyk', name: 'Klasyk', parts: ['pachy', 'bikini'], desc: 'Pachy + Bikini', catalog: 350, price: 310, save: 40, s6: 1710 },
    { id: 'letni_start', name: 'Letni Start', parts: ['pachy', 'lydki'], desc: 'Pachy + Łydki', catalog: 370, price: 330, save: 40, s6: 1820 },
    { id: 'gladkie_nogi', name: 'Gładkie Nogi+', parts: ['pachy', 'cale_nogi'], desc: 'Pachy + Całe nogi', catalog: 550, price: 480, save: 70 },
    { id: 'nogi_bikini', name: 'Nogi & Bikini', parts: ['cale_nogi', 'bikini_gl'], desc: 'Całe nogi + Bikini głębokie', catalog: 640, price: 560, save: 80 },
    { id: 'full_std', name: 'Full Body Standard', parts: ['pachy', 'bikini', 'cale_nogi'], desc: 'Pachy + Bikini + Całe nogi', catalog: 750, price: 650, save: 100 },
    { id: 'mini_duo', name: 'Mini Duo', parts: ['wasik', 'pachy'], desc: 'Wąsik + Pachy', catalog: 220, price: 195, save: 25 },
    { id: 'twarz_pachy', name: 'Twarz & Pachy (Unisex)', parts: ['twarz', 'pachy'], desc: 'Twarz / kontur zarostu + Pachy', catalog: 240, price: 215, save: 25 },
    { id: 'meski_prem', name: 'Męski Premium', parts: ['tors', 'pachy'], desc: 'Tors + Pachy', catalog: 400, price: 355, from: true, save: 45, s6: 1960 },
    { id: 'meski_full', name: 'Męski Full', parts: ['tors', 'pachy', 'twarz'], desc: 'Tors + Pachy + Twarz / kontur', catalog: 490, price: 430, from: true, save: 60 },
  ];

  const SERIES_PACKAGES = [
    { name: 'Seria 6 × Klasyk', desc: 'Pachy + Bikini', price: '1 710 zł', avg: '285,00 zł', save: '390 zł (18,6%)', parts: ['pachy', 'bikini'] },
    { name: 'Seria 6 × Komfort', desc: 'Pachy + Bikini głębokie', price: '1 905 zł', avg: '317,50 zł', save: '435 zł (18,6%)', parts: ['pachy', 'bikini_gl'] },
    { name: 'Seria 6 × Letni Start', desc: 'Pachy + Łydki', price: '1 820 zł', avg: '303,33 zł', save: '400 zł (18,0%)', parts: ['pachy', 'lydki'] },
    { name: 'Seria 6 × Bestseller', desc: 'Pachy + Bikini głębokie + Łydki', price: '2 925 zł', avg: '487,50 zł', save: '735 zł (20,1%)', parts: ['pachy', 'bikini_gl', 'lydki'] },
    { name: 'Seria 6 × Full Body Total', desc: 'Pachy + Bikini głębokie + Całe nogi', price: '3 755 zł', avg: '625,83 zł', save: '985 zł (20,8%)', parts: ['pachy', 'bikini_gl', 'cale_nogi'] },
    { name: 'Seria 6 × Męski Premium', desc: 'Tors + Pachy', price: 'od 1 960 zł', avg: 'od 326,67 zł', save: '440 zł (18,3%)', parts: ['tors', 'pachy'] },
  ];

  const state = {
    cityId: 'ketrzyn',
    visitType: 'test50',
    selectedParts: new Set(),
  };

  const $ = (id) => document.getElementById(id);

  function fmtPln(n, fromPrefix = false) {
    const s = Number(n).toLocaleString('pl-PL') + ' zł';
    return fromPrefix ? `od ${s}` : s;
  }

  // 1. RENDER INTERAKTYWNEJ MAPY SVG (WGS-84) + PIGUŁEK MIAST
  function buildMapAndCities() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const routesG = $('map-routes');
    const pinsG = $('map-pins');
    const chipsWrap = $('city-chips');
    const selectEl = $('f-city');
    const baseCity = CITIES[0];

    CITIES.forEach((city) => {
      // Option w select
      const opt = document.createElement('option');
      opt.value = city.name;
      opt.dataset.cityId = city.id;
      opt.textContent = city.base ? `${city.name} (Baza stała — DH Centrum)` : `${city.name} (Dzień Laserowy)`;
      selectEl.appendChild(opt);

      // Chip miasta
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'city-chip' + (city.id === state.cityId ? ' active' : '');
      chip.dataset.cityId = city.id;
      chip.textContent = city.base ? `★ ${city.name} (Baza)` : city.name;
      chip.addEventListener('click', () => selectCity(city.id, false));
      chipsWrap.appendChild(chip);

      // Linia z Kętrzyna do miasta wyjazdowego
      if (!city.base) {
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', baseCity.x);
        line.setAttribute('y1', baseCity.y);
        line.setAttribute('x2', city.x);
        line.setAttribute('y2', city.y);
        routesG.appendChild(line);
      }

      // Pin na mapie SVG
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', `city-pin${city.base ? ' is-base' : ''}${city.id === state.cityId ? ' active' : ''}`);
      g.setAttribute('data-city-id', city.id);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Wybierz miasto ${city.name}`);

      const hit = document.createElementNS(svgNS, 'circle');
      hit.setAttribute('class', 'pin-hit');
      hit.setAttribute('cx', city.x);
      hit.setAttribute('cy', city.y);
      hit.setAttribute('r', '22');
      hit.setAttribute('fill', 'transparent');
      g.appendChild(hit);

      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('class', 'pin-ring');
      ring.setAttribute('cx', city.x);
      ring.setAttribute('cy', city.y);
      ring.setAttribute('r', city.base ? '18' : '14');
      ring.setAttribute('fill', 'rgba(227, 199, 128, 0.28)');
      ring.setAttribute('stroke', '#E3C780');
      ring.setAttribute('stroke-width', '1.8');
      g.appendChild(ring);

      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', city.x);
      dot.setAttribute('cy', city.y);
      dot.setAttribute('r', city.base ? '8.5' : '6');
      dot.setAttribute('fill', city.base ? '#E3C780' : '#FAF7F0');
      dot.setAttribute('stroke', city.base ? '#062419' : '#C9A65B');
      dot.setAttribute('stroke-width', '2.5');
      dot.setAttribute('filter', 'url(#pinShadow)');
      g.appendChild(dot);

      const label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', city.x + city.dx);
      label.setAttribute('y', city.y + city.dy);
      label.setAttribute('text-anchor', city.anchor);
      label.textContent = city.base ? `★ ${city.name} (BAZA)` : city.name;
      g.appendChild(label);

      g.addEventListener('click', () => selectCity(city.id, true));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCity(city.id, true);
        }
      });
      pinsG.appendChild(g);
    });

    selectEl.addEventListener('change', () => {
      const found = CITIES.find((c) => c.name === selectEl.value);
      if (found) selectCity(found.id, false);
    });
  }

  function selectCity(cityId, scrollOnMobile) {
    const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
    state.cityId = city.id;

    document.querySelectorAll('.city-pin').forEach((el) => {
      el.classList.toggle('active', el.getAttribute('data-city-id') === city.id);
    });
    document.querySelectorAll('.city-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.cityId === city.id);
    });
    $('f-city').value = city.name;
    $('selected-city-badge').textContent = city.base ? `${city.name} · Baza stała` : `${city.name} · Dzień Laserowy`;
    $('booking-title').textContent = `Zapis na najbliższy termin — ${city.name}`;
    $('selected-city-note').textContent = city.note;

    if (scrollOnMobile && window.innerWidth <= 1040) {
      $('booking-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // 2. MULTI-WYBÓR PARTII CIAŁA + INTELIGENTNY KALKULATOR PAKIETÓW Z CENNIK 2027
  function buildPartsSelector() {
    const wrap = $('parts-grid');
    SINGLE_PARTS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-pill';
      btn.dataset.partId = p.id;
      btn.innerHTML = `<span>${p.name}</span><span class="p-price">${fmtPln(p.price, p.from)}</span>`;
      btn.addEventListener('click', () => {
        if (state.visitType === 'test50') {
          setVisitType('first');
        }
        if (state.selectedParts.has(p.id)) {
          state.selectedParts.delete(p.id);
        } else {
          // Jeśli wybrano Całe nogi, usuń osobne Łydki/Uda i odwrotnie
          if (p.id === 'cale_nogi') {
            state.selectedParts.delete('lydki');
            state.selectedParts.delete('uda');
          } else if (p.id === 'lydki' || p.id === 'uda') {
            state.selectedParts.delete('cale_nogi');
          }
          state.selectedParts.add(p.id);
        }
        syncPartsUI();
        updateLivePrice();
      });
      wrap.appendChild(btn);
    });

    $('btn-clear-parts').addEventListener('click', () => {
      state.selectedParts.clear();
      syncPartsUI();
      updateLivePrice();
    });
  }

  function syncPartsUI() {
    document.querySelectorAll('.part-pill').forEach((b) => {
      b.classList.toggle('active', state.selectedParts.has(b.dataset.partId));
    });
  }

  function setVisitType(type) {
    state.visitType = type;
    document.querySelectorAll('.visit-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.visit === type);
    });
    if (type === 'test50') {
      state.selectedParts.clear();
      syncPartsUI();
    }
    updateLivePrice();
  }

  function evaluateSelection() {
    if (state.visitType === 'test50' && state.selectedParts.size === 0) {
      return {
        label: 'Test 1 Pachy (nowy klient)',
        priceText: '50 zł',
        subText: 'Pełny zabieg 1 wybranej pachy + konsultacja. Przy serii 4×/6× od 500 zł w 30 dni zaliczamy 50 zł w cenie serii.',
        summaryParts: 'Test 1 Pachy (50 zł — oferta startowa dla nowych klientów)',
      };
    }

    const ids = Array.from(state.selectedParts);
    if (!ids.length) {
      return {
        label: 'Wybierz powyżej 1 lub kilka partii ciała',
        priceText: '—',
        subText: 'Zaznacz interesujące partie — kalkulator sam wykryje korzystny pakiet łączony z Cennika 2027.',
        summaryParts: 'Do ustalenia na konsultacji',
      };
    }

    // Sprawdź dokładne dopasowanie do jednego z 12 pakietów łączonych
    const sortedKey = [...ids].sort().join('+');
    const exactPkg = PACKAGES.find((pkg) => [...pkg.parts].sort().join('+') === sortedKey);
    if (exactPkg) {
      const s6Hint = exactPkg.s6 ? ` · W Serii 6×: ${fmtPln(exactPkg.s6, exactPkg.from)}!` : '';
      return {
        label: `Pakiet „${exactPkg.name}” (${exactPkg.desc})`,
        priceText: fmtPln(exactPkg.price, exactPkg.from),
        subText: `Oszczędzasz ${exactPkg.save} zł względem pojedynczych cen (${exactPkg.catalog} zł)${s6Hint}`,
        summaryParts: `Pakiet ${exactPkg.name}: ${exactPkg.desc} (${fmtPln(exactPkg.price, exactPkg.from)})`,
      };
    }

    // Suma pojedyncza
    let total = 0;
    let hasFrom = false;
    const names = [];
    ids.forEach((id) => {
      const p = SINGLE_PARTS.find((x) => x.id === id);
      if (p) {
        total += p.price;
        if (p.from) hasFrom = true;
        names.push(p.name);
      }
    });

    if (ids.length === 1) {
      const p = SINGLE_PARTS.find((x) => x.id === ids[0]);
      return {
        label: `${p.name} (1 zabieg)`,
        priceText: fmtPln(p.price, p.from),
        subText: `W Serii 4×: ${fmtPln(p.s4, p.from)} · W Serii 6×: ${fmtPln(p.s6, p.from)} (oszczędzasz ${p.save6}).`,
        summaryParts: `${p.name} (${fmtPln(p.price, p.from)})`,
      };
    }

    return {
      label: `Wybrane partie (${ids.length}): ${names.join(' + ')}`,
      priceText: fmtPln(total, hasFrom),
      subText: 'Przy większej liczbie partii dobierzemy dla Ciebie najkorzystniejszy pakiet łączony lub serię 4×/6× z Cennika 2027.',
      summaryParts: `${names.join(' + ')} (orientacyjnie ${fmtPln(total, hasFrom)})`,
    };
  }

  function updateLivePrice() {
    const res = evaluateSelection();
    $('live-price-label').textContent = res.label;
    $('live-price-val').textContent = res.priceText;
    $('live-price-sub').textContent = res.subText;
  }

  // 3. RENDER PEŁNEGO CENNIKA 2027
  function buildPricingSection() {
    const pkgWrap = $('packages-cards');
    PACKAGES.forEach((pkg) => {
      const card = document.createElement('article');
      card.className = 'pkg-card' + (pkg.popular ? ' popular' : '');
      card.innerHTML = `
        <div>
          ${pkg.badge ? `<span class="pkg-badge">${pkg.badge}</span>` : ''}
          <h3 class="pkg-name">${pkg.name}</h3>
          <p class="pkg-items">${pkg.desc}</p>
        </div>
        <div>
          <div class="pkg-price-row">
            <span class="pkg-price">${fmtPln(pkg.price, pkg.from)}</span>
            <span class="pkg-save">Oszczędzasz ${pkg.save} zł</span>
          </div>
          <button type="button" class="btn btn-outline-gold btn-sm btn-full" style="color:#062419;border-color:#C9A65B;">
            Wybierz do zapisu →
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => pickPartsAndScroll(pkg.parts));
      pkgWrap.appendChild(card);
    });

    const spBody = $('series-packages-tbody');
    SERIES_PACKAGES.forEach((sp) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${sp.name}</strong></td>
        <td>${sp.desc}</td>
        <td><strong>${sp.price}</strong></td>
        <td>${sp.avg}</td>
        <td><span class="pkg-save">${sp.save}</span></td>
        <td><button type="button" class="btn-pick-mini">Wybierz</button></td>
      `;
      tr.querySelector('button').addEventListener('click', () => pickPartsAndScroll(sp.parts));
      spBody.appendChild(tr);
    });

    const singleBody = $('single-parts-tbody');
    SINGLE_PARTS.forEach((p) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${p.name}</strong></td>
        <td><strong>${fmtPln(p.price, p.from)}</strong></td>
        <td>${fmtPln(p.s4, p.from)}</td>
        <td><strong>${fmtPln(p.s6, p.from)}</strong></td>
        <td><span class="pkg-save">${p.save6}</span></td>
        <td><button type="button" class="btn-pick-mini">Wybierz</button></td>
      `;
      tr.querySelector('button').addEventListener('click', () => pickPartsAndScroll([p.id]));
      singleBody.appendChild(tr);
    });

    document.querySelectorAll('.ptab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.ptab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.ptab-pane').forEach((p) => p.classList.add('hidden'));
        btn.classList.add('active');
        $(`ptab-${btn.dataset.ptab}`).classList.remove('hidden');
      });
    });
  }

  function pickPartsAndScroll(partIds) {
    setVisitType('first');
    state.selectedParts = new Set(partIds);
    syncPartsUI();
    updateLivePrice();
    $('booking-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // 4. WYSYŁKA FORMULARZA NA biuro.bangels@gmail.com (FormSubmit AJAX) + WHATSAPP
  function buildMessageSummary() {
    const city = $('f-city').value;
    const name = $('f-name').value.trim();
    const phone = $('f-phone').value.trim();
    const notes = $('f-notes').value.trim();
    const visitMap = {
      test50: 'Pierwsza wizyta — Test 1 Pachy za 50 zł',
      first: 'Pierwsza wizyta (wybrane partie / pakiet)',
      continue: 'Kontynuacja serii zabiegów',
    };
    const evalInfo = evaluateSelection();
    return {
      city,
      name,
      phone,
      notes,
      visitLabel: visitMap[state.visitType] || state.visitType,
      partsSummary: evalInfo.summaryParts,
      estimatedPrice: evalInfo.priceText,
    };
  }

  function showFeedback(type, htmlMsg) {
    const box = $('form-feedback');
    box.className = `form-feedback ${type}`;
    box.innerHTML = htmlMsg;
    box.classList.remove('hidden');
  }

  function initForm() {
    document.querySelectorAll('.visit-btn').forEach((btn) => {
      btn.addEventListener('click', () => setVisitType(btn.dataset.visit));
    });

    document.querySelectorAll('[data-quick-mode="test50"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setVisitType('test50');
        $('mapa-zapis').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    $('btn-send-whatsapp').addEventListener('click', () => {
      const m = buildMessageSummary();
      const text = [
        `Cześć Beauty Angels! Chcę zapytać o najbliższy termin (zapis niezobowiązujący):`,
        `• Miasto: ${m.city}`,
        `• Rodzaj wizyty: ${m.visitLabel}`,
        `• Partie / pakiet: ${m.partsSummary}`,
        m.name ? `• Imię: ${m.name}` : '',
        m.phone ? `• Tel.: ${m.phone}` : '',
        m.notes ? `• Uwagi: ${m.notes}` : '',
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });

    $('booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const m = buildMessageSummary();
      if (!m.name || !m.phone) {
        showFeedback('err', 'Uzupełnij proszę swoje imię i numer telefonu, żebyśmy mogły przesłać najbliższy termin.');
        return;
      }
      if (!$('f-consent').checked) {
        showFeedback('err', 'Zaznacz proszę zgodę na niezobowiązujący kontakt w sprawie terminu.');
        return;
      }

      const submitBtn = $('btn-submit-email');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Wysyłanie zgłoszenia…';

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `[Beauty Angels B2C] Nowy zapis: ${m.city} — ${m.name} (${m.visitLabel})`,
            _template: 'table',
            _captcha: 'false',
            Miasto: m.city,
            Rodzaj_wizyty: m.visitLabel,
            Wybrane_partie_i_pakiet: m.partsSummary,
            Orientacyjna_cena: m.estimatedPrice,
            Imie: m.name,
            Telefon: m.phone,
            Uwagi_klienta: m.notes || 'Brak dodatkowych uwag',
          }),
        });
        const data = await res.json();
        if (res.ok && (data.success === 'true' || data.success === true)) {
          showFeedback(
            'ok',
            `Dziękujemy, ${m.name}! Twoje niezobowiązujące zgłoszenie dla miasta <strong>${m.city}</strong> zostało wysłane do Beauty Angels. Odezwiemy się wkrótce z najbliższymi wolnymi terminami!`
          );
          $('f-notes').value = '';
        } else {
          throw new Error(data.message || 'Błąd wysyłki formularza');
        }
      } catch (err) {
        const waText = encodeURIComponent(`Zapis Beauty Angels | Miasto: ${m.city} | ${m.visitLabel} | ${m.partsSummary} | Imię: ${m.name}, Tel: ${m.phone}`);
        showFeedback(
          'err',
          `Nie udało się połączyć z usługą pocztową (${String(err.message || err)}). Kliknij <a href="https://wa.me/${WHATSAPP_PHONE}?text=${waText}" target="_blank" rel="noopener" style="color:#065F46;font-weight:800;">wyślij przez WhatsApp (505 600 129)</a> lub zadzwoń do nas bezpośrednio.`
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Wyślij niezobowiązujące zgłoszenie →';
      }
    });
  }

  buildMapAndCities();
  buildPartsSelector();
  buildPricingSection();
  initForm();
  selectCity('ketrzyn', false);
  updateLivePrice();
})();
