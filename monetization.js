/*
 * FormReady — Easy Monetization & Growth Config
 * ---------------------------------------------
 * 1. UPI Support (ACTIVE): Seedhe GPay / PhonePe / Paytm se tip support
 * 2. Google AdSense: Real approval & ca-pub ID milne par enabled: true karein
 * 3. Affiliate Links: Real Amazon / EarnKaro links milne par enabled: true karein
 */
window.FORMREADY_MONETIZATION = {
  // 1. Google AdSense (Real Publisher ID milne ke baad hi enable karein)
  adsense: {
    enabled: false,
    client: 'ca-pub-XXXXXXXXXXXXXXXX',
    bottomBannerSlot: '0000000000'
  },

  // 2. Recommended Exam Books / Mock Tests (Apne real affiliate URLs yahan daalein)
  resources: {
    enabled: false,
    titleEn: 'Helpful Exam Resources',
    titleHi: 'उपयोगी परीक्षा पुस्तकें व मॉक टेस्ट',
    items: [
      {
        labelEn: 'SSC / Railway Best Practice Books',
        labelHi: 'SSC / रेलवे प्रैक्टिस बुक्स',
        subEn: 'Replace with your Amazon/EarnKaro affiliate link',
        subHi: 'यहाँ अपना एफिलिएट लिंक जोड़ें',
        url: '#'
      },
      {
        labelEn: 'Online Mock Test Series',
        labelHi: 'ऑनलाइन मॉक टेस्ट सीरीज़',
        subEn: 'Replace with your referral/affiliate link',
        subHi: 'यहाँ अपना रेफरल लिंक जोड़ें',
        url: '#'
      }
    ]
  },

  // 3. UPI Support (LIVE — Direct to creator's UPI ID)
  support: {
    enabled: true,
    upiId: 'aman-7741@ptyes',
    payeeName: 'FormReady',
    amounts: [10, 20, 50],
    defaultAmount: 20,
    titleEn: 'Support Free Tool (Help us launch on Play Store)',
    titleHi: 'इस फ्री टूल को सपोर्ट करें (Play Store लॉन्च में मदद करें)',
    subEn: 'If FormReady saved your time & money, a small UPI tip helps keep it 100% free & ad-free.',
    subHi: 'अगर इस फ्री टूल ने आपका समय और पैसे बचाए हों, तो एक छोटा UPI सपोर्ट हमें इसे Play Store पर लाने में मदद करेगा।'
  }
};

