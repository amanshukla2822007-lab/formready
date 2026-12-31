/*
 * FormReady — Easy Monetization & Growth Config
 * ---------------------------------------------
 * Jab aapko earning shuru karni ho, sirf niche `enabled: true` karke
 * apne asli IDs / affiliate links paste kar dein. Abhi yeh OFF hai
 * taaki app 100% clean aur ad-free rahe.
 */
window.FORMREADY_MONETIZATION = {
  // 1. Google AdSense (approval ke baad enable karein)
  adsense: {
    enabled: false,
    client: 'ca-pub-XXXXXXXXXXXXXXXX', // Apna AdSense Publisher ID yahan daalein
    bottomBannerSlot: '0000000000'     // Apna Ad Unit Slot ID yahan daalein
  },

  // 2. Recommended Exam Books / Mock Tests (Affiliate links)
  // Apne Amazon / Flipkart / Test Series affiliate URLs daal kar `enabled: true` karein
  resources: {
    enabled: false,
    titleEn: 'Helpful Exam Resources',
    titleHi: 'उपयोगी परीक्षा पुस्तकें व मॉक टेस्ट',
    items: [
      {
        labelEn: 'SSC / Railway Best Practice Books',
        labelHi: 'SSC / रेलवे प्रैक्टिस बुक्स',
        subEn: 'Replace with your Amazon/Flipkart affiliate link',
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

  // 3. Optional Support / Donation Link (UPI link or Buy Me a Coffee)
  support: {
    enabled: false,
    labelEn: 'Support Free Tool',
    labelHi: 'इस फ्री टूल को सपोर्ट करें',
    url: '' // e.g. 'upi://pay?pa=yourid@upi&pn=FormReady'
  }
};

(function initMonetization() {
  const cfg = window.FORMREADY_MONETIZATION;
  if (!cfg) return;

  function render() {
    const slotWrap = document.getElementById('monetizationArea');
    if (!slotWrap) return;

    const hasResources = cfg.resources && cfg.resources.enabled && Array.isArray(cfg.resources.items) && cfg.resources.items.length > 0;
    const hasSupport = cfg.support && cfg.support.enabled && cfg.support.url;
    const hasAd = cfg.adsense && cfg.adsense.enabled && cfg.adsense.client && !cfg.adsense.client.includes('XXXX');

    if (!hasResources && !hasSupport && !hasAd) {
      slotWrap.classList.add('hidden');
      return;
    }

    slotWrap.classList.remove('hidden');
    const lang = (document.documentElement.lang === 'hi') ? 'hi' : 'en';
    const parts = [];

    if (hasResources) {
      const cards = cfg.resources.items
        .filter((it) => it.url && it.url !== '#')
        .map((it) => {
          const title = lang === 'hi' ? (it.labelHi || it.labelEn) : it.labelEn;
          const sub = lang === 'hi' ? (it.subHi || it.subEn) : it.subEn;
          return `<a class="resource-link" href="${it.url}" target="_blank" rel="noopener noreferrer sponsored">
            <strong>${title}</strong>
            <span>${sub}</span>
          </a>`;
        })
        .join('');
      if (cards) {
        const heading = lang === 'hi' ? cfg.resources.titleHi : cfg.resources.titleEn;
        parts.push(`<div class="card" style="margin-top:18px;">
          <div class="card-title"><span>${heading}</span><span class="status-badge neutral">Ad / Affiliate</span></div>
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

    if (hasSupport) {
      const lbl = lang === 'hi' ? cfg.support.labelHi : cfg.support.labelEn;
      parts.push(`<div style="margin-top:14px;text-align:center;">
        <a class="btn-secondary" href="${cfg.support.url}" target="_blank" rel="noopener noreferrer">${lbl}</a>
      </div>`);
    }

    slotWrap.innerHTML = parts.join('');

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

  window.addEventListener('DOMContentLoaded', render);
  window.addEventListener('formready:langchange', render);
})();
