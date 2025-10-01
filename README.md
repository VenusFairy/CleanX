<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>CleanX — Quote Calculator</title>
  <!-- Fonts (serif logo + modern sans) -->
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&family=Montserrat:wght@300;400;600&display=swap" rel="stylesheet">
  <style>
    :root {
      --cleanx-bg: #f7f57a;
      --cleanx-panel: rgba(255,255,255,0.92);
      --cleanx-accent: #ff6a19;
      --cleanx-accent-dark: #e05510;
      --cleanx-muted: #6b6b6b;
      --cleanx-radius: 14px;
      --cleanx-shadow: 0 6px 18px rgba(0,0,0,0.08);
      --cleanx-gap: 16px;
      --cleanx-max-width: 520px;
      --cleanx-addon-indent: 14px;
      --cleanx-frequency-gap: 10px;
      --cleanx-calc-bg: #E8E2FC;
      --cleanx-booknow-bg: #EB6B38;
      --cleanx-booknow-gradient: linear-gradient(180deg, #EB6B38 0%, #d75d22 100%);
      --cleanx-clientinfo-bar: #E8E2FC;
    }
    .cleanx-quote-root {
      box-sizing: border-box;
      font-family: "Montserrat", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      color: var(--cleanx-muted);
      padding: 28px;
      background: linear-gradient(180deg, var(--cleanx-bg) 0%, rgba(255,255,255,0.02) 100%);
      -webkit-font-smoothing:antialiased;
    }
    .cleanx-card {
      max-width: var(--cleanx-max-width);
      background: var(--cleanx-panel);
      border-radius: var(--cleanx-radius);
      box-shadow: var(--cleanx-shadow);
      padding: 22px;
      margin: 0 auto;
      overflow: hidden;
    }
    .cleanx-brand {
      display:flex;
      gap:12px;
      align-items: baseline;
      margin-bottom: 6px;
    }
    .cleanx-logo {
      font-family: "Playfair Display", serif;
      color: var(--cleanx-accent);
      font-style: italic;
      font-weight: 700;
      font-size: 28px;
      line-height: 1;
      letter-spacing: -0.02em;
    }
    .cleanx-subtitle {
      color: #4d4d4d;
      font-size: 14px;
      font-weight: 600;
      margin-top: 4px;
    }
    .cleanx-form {
      margin-top: 14px;
      display: grid;
      gap: var(--cleanx-gap);
    }
    label.cleanx-label {
      display:block;
      font-size: 16px;
      color: var(--cleanx-accent);
      font-weight:600;
      margin-bottom:6px;
    }
    .cleanx-row {
      display:flex;
      gap: 12px;
      align-items: center;
      flex-wrap:wrap;
    }
    input.cleanx-input, select.cleanx-select {
      flex:1 1 auto;
      min-width:0;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid rgba(0,0,0,0.06);
      background: #fff;
      font-size: 18px;
      color: #111;
      outline: none;
      box-shadow: none;
    }
    .cleanx-addon {
      display:flex;
      align-items:center;
      gap:10px;
      padding: 8px 2px;
      font-size: 15px;
      color: #222;
      cursor: pointer;
      user-select: none;
    }
    .cleanx-addon .addon-text {
      order: 1;
      flex: 0 1 auto;
    }
    .cleanx-addon input[type="checkbox"] {
      order: 3;
      margin-left: auto;
      width: 18px;
      height: 18px;
      flex: 0 0 auto;
      cursor: pointer;
    }
    .cleanx-addon .qty {
      order: 4;
      width: 72px;
      margin-left: 8px;
      padding: 6px 8px;
      border-radius: 8px;
      border: 1px solid rgba(0,0,0,0.08);
      font-size: 14px;
      background: white;
    }
    .cleanx-window-subopts {
      margin-left: calc(var(--cleanx-addon-indent));
      display:none;
      flex-direction:column;
      gap:6px;
      margin-top:6px;
    }
    .cleanx-window-subopts .cleanx-addon {
      padding-left: 6px;
    }
    input.cleanx-input:focus, select.cleanx-select:focus {
      box-shadow: 0 6px 18px rgba(0,0,0,0.06);
      border-color: rgba(0,0,0,0.12);
    }
    .cleanx-frequency {
      display:flex;
      gap: var(--cleanx-frequency-gap);
      align-items:center;
      flex-wrap:wrap;
      padding: 8px 6px;
      border-radius: 8px;
      background: rgba(255,255,255,0.6);
      border: 1px solid rgba(0,0,0,0.03);
    }
    .cleanx-frequency label {
      display:flex;
      gap:8px;
      align-items:center;
      cursor:pointer;
      padding:4px 8px;
      border-radius:6px;
      color: #333;
      font-size: 14px;
    }
    .cleanx-frequency input[type="radio"] {
      width:16px;
      height:16px;
      cursor:pointer;
    }
    .cleanx-button {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:8px;
      background: var(--cleanx-calc-bg);
      color: #fff;
      border: none;
      padding: 12px 18px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 16px;
      cursor: pointer;
      transition: transform .12s ease, box-shadow .12s ease;
      box-shadow: 0 6px 18px rgba(232,226,252,0.16);
    }
    .cleanx-button:active { transform: translateY(1px); }
    .cleanx-button:focus { outline: 3px solid rgba(232,226,252,0.18); }
    .cleanx-book-btn {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:10px;
      background: var(--cleanx-booknow-gradient);
      color: #fff;
      border: none;
      padding: 21px 36px;
      border-radius: 16px;
      font-weight: 800;
      font-size: 22px;
      cursor: pointer;
      margin-top: 18px;
      margin-bottom: 5px;
      box-shadow: 0 6px 22px rgba(235,107,56,0.18);
      transition: transform .12s, box-shadow .12s;
      letter-spacing: .02em;
    }
    .cleanx-book-btn:active { transform: translateY(1px);}
    .cleanx-book-btn:focus { outline: 3px solid rgba(235,107,56,0.13);}
    .cleanx-client-info {
      background: #fff;
      border-radius: 18px;
      padding: 0 0 16px 0;
      box-shadow: 0 6px 25px rgba(170, 160, 255, 0.10);
      border: 1.5px solid #efeafd;
      margin-top: 18px;
      margin-bottom: 0;
      position: relative;
      overflow: hidden;
    }
    .cleanx-client-info-bar {
      background: var(--cleanx-calc-bg); /* Lavender */
      height: 11px;
      width: 100%;
      border-radius: 18px 18px 0 0;
      margin-bottom: 0;
      display: block;
      position: relative;
    }
    .cleanx-client-info-title {
      font-weight: 800;
      color: #292044;
      font-size: 1.18rem;
      padding: 18px 20px 2px 20px;
      letter-spacing: -.02em;
      display: flex;
      align-items: center;
      gap: 9px;
      border-bottom: 1px solid #f3f0fc;
      margin-bottom: 5px;
    }
    .cleanx-client-info-fields {
      display: grid;
      gap: 17px;
      padding: 0 20px 0 20px;
      margin-bottom: 6px;
      grid-template-columns: 140px 1fr;
      row-gap: 15px;
      column-gap: 18px;
    }
    .cleanx-client-info label {
      font-size: 15.5px;
      color: #3a3a47;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-bottom: 0;
      padding-right: 6px;
      min-width: 120px;
    }
    .cleanx-client-info input.cleanx-input {
      background: #f8f8fd;
      border-radius: 9px;
      border: 1px solid #e3e0f8;
      font-size: 17px;
      color: #2b2b2b;
      margin-top: 0;
      font-weight: 500;
      padding: 13px 13px;
      transition: border-color .16s;
      flex: 1 1 0px;
      min-width: 0;
      margin-bottom: 0;
    }
    .cleanx-confirmation {
      font-size: 1.2em;
      color: #219b39;
      font-weight: 600;
      margin: 24px 0 10px 0;
      padding: 18px 10px;
      border-radius: 8px;
      background: #f2fff2;
      border: 1.5px solid #c5f2c5;
      text-align:center;
      display: none;
    }
    @media (max-width:520px) {
      .cleanx-card { padding:12px; border-radius:10px; }
      .cleanx-logo { font-size:21px; }
      .cleanx-addon input[type="checkbox"] { margin-left: 8px; }
      .cleanx-frequency { gap: 8px; }
      .cleanx-addon .qty { width: 56px; }
      .cleanx-book-btn { font-size: 1.1rem; padding: 12px 10px;}
      .cleanx-client-info-title { font-size:1.1rem; padding:14px 8px 1px 8px; }
      .cleanx-client-info-fields { padding:0 8px 0 8px; grid-template-columns: 1fr; }
      .cleanx-client-info label { justify-content: flex-start; }
    }
  </style>
</head>
<body>
  <div class="cleanx-quote-root" aria-labelledby="cleanx-title">
    <div class="cleanx-card" role="region" aria-label="Cleaning quote calculator">
      <div class="cleanx-brand">
        <div class="cleanx-logo">CleanX</div>
      </div>
      <div class="cleanx-subtitle" id="cleanx-title">Premium cleaning quotes — fast</div>
      <form id="cleanx-form" class="cleanx-form" novalidate>
        <div>
          <label class="cleanx-label" for="cleanx-type">Type of clean</label>
          <select id="cleanx-type" class="cleanx-select" name="type" aria-label="Type of cleaning">
            <option value="lite">Lite clean</option>
            <option value="standard" selected>Standard clean</option>
            <option value="deep">Deep clean</option>
            <option value="move">Move-in / Move-out clean</option>
            <option value="xtreme">Xtreme Clean</option>
            <option value="carpet">Carpet cleaning</option>
            <option value="afterevent">After Event</option>
            <option value="postrenovation">Post Renovation</option>
          </select>
        </div>
        <div>
          <label class="cleanx-label" for="cleanx-bedrooms">Bedrooms</label>
          <input id="cleanx-bedrooms" class="cleanx-input" type="number" name="bedrooms" min="0" step="1" value="2" inputmode="numeric" />
        </div>
        <div>
          <label class="cleanx-label" for="cleanx-bathrooms">Bathrooms</label>
          <input id="cleanx-bathrooms" class="cleanx-input" type="number" name="bathrooms" min="0" step="1" value="1" inputmode="numeric" />
        </div>
        <div>
          <label class="cleanx-label" for="cleanx-sqft">Square feet (sqft)</label>
          <input id="cleanx-sqft" class="cleanx-input" type="number" name="sqft" min="10" step="1" value="800" inputmode="numeric" />
        </div>
        <div>
          <label class="cleanx-label">Frequency</label>
          <div class="cleanx-frequency" role="radiogroup" aria-label="Cleaning frequency">
            <label>
              <input type="radio" name="frequency" value="weekly" id="freq-weekly" />
              <span>Weekly (25% off)</span>
            </label>
            <label>
              <input type="radio" name="frequency" value="bi-weekly" id="freq-biweekly" />
              <span>Bi-weekly (20% off)</span>
            </label>
            <label>
              <input type="radio" name="frequency" value="monthly" id="freq-monthly" />
              <span>Monthly (15% off)</span>
            </label>
            <label>
              <input type="radio" name="frequency" value="one-time" id="freq-onetime" checked />
              <span>One-time clean</span>
            </label>
          </div>
        </div>
        <div>
          <label class="cleanx-label">Add-ons</label>
          <div class="cleanx-addons" id="cleanx-addons">
            <label class="cleanx-addon">
              <span class="addon-text">Pet hair removal</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-pet" data-price="60" aria-label="Pet hair removal" />
            </label>
            <label class="cleanx-addon">
              <span class="addon-text">Gutter leaf removal</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-gutter" data-price="200" aria-label="Gutter leaf removal" />
            </label>
            <label class="cleanx-addon">
              <span class="addon-text">Power washing</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-powerwashing" data-price="200" aria-label="Power washing" />
            </label>
            <label class="cleanx-addon">
              <span class="addon-text">Fridge clean out</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-fridge" data-price="30" aria-label="Fridge clean out" />
            </label>
            <label class="cleanx-addon">
              <span class="addon-text">Carpet cleaning</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-carpet" data-price-base="60" data-price-per-room="40" aria-label="Carpet cleaning" />
              <input type="number" id="cleanx-addon-carpet-rooms" class="qty" min="1" step="1" value="1" title="Rooms" aria-label="Number of rooms" disabled />
            </label>
            <label class="cleanx-addon">
              <span class="addon-text">Laundry</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-laundry" data-price-per-load="15" aria-label="Laundry" />
              <input type="number" id="cleanx-addon-laundry-loads" class="qty" min="1" step="1" value="1" title="Loads" aria-label="Number of loads" disabled />
            </label>
            <div>
              <label class="cleanx-addon">
                <span class="addon-text">Window cleaning</span>
                <input type="checkbox" class="cleanx-input" id="cleanx-addon-windows" data-price="100" aria-label="Window cleaning" />
              </label>
              <div class="cleanx-window-subopts" id="cleanx-window-subopts" aria-hidden="true">
                <label class="cleanx-addon">
                  <span class="addon-text">10 ft + windows (tall windows)</span>
                  <input type="checkbox" class="cleanx-input" id="cleanx-window-10ft" data-price="0" aria-label="10 ft plus windows" />
                </label>
                <label class="cleanx-addon">
                  <span class="addon-text">Windows require power wash</span>
                  <input type="checkbox" class="cleanx-input" id="cleanx-window-requires-powerwash" data-price="80" aria-label="Windows require power wash" />
                </label>
              </div>
            </div>
            <label class="cleanx-addon">
              <span class="addon-text">Pool cleaning (monthly cost; weekly price is custom)</span>
              <input type="checkbox" class="cleanx-input" id="cleanx-addon-pool" data-price="240" aria-label="Pool cleaning (monthly cost, weekly price custom)" />
            </label>
          </div>
        </div>
        <!-- CALCULATE/RESET/ESTIMATE AREA MOVED ABOVE CONTACT -->
        <div class="cleanx-row">
          <button type="button" id="cleanx-calc" class="cleanx-button" aria-label="Calculate estimate">Calculate</button>
          <button type="button" id="cleanx-reset" class="cleanx-button" style="background:transparent;color:var(--cleanx-accent);box-shadow:none;border:1px solid rgba(0,0,0,0.04);">Reset</button>
        </div>
        <div class="cleanx-estimate" aria-live="polite">
          <div class="label">Estimate:</div>
          <div class="value" id="cleanx-result">—</div>
        </div>
        <div id="cleanx-breakdown" class="cleanx-note" aria-hidden="true"></div>
        <div class="cleanx-note">
          To maintain compliance with Texas code, §3.310. Group 721, the final total will reflect 8.25% tax collection.
        </div>
        <!-- MODERN CONTACT & BOOKING DETAILS CARD BELOW ESTIMATE -->
        <div class="cleanx-client-info">
          <div class="cleanx-client-info-bar"></div>
          <div class="cleanx-client-info-title">
            <svg width="22" height="22" fill="none" style="flex-shrink:0;" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="11" r="11" fill="#FFF7F1"/><path d="M11 6a2.8 2.8 0 1 1 0 5.6A2.8 2.8 0 0 1 11 6Zm0 7c2.05 0 6.15 1.03 6.15 3.09V17H4.85v-0.91C4.85 14.03 8.95 13 11 13Z" fill="#EB6B38"/></svg>
            Contact & Booking Details
          </div>
          <div class="cleanx-client-info-fields">
            <label for="client-name">Full Name</label>
            <input type="text" class="cleanx-input" id="client-name" name="client-name" autocomplete="name" required />
            <label for="client-address">Address</label>
            <input type="text" class="cleanx-input" id="client-address" name="client-address" autocomplete="street-address" required />
            <label for="client-email">Email</label>
            <input type="email" class="cleanx-input" id="client-email" name="client-email" autocomplete="email" required />
            <label for="client-phone">Phone Number</label>
            <input type="tel" class="cleanx-input" id="client-phone" name="client-phone" autocomplete="tel" required />
          </div>
        </div>
        <div style="text-align:center;">
          <button type="button" id="cleanx-book" class="cleanx-book-btn" aria-label="Book Now">Book Now</button>
        </div>
        <div id="cleanx-confirmation" class="cleanx-confirmation"></div>
        <noscript>
          <div class="cleanx-noscript">Script is disabled. To use the calculator please enable scripts or open this page directly.</div>
        </noscript>
      </form>
    </div>
  </div>
  <script>
    (function () {
      // Pricing configuration
      const rates = {
        lite:     { label: "Lite clean",     perSqft: 0.13, base: 75 },
        standard: { label: "Standard clean", perSqft: 0.15, base: 100 },
        deep:     { label: "Deep clean",     perSqft: 0.20, base: 125 },
        move:     { label: "Move-in / Move-out clean", perSqft: 0.15, base: 100 },
        xtreme:   { label: "Xtreme Clean",   perSqft: 1.00, base: 0 },
        afterevent: { label: "After Event",  perSqft: 0.20, base: 200 },
        postrenovation: { label: "Post Renovation", perSqft: 0.15, base: 200 },
        carpet:   { label: "Carpet cleaning", base: 60, perRoom: 40 }
      };
      const frequencyDiscounts = {
        'weekly': 0.25,
        'bi-weekly': 0.20,
        'monthly': 0.15,
        'one-time': 0
      };
      // Elements
      const elForm = document.getElementById('cleanx-form');
      const elType = document.getElementById('cleanx-type');
      const elBeds = document.getElementById('cleanx-bedrooms');
      const elBaths = document.getElementById('cleanx-bathrooms');
      const elSqft = document.getElementById('cleanx-sqft');
      const elCalc = document.getElementById('cleanx-calc');
      const elReset = document.getElementById('cleanx-reset');
      const elResult = document.getElementById('cleanx-result');
      const elBreakdown = document.getElementById('cleanx-breakdown');
      const addonCheckboxes = Array.from(document.querySelectorAll('#cleanx-addons input[type="checkbox"]'));
      const elWindowMain = document.getElementById('cleanx-addon-windows');
      const elWindowSubopts = document.getElementById('cleanx-window-subopts');
      const freqRadios = Array.from(document.querySelectorAll('input[name="frequency"]'));
      const elCarpetRooms = document.getElementById('cleanx-addon-carpet-rooms');
      const elLaundry = document.getElementById('cleanx-addon-laundry');
      const elLaundryLoads = document.getElementById('cleanx-addon-laundry-loads');
      const elBook = document.getElementById('cleanx-book');
      const elConf = document.getElementById('cleanx-confirmation');
      const elClientName = document.getElementById('client-name');
      const elClientAddress = document.getElementById('client-address');
      const elClientEmail = document.getElementById('client-email');
      const elClientPhone = document.getElementById('client-phone');

      function clampNumber(v, fallback=0) {
        const n = Number(v);
        return Number.isFinite(n) ? n : fallback;
      }
      function formatCurrency(v) {
        const n = Number(v) || 0;
        try {
          return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
        } catch (e) {
          return '$' + n.toFixed(2);
        }
      }
      function roundToCents(n) {
        return Math.round((Number(n) || 0) * 100) / 100;
      }
      function getSelectedFrequency() {
        const sel = freqRadios.find(r => r.checked);
        return sel ? sel.value : 'one-time';
      }
      function computeEstimate(typeKey, bedrooms, bathrooms, sqft, selectedAddons, frequencyKey) {
        const plan = rates[typeKey] || rates.standard;
        bedrooms = Math.max(0, Math.round(bedrooms));
        bathrooms = Math.max(0, Math.round(bathrooms));
        sqft = Math.max(0, Math.round(sqft));
        let baseValue = 0;
        if (typeKey === 'carpet') {
          const perRoom = plan.perRoom || 0;
          baseValue = plan.base + (perRoom * Math.max(0, bedrooms));
          baseValue = roundToCents(baseValue);
        } else {
          const perSqft = plan.perSqft || 0;
          const raw = (perSqft * sqft) + (plan.base || 0);
          baseValue = roundToCents(raw);
        }
        const addonsTotal = roundToCents(selectedAddons.reduce((sum, a) => sum + (Number(a.price) || 0), 0));
        const subtotal = roundToCents(baseValue + addonsTotal);
        const discountPercent = frequencyDiscounts[frequencyKey] || 0;
        const discountAmount = roundToCents(subtotal * discountPercent);
        const taxRate = 0.0825;
        const taxedTotal = roundToCents((subtotal - discountAmount) * (1 + taxRate));
        return {
          base: baseValue,
          addons: addonsTotal,
          subtotal: subtotal,
          discountPercent: discountPercent,
          discountAmount: discountAmount,
          tax: roundToCents((subtotal - discountAmount) * taxRate),
          total: taxedTotal
        };
      }
      function collectSelectedAddons() {
        const selected = [];
        addonCheckboxes.forEach(cb => {
          if (cb.checked) {
            if (cb.id === 'cleanx-addon-carpet') {
              const base = parseFloat(cb.getAttribute('data-price-base')) || 0;
              const perRoom = parseFloat(cb.getAttribute('data-price-per-room')) || 0;
              const rooms = Math.max(1, Math.round(clampNumber(elCarpetRooms ? elCarpetRooms.value : 1, 1)));
              selected.push({
                id: cb.id,
                label: `Carpet cleaning (Base + $40 per room) ×${rooms} room(s)`,
                price: roundToCents(base + (perRoom * rooms))
              });
              return;
            }
            if (cb.id === 'cleanx-addon-laundry') {
              const perLoad = parseFloat(cb.getAttribute('data-price-per-load')) || 0;
              const loads = Math.max(1, Math.round(clampNumber(elLaundryLoads ? elLaundryLoads.value : 1, 1)));
              const price = roundToCents(perLoad * loads);
              selected.push({
                id: cb.id,
                label: `Laundry ×${loads} load(s)`,
                price: price
              });
              return;
            }
            const price = parseFloat(cb.getAttribute('data-price')) || 0;
            const container = cb.closest('.cleanx-addon');
            let labelText = cb.getAttribute('data-label') || '';
            if (!labelText && container) {
              const t = container.querySelector('.addon-text');
              labelText = t ? t.textContent.trim() : container.textContent.trim();
            }
            labelText = labelText.replace(/\s*\+\$\d+$/, '').replace(/\s*\$\d+$/, '').trim();
            selected.push({
              id: cb.id,
              label: labelText || cb.id,
              price: price
            });
          }
        });
        return selected;
      }
      function updateEstimateDisplay(resultObj, selectedAddons) {
        if (!resultObj) {
          elResult.textContent = '—';
          elBreakdown.setAttribute('aria-hidden', 'true');
          elBreakdown.innerHTML = '';
          return;
        }
        elResult.textContent = formatCurrency(resultObj.total);
        const lines = [];
        lines.push(`<strong>Base (service + base fee):</strong> ${formatCurrency(resultObj.base)}`);
        if (selectedAddons.length) {
          lines.push('<strong>Add-ons:</strong>');
          selectedAddons.forEach(a => {
            lines.push(`${a.label}: ${formatCurrency(a.price)}`);
          });
          lines.push(`<strong>Total add-ons:</strong> ${formatCurrency(resultObj.addons)}`);
        } else {
          lines.push('<em>No add-ons selected</em>');
        }
        lines.push(`<strong>Subtotal:</strong> ${formatCurrency(resultObj.subtotal)}`);
        if (resultObj.discountPercent && resultObj.discountPercent > 0) {
          const pct = Math.round(resultObj.discountPercent * 100);
          lines.push(`<strong>Frequency discount (${pct}%):</strong> -${formatCurrency(resultObj.discountAmount)}`);
        } else {
          lines.push(`<strong>Frequency discount:</strong> —`);
        }
        // lines.push(`<strong>Tax (8.25%):</strong> ${formatCurrency(resultObj.tax)}`); // REMOVED AS REQUESTED
        lines.push(`<strong>Total (after tax):</strong> ${formatCurrency(resultObj.total)}`);
        elBreakdown.innerHTML = lines.map(l => `<div>${l}</div>`).join('');
        elBreakdown.setAttribute('aria-hidden', 'false');
      }
      function handleCalculate() {
        const type = elType.value;
        const bedrooms = clampNumber(elBeds.value, 0);
        const bathrooms = clampNumber(elBaths.value, 0);
        const sqft = clampNumber(elSqft.value, 0);
        const frequency = getSelectedFrequency();
        if (sqft <= 0) {
          alert('Please enter a valid square feet value.');
          elSqft.focus();
          return;
        }
        const selectedAddons = collectSelectedAddons();
        const estimate = computeEstimate(type, bedrooms, bathrooms, sqft, selectedAddons, frequency);
        updateEstimateDisplay(estimate, selectedAddons);
      }
      function handleReset() {
        elType.value = 'standard';
        elBeds.value = 2;
        elBaths.value = 1;
        elSqft.value = 800;
        addonCheckboxes.forEach(cb => { cb.checked = false; });
        if (elCarpetRooms) { elCarpetRooms.value = 1; elCarpetRooms.disabled = true; }
        if (elLaundryLoads) { elLaundryLoads.value = 1; elLaundryLoads.disabled = true; }
        if (freqRadios && freqRadios.length) {
          freqRadios.forEach(r => { r.checked = (r.value === 'one-time'); });
        }
        if (elWindowSubopts) {
          elWindowSubopts.style.display = 'none';
          elWindowSubopts.setAttribute('aria-hidden', 'true');
        }
        updateEstimateDisplay(null, []);
      }
      function toggleWindowSubopts() {
        if (elWindowMain && elWindowMain.checked) {
          elWindowSubopts.style.display = 'flex';
          elWindowSubopts.setAttribute('aria-hidden', 'false');
        } else {
          if (elWindowSubopts) {
            const subs = elWindowSubopts.querySelectorAll('input[type="checkbox"]');
            subs.forEach(s => { s.checked = false; });
            elWindowSubopts.style.display = 'none';
            elWindowSubopts.setAttribute('aria-hidden', 'true');
          }
        }
      }
      function toggleCarpetRooms() {
        if (!elCarpetRooms) return;
        const cb = document.getElementById('cleanx-addon-carpet');
        if (!cb) return;
        elCarpetRooms.disabled = !cb.checked;
        if (elCarpetRooms.disabled) elCarpetRooms.value = 1;
      }
      function toggleLaundryLoads() {
        if (!elLaundryLoads) return;
        const cb = document.getElementById('cleanx-addon-laundry');
        if (!cb) return;
        elLaundryLoads.disabled = !cb.checked;
        if (elLaundryLoads.disabled) elLaundryLoads.value = 1;
      }

      // BOOK NOW logic
      function getBookingData() {
        const type = elType.value;
        const bedrooms = clampNumber(elBeds.value, 0);
        const bathrooms = clampNumber(elBaths.value, 0);
        const sqft = clampNumber(elSqft.value, 0);
        const frequency = getSelectedFrequency();
        const selectedAddons = collectSelectedAddons();
        const estimate = computeEstimate(type, bedrooms, bathrooms, sqft, selectedAddons, frequency);
        const client = {
          name: (elClientName.value || "").trim(),
          address: (elClientAddress.value || "").trim(),
          email: (elClientEmail.value || "").trim(),
          phone: (elClientPhone.value || "").trim()
        };
        return {
          client,
          service: {
            type,
            bedrooms,
            bathrooms,
            sqft,
            frequency,
            addons: selectedAddons,
            estimate
          }
        };
      }
      function validateClientFields() {
        let valid = true;
        [elClientName, elClientAddress, elClientEmail, elClientPhone].forEach(el => {
          if (!el.value.trim()) {
            el.style.borderColor = "#ff6a19";
            valid = false;
          } else {
            el.style.borderColor = "";
          }
        });
        return valid;
      }
      function showConfirmation(msg) {
        elConf.textContent = msg;
        elConf.style.display = "block";
        setTimeout(() => {
          elConf.style.display = "none";
        }, 9000);
      }
      elBook.addEventListener("click", function () {
        if (!validateClientFields()) {
          showConfirmation("Please complete all contact and booking details.");
          return;
        }
        const booking = getBookingData();
        const webhookData = {
          name: booking.client.name,
          address: booking.client.address,
          email: booking.client.email,
          phone: booking.client.phone,
          service_type: booking.service.type,
          bedrooms: booking.service.bedrooms,
          bathrooms: booking.service.bathrooms,
          sqft: booking.service.sqft,
          frequency: booking.service.frequency,
          addons: booking.service.addons.map(a => a.label),
          estimate: booking.service.estimate
        };
        fetch("https://hook.us2.make.com/t4vrevifslf6urohqpb7tyv5k9xih168", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(webhookData)
        })
        .then(response => {
          if (response.ok) {
            showConfirmation("You're booked! Someone will contact you shortly for confirmation.");
            setTimeout(() => {
              handleReset();
              elClientName.value = "";
              elClientAddress.value = "";
              elClientEmail.value = "";
              elClientPhone.value = "";
            }, 2500);
          } else {
            showConfirmation("Sorry, there was a problem booking you. Please try again or contact us.");
          }
        })
        .catch(() => showConfirmation("Sorry, there was a problem booking you. Please try again or contact us."));
      });

      // Original event listeners
      elCalc.addEventListener('click', handleCalculate);
      elReset.addEventListener('click', handleReset);
      elForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        handleCalculate();
      });
      let debounceTimer = null;
      function debouncedCalculate() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(handleCalculate, 450);
      }
      elType.addEventListener('change', debouncedCalculate);
      elBeds.addEventListener('input', debouncedCalculate);
      elBaths.addEventListener('input', debouncedCalculate);
      elSqft.addEventListener('input', debouncedCalculate);
      freqRadios.forEach(r => r.addEventListener('change', debouncedCalculate));
      addonCheckboxes.forEach(cb => {
        cb.addEventListener('change', function () {
          if (cb.id === 'cleanx-addon-windows') toggleWindowSubopts();
          if (cb.id === 'cleanx-addon-carpet') toggleCarpetRooms();
          if (cb.id === 'cleanx-addon-laundry') toggleLaundryLoads();
          debouncedCalculate();
        });
      });
      if (elCarpetRooms) {
        elCarpetRooms.addEventListener('input', debouncedCalculate);
      }
      if (elLaundryLoads) {
        elLaundryLoads.addEventListener('input', debouncedCalculate);
      }
      handleReset();
    })();
  </script>
</body>
</html>