(function initMonetization() {
  const cfg = window.FORMREADY_MONETIZATION;
  if (!cfg) return;

  let selectedAmount = (cfg.support && cfg.support.defaultAmount) || 20;

  function buildUpiUrl(upiId, payeeName, amount) {
    const params = new URLSearchParams({
      pa: upiId,
      pn: payeeName || 'FormReady',
      cu: 'INR'
    });
    if (amount && Number(amount) > 0) {
      params.set('am', String(Number(amount)));
    }
    params.set('tn', 'Support FormReady Free Tool');
    return `upi://pay?${params.toString()}`;
  }

  function render() {
    const slotWrap = document.getElementById('monetizationArea');
    if (!slotWrap) return;

    const hasResources =
      cfg.resources &&
      cfg.resources.enabled &&
      Array.isArray(cfg.resources.items) &&
      cfg.resources.items.some((it) => it.url && it.url !== '#');
    const hasSupport = cfg.support && cfg.support.enabled && cfg.support.upiId;
    const hasAd =
      cfg.adsense &&
      cfg.adsense.enabled &&
      cfg.adsense.client &&
      !cfg.adsense.client.includes('XXXX');

    if (!hasResources && !hasSupport && !hasAd) {
      slotWrap.classList.add('hidden');
      return;
    }

    slotWrap.classList.remove('hidden');
    const lang = document.documentElement.lang === 'hi' ? 'hi' : 'en';
    const parts = [];

    if (hasSupport) {
      const s = cfg.support;
      const title = lang === 'hi' ? s.titleHi : s.titleEn;
      const sub = lang === 'hi' ? s.subHi : s.subEn;
      const payLabel = lang === 'hi' ? `UPI से ₹${selectedAmount} सपोर्ट करें` : `Pay ₹${selectedAmount} via UPI`;
      const copyLabel = lang === 'hi' ? 'कॉपी' : 'Copy';
      const orAny = lang === 'hi' ? 'या GPay / PhonePe / Paytm में UPI ID कॉपी करें:' : 'Or copy UPI ID for GPay / PhonePe / Paytm:';
      const chips = (s.amounts || [10, 20, 50])
        .map(
          (amt) =>
            `<button type="button" class="upi-chip${selectedAmount === amt ? ' active' : ''}" data-amt="${amt}">₹${amt}</button>`
        )
        .join('');
      const upiUrl = buildUpiUrl(s.upiId, s.payeeName, selectedAmount);

      parts.push(`<section class="card support-card" aria-label="Support FormReady">
        <div class="support-head">
          <div>
            <h3>${title}</h3>
            <p>${sub}</p>
          </div>
          <span class="status-badge ok">UPI</span>
        </div>
        <div class="upi-chips" role="group" aria-label="Select support amount">
          ${chips}
        </div>
        <div class="support-actions">
          <a id="upiPayBtn" class="btn-upi" href="${upiUrl}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            <span id="upiPayBtnText">${payLabel}</span>
          </a>
        </div>
        <p class="upi-hint">${orAny}</p>
        <div class="upi-copy-row">
          <code id="upiIdText">${s.upiId}</code>
          <button id="copyUpiBtn" class="btn-secondary" type="button" style="height:30px;font-size:0.74rem;">${copyLabel}</button>
        </div>
      </section>`);
    }

    if (hasResources) {
      const cards = cfg.resources.items
        .filter((it) => it.url && it.url !== '#')
        .map((it) => {
          const title = lang === 'hi' ? it.labelHi || it.labelEn : it.labelEn;
          const sub = lang === 'hi' ? it.subHi || it.subEn : it.subEn;
          return `<a class="resource-link" href="${it.url}" target="_blank" rel="noopener noreferrer sponsored">
            <strong>${title}</strong>
            <span>${sub}</span>
          </a>`;
        })
        .join('');
      if (cards) {
        const heading = lang === 'hi' ? cfg.resources.titleHi : cfg.resources.titleEn;
        parts.push(`<div class="card" style="margin-top:16px;">
          <div class="card-title"><span>${heading}</span><span class="status-badge neutral">Affiliate</span></div>
          <div class="resource-grid">${cards}</div>
        </div>`);
      }
    }

    if (hasAd) {
      parts.push(`<div class="ad-slot" style="margin-top:16px;">
        <ins class="adsbygoogle"
          style="display:block"
          data-ad-client="${cfg.adsense.client}"
          data-ad-slot="${cfg.adsense.bottomBannerSlot}"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>`);
    }

    slotWrap.innerHTML = parts.join('');

    // Wire UPI amount chips & copy button
    if (hasSupport) {
      slotWrap.querySelectorAll('.upi-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedAmount = Number(btn.dataset.amt) || 20;
          slotWrap.querySelectorAll('.upi-chip').forEach((b) => {
            b.classList.toggle('active', Number(b.dataset.amt) === selectedAmount);
          });
          const payLink = document.getElementById('upiPayBtn');
          const payTxt = document.getElementById('upiPayBtnText');
          if (payLink) payLink.href = buildUpiUrl(cfg.support.upiId, cfg.support.payeeName, selectedAmount);
          if (payTxt) {
            payTxt.textContent = lang === 'hi'
              ? `UPI से ₹${selectedAmount} सपोर्ट करें`
              : `Pay ₹${selectedAmount} via UPI`;
          }
        });
      });

      const copyBtn = document.getElementById('copyUpiBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(cfg.support.upiId);
          } catch {
            const ta = document.createElement('textarea');
            ta.value = cfg.support.upiId;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          const orig = copyBtn.textContent;
          copyBtn.textContent = lang === 'hi' ? 'कॉपी हो गया!' : 'Copied!';
          setTimeout(() => { copyBtn.textContent = orig; }, 1800);
        });
      }
    }

    if (hasAd && !document.getElementById('adsense-script')) {
      const s = document.createElement('script');
      s.id = 'adsense-script';
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cfg.adsense.client)}`;
      s.onload = () => {
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
      };
      document.head.appendChild(s);
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
  window.addEventListener('formready:langchange', render);
})();
