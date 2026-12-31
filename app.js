/* FormReady — 100% Client-Side Exam Form Toolkit Engine */
(() => {
  'use strict';

  /* ---------- i18n Dictionary (English / Hindi) ---------- */
  const I18N = {
    en: {
      tagline: 'Offline Photo, Sign, PDF & Age Tool',
      share: 'Share',
      installApp: 'Install App',
      privacyBanner: '100% Private & Offline — your photos never leave your phone.',
      tabPhoto: 'Photo Resizer',
      tabSign: 'Signature',
      tabPdf: 'Image to PDF',
      tabAge: 'Age Calc',
      tabChecklist: 'Checklist',
      navPhoto: 'Photo',
      navSign: 'Sign',
      navPdf: 'PDF',
      navAge: 'Age',
      navList: 'List',
      photoTitle: 'Passport Photo Resizer',
      photoSub: 'Resize to exact exam pixels & KB limits, with optional Name & Date strip.',
      selectExamPreset: '1. Choose Exam Preset',
      uploadPhoto: '2. Upload Photo',
      tryDemo: 'Try Sample',
      dropPhoto: 'Tap to select photo or drag here',
      supportedImg: 'JPG, PNG, WebP — processed on device',
      widthPx: 'Width (px)',
      heightPx: 'Height (px)',
      minKb: 'Min KB',
      maxKb: 'Max KB',
      bgFill: 'Background',
      zoomLabel: 'Zoom & Crop',
      panX: 'Move Left/Right',
      panY: 'Move Up/Down',
      addNameDate: 'Add Name & Date Strip (SSC / NEET / RRB)',
      candidateName: 'Candidate Name',
      dateOfPhoto: 'Date of Photo',
      livePreview: 'Live Preview',
      waiting: 'Waiting',
      ready: 'Ready',
      photoEmpty: 'Upload a photo or tap "Try Sample" to see the resized result here.',
      original: 'Original',
      output: 'Output',
      dimensions: 'Pixels',
      downloadJpg: 'Download JPG',
      signTitle: 'Signature Resizer & Cleaner',
      signSub: 'Turn phone-clicked grey paper into crisp white background & exact KB.',
      uploadSign: '2. Upload Signature',
      dropSign: 'Tap to select signature photo',
      signTip: 'Best on plain white paper in good light',
      inkColor: 'Ink Color',
      cleanBgToggle: 'Clean White Background (Remove Shadows)',
      cleanStrength: 'Cleaning Strength',
      signEmpty: 'Upload a signature or tap "Try Sample" to clean and resize it.',
      pdfTitle: 'Image to PDF & Compressor',
      pdfSub: 'Combine marksheets & certificates into a single PDF under your exact KB limit.',
      addPages: '1. Add Document Images',
      clearAll: 'Clear All',
      dropPdf: 'Tap to add 1 or more images',
      pdfTip: '10th, 12th marksheet, Aadhaar, caste certificate, etc.',
      pdfSettings: '2. PDF Settings & Target Size',
      maxPdfSize: 'Max PDF Size (KB)',
      pageSize: 'Page Size',
      pageMargin: 'Margin',
      fileName: 'File Name',
      grayscalePdf: 'Black & White (Smaller PDF)',
      pages: 'Pages',
      origTotal: 'Original',
      finalPdf: 'PDF Size',
      buildDownloadPdf: 'Create & Download PDF',
      ageTitle: 'Exam Age & Eligibility Calculator',
      ageSub: 'Check exact years, months, days on any exam cutoff date with category relaxation.',
      dob: 'Date of Birth',
      cutoffDate: 'Age as on (Cutoff Date)',
      today: 'Today',
      eligOptional: 'Check Exam Eligibility (Optional)',
      minAge: 'Min Age',
      maxAge: 'Max Age (UR)',
      category: 'Category',
      exactAge: 'Exact Age Result',
      copyResult: 'Copy',
      years: 'Years',
      months: 'Months',
      days: 'Days',
      totalMonths: 'Months',
      totalDays: 'Total Days',
      nextBday: "Next B'day",
      checkTitle: 'Form Day Document Checklist',
      checkSub: 'Saved automatically on your phone so you never miss a file while filling forms.',
      resetList: 'Reset',
      footerNote: 'FormReady works completely offline inside your browser. Always double-check final dimensions against your official exam notification.',
      statusOk: 'Fits Limit',
      statusNear: 'Close to Limit',
      statusOver: 'Above Max KB',
      toastDownloaded: 'File downloaded!',
      toastCopied: 'Copied to clipboard!',
      toastShared: 'Link ready to share!',
      toastNeedImg: 'Please add at least one image first.'
    },
    hi: {
      tagline: 'ऑफलाइन फोटो, साइन, PDF और उम्र टूल',
      share: 'शेयर',
      installApp: 'ऐप इंस्टॉल करें',
      privacyBanner: '100% प्राइवेट और ऑफलाइन — आपकी फोटो फोन से बाहर नहीं जाती।',
      tabPhoto: 'फोटो रिसाइज़र',
      tabSign: 'सिग्नेचर',
      tabPdf: 'इमेज से PDF',
      tabAge: 'उम्र कैलकुलेटर',
      tabChecklist: 'चेकलिस्ट',
      navPhoto: 'फोटो',
      navSign: 'साइन',
      navPdf: 'PDF',
      navAge: 'उम्र',
      navList: 'लिस्ट',
      photoTitle: 'पासपोर्ट फोटो रिसाइज़र',
      photoSub: 'परीक्षा के सही साइज़ और KB में फोटो बदलें — नाम और तारीख पट्टी के साथ।',
      selectExamPreset: '1. परीक्षा चुनें (Preset)',
      uploadPhoto: '2. फोटो अपलोड करें',
      tryDemo: 'सैंपल देखें',
      dropPhoto: 'फोटो चुनने के लिए टैप करें',
      supportedImg: 'JPG, PNG, WebP — फोन के अंदर ही प्रोसेस',
      widthPx: 'चौड़ाई (px)',
      heightPx: 'ऊंचाई (px)',
      minKb: 'कम से कम KB',
      maxKb: 'अधिकतम KB',
      bgFill: 'बैकग्राउंड',
      zoomLabel: 'ज़ूम और क्रॉप',
      panX: 'बाएं / दाएं',
      panY: 'ऊपर / नीचे',
      addNameDate: 'फोटो पर नाम व तारीख जोड़ें (SSC / NEET / RRB)',
      candidateName: 'अभ्यर्थी का नाम',
      dateOfPhoto: 'फोटो की तारीख',
      livePreview: 'लाइव प्रीव्यू',
      waiting: 'प्रतीक्षा',
      ready: 'तैयार',
      photoEmpty: 'फोटो चुनें या "सैंपल देखें" दबाएं।',
      original: 'असली',
      output: 'नया साइज़',
      dimensions: 'पिक्सेल',
      downloadJpg: 'JPG डाउनलोड करें',
      signTitle: 'सिग्नेचर रिसाइज़र और क्लीनर',
      signSub: 'ग्रे कागज़ की फोटो को बिल्कुल साफ सफेद बैकग्राउंड और सही KB में बदलें।',
      uploadSign: '2. सिग्नेचर फोटो चुनें',
      dropSign: 'सिग्नेचर चुनने के लिए टैप करें',
      signTip: 'अच्छी रोशनी में सादे सफेद कागज़ पर साइन की फोटो लें',
      inkColor: 'स्याही का रंग',
      cleanBgToggle: 'सफेद बैकग्राउंड साफ करें (परछाई हटाएं)',
      cleanStrength: 'सफाई की ताकत',
      signEmpty: 'सिग्नेचर चुनें या "सैंपल देखें" दबाएं।',
      pdfTitle: 'इमेज से PDF और कम्प्रेसर',
      pdfSub: 'मार्कशीट और सर्टिफिकेट को जोड़कर तय KB के अंदर एक PDF बनाएं।',
      addPages: '1. दस्तावेज़ की फोटो जोड़ें',
      clearAll: 'सब हटाएं',
      dropPdf: '1 या ज्यादा फोटो जोड़ने के लिए टैप करें',
      pdfTip: '10वीं, 12वीं मार्कशीट, आधार, जाति प्रमाण पत्र आदि',
      pdfSettings: '2. PDF सेटिंग और टारगेट साइज़',
      maxPdfSize: 'अधिकतम PDF साइज़ (KB)',
      pageSize: 'पेज साइज़',
      pageMargin: 'मार्जिन',
      fileName: 'फाइल का नाम',
      grayscalePdf: 'ब्लैक एंड व्हाइट (छोटी PDF)',
      pages: 'पेज',
      origTotal: 'असली साइज़',
      finalPdf: 'PDF साइज़',
      buildDownloadPdf: 'PDF बनाएं और डाउनलोड करें',
      ageTitle: 'उम्र और पात्रता कैलकुलेटर',
      ageSub: 'कटऑफ तारीख पर अपनी सटीक उम्र और कैटेगरी छूट तुरंत जांचें।',
      dob: 'जन्म तिथि',
      cutoffDate: 'कटऑफ तारीख',
      today: 'आज',
      eligOptional: 'पात्रता जांच (वैकल्पिक)',
      minAge: 'न्यूनतम उम्र',
      maxAge: 'अधिकतम उम्र (UR)',
      category: 'श्रेणी (Category)',
      exactAge: 'सटीक उम्र परिणाम',
      copyResult: 'कॉपी करें',
      years: 'साल',
      months: 'महीने',
      days: 'दिन',
      totalMonths: 'कुल महीने',
      totalDays: 'कुल दिन',
      nextBday: 'अगला जन्मदिन',
      checkTitle: 'फॉर्म भरने की डॉक्यूमेंट चेकलिस्ट',
      checkSub: 'आपके फोन में अपने आप सेव रहती है ताकि कोई कागज़ छूटे नहीं।',
      resetList: 'रीसेट',
      footerNote: 'FormReady पूरी तरह आपके ब्राउज़र में ऑफलाइन काम करता है। फॉर्म सबमिट करने से पहले आधिकारिक नोटिफिकेशन ज़रूर जांच लें।',
      statusOk: 'सही साइज़',
      statusNear: 'लिमिट के पास',
      statusOver: 'मैक्स KB से ज़्यादा',
      toastDownloaded: 'फाइल डाउनलोड हो गई!',
      toastCopied: 'कॉपी हो गया!',
      toastShared: 'लिंक शेयर करने के लिए तैयार है!',
      toastNeedImg: 'कृपया पहले कम से कम एक फोटो जोड़ें।'
    }
  };

  /* ---------- Presets ---------- */
  const PHOTO_PRESETS = [
    { id: 'ssc', name: 'SSC', hint: '20–50 KB', w: 413, h: 531, minKb: 20, maxKb: 50 },
    { id: 'upsc', name: 'UPSC', hint: '20–300 KB', w: 500, h: 500, minKb: 20, maxKb: 300 },
    { id: 'rrb', name: 'Railway RRB', hint: '30–70 KB', w: 413, h: 531, minKb: 30, maxKb: 70 },
    { id: 'ibps', name: 'IBPS / Bank', hint: '20–50 KB', w: 200, h: 230, minKb: 20, maxKb: 50 },
    { id: 'neet', name: 'NEET / JEE', hint: '10–200 KB', w: 413, h: 531, minKb: 10, maxKb: 200 },
    { id: 'gate', name: 'GATE', hint: '5–1000 KB', w: 480, h: 640, minKb: 10, maxKb: 1000 },
    { id: 'ctet', name: 'CTET', hint: '10–100 KB', w: 413, h: 531, minKb: 10, maxKb: 100 },
    { id: 'police', name: 'UP / Police', hint: '20–50 KB', w: 413, h: 531, minKb: 20, maxKb: 50 },
    { id: 'agniveer', name: 'Agniveer', hint: '5–20 KB', w: 240, h: 320, minKb: 5, maxKb: 20 },
    { id: 'pan', name: 'PAN Card', hint: '≤ 50 KB', w: 213, h: 213, minKb: 5, maxKb: 50 },
    { id: 'passport', name: 'Passport', hint: '≤ 100 KB', w: 630, h: 810, minKb: 15, maxKb: 100 },
    { id: 'dl', name: 'Driving Lic.', hint: '10–20 KB', w: 420, h: 525, minKb: 10, maxKb: 20 },
    { id: 'scholar', name: 'Scholarship', hint: '20–100 KB', w: 413, h: 531, minKb: 20, maxKb: 100 }
  ];

  const SIGN_PRESETS = [
    { id: 'ssc', name: 'SSC Sign', hint: '10–20 KB', w: 280, h: 120, minKb: 10, maxKb: 20 },
    { id: 'upsc', name: 'UPSC Sign', hint: '20–300 KB', w: 350, h: 150, minKb: 20, maxKb: 300 },
    { id: 'ibps', name: 'IBPS Sign', hint: '10–20 KB', w: 280, h: 120, minKb: 10, maxKb: 20 },
    { id: 'thumb', name: 'Thumb (IBPS)', hint: '20–50 KB', w: 240, h: 240, minKb: 20, maxKb: 50 },
    { id: 'decl', name: 'Declaration', hint: '50–100 KB', w: 800, h: 400, minKb: 50, maxKb: 100 },
    { id: 'rrb', name: 'Railway Sign', hint: '30–70 KB', w: 280, h: 120, minKb: 30, maxKb: 70 },
    { id: 'gate', name: 'GATE Sign', hint: '5–200 KB', w: 480, h: 160, minKb: 5, maxKb: 200 },
    { id: 'ctet', name: 'CTET Sign', hint: '3–30 KB', w: 350, h: 150, minKb: 3, maxKb: 30 },
    { id: 'police', name: 'State Police', hint: '10–30 KB', w: 350, h: 150, minKb: 10, maxKb: 30 },
    { id: 'pan', name: 'PAN Sign', hint: '≤ 50 KB', w: 400, h: 200, minKb: 5, maxKb: 50 }
  ];

  const CHECKLIST_DEF = [
    { id: 'photo', en: 'Passport Photo (JPG)', hi: 'पासपोर्ट फोटो (JPG)', hintEn: 'Check if Name & Date is required', hintHi: 'नाम और तारीख ज़रूरी हो तो जोड़ें' },
    { id: 'sign', en: 'Signature on White Paper', hi: 'सफेद कागज़ पर सिग्नेचर', hintEn: 'Clean white background, 10–20 KB', hintHi: 'साफ सफेद बैकग्राउंड, 10–20 KB' },
    { id: '10th', en: '10th Marksheet / Certificate', hi: '10वीं मार्कशीट / सर्टिफिकेट', hintEn: 'PDF under 200–500 KB (DOB proof)', hintHi: 'PDF 200–500 KB के अंदर' },
    { id: '12th', en: '12th / Graduation Marksheet', hi: '12वीं / ग्रेजुएशन मार्कशीट', hintEn: 'All semesters merged if required', hintHi: 'ज़रूरत हो तो सभी सेमेस्टर एक PDF में' },
    { id: 'id', en: 'Aadhaar / PAN / Voter ID', hi: 'आधार / पैन / वोटर आईडी', hintEn: 'Match name & DOB spelling', hintHi: 'नाम और जन्म तिथि की स्पेलिंग मिलाएं' },
    { id: 'cat', en: 'Category / EWS Certificate', hi: 'जाति / EWS प्रमाण पत्र', hintEn: 'Valid financial year certificate', hintHi: 'मान्य वित्तीय वर्ष का सर्टिफिकेट' },
    { id: 'thumb', en: 'Left Thumb Impression', hi: 'बाएं अंगूठे का निशान', hintEn: 'Needed in Banking / Railway forms', hintHi: 'बैंकिंग / रेलवे फॉर्म में उपयोगी' },
    { id: 'decl', en: 'Handwritten Declaration', hi: 'हस्तलिखित घोषणा पत्र', hintEn: 'Black ink on plain white paper', hintHi: 'सफेद कागज़ पर काली स्याही से' },
    { id: 'fee', en: 'Payment Receipt / App No.', hi: 'फीस रसीद / एप्लिकेशन नंबर', hintEn: 'Save final PDF & screenshot', hintHi: 'फाइनल PDF और स्क्रीनशॉट सेव करें' }
  ];

  /* ---------- State ---------- */
  let lang = localStorage.getItem('fr_lang') || 'en';
  let deferredInstallPrompt = null;

  const photoState = { img: null, origBytes: 0, outBlob: null, activePreset: 'ssc', filename: 'exam_photo.jpg' };
  const signState = { img: null, origBytes: 0, outBlob: null, activePreset: 'ssc', filename: 'exam_signature.jpg' };
  const pdfState = { items: [] };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function formatKB(bytes) {
    if (!bytes && bytes !== 0) return '—';
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- Language & Navigation ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $('langEnBtn').classList.toggle('active', lang === 'en');
    $('langHiBtn').classList.toggle('active', lang === 'hi');
    localStorage.setItem('fr_lang', lang);
    renderChecklist();
    updateAge();
    if (photoState.outBlob) updatePhotoStatus();
    if (signState.outBlob) updateSignStatus();
    window.dispatchEvent(new CustomEvent('formready:langchange', { detail: { lang } }));
  }

  $('langEnBtn').addEventListener('click', () => { lang = 'en'; applyLang(); });
  $('langHiBtn').addEventListener('click', () => { lang = 'hi'; applyLang(); });

  function switchTab(tab) {
    document.querySelectorAll('.tab-btn, .mobile-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.tool-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tab}`);
    });
    if (history.replaceState) {
      history.replaceState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  /* ---------- PWA Install & Share ---------- */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('installAppBtn').classList.remove('hidden');
  });

  $('installAppBtn').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      $('installAppBtn').classList.add('hidden');
    }
    deferredInstallPrompt = null;
  });

  $('shareAppBtn').addEventListener('click', async () => {
    const shareData = {
      title: 'FormReady — Exam Photo, Sign, PDF & Age Tool',
      text: lang === 'hi'
        ? 'SSC, UPSC, Railway, NEET फॉर्म के लिए 100% फ्री और ऑफलाइन फोटो, साइन, PDF और उम्र टूल!'
        : 'Free & 100% offline Photo, Signature, PDF & Age toolkit for SSC, UPSC, Railway, NEET forms!',
      url: location.href.split('#')[0]
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        showToast(t('toastShared'));
      }
    } catch {
      /* user cancelled */
    }
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  /* ---------- Smart JPEG Compressor (Exact minKB - maxKB) ---------- */
  function canvasToJpegBlob(canvas, quality) {
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  }

  function padJpegToMinBytes(jpegBytes, targetMinBytes) {
    if (jpegBytes.length >= targetMinBytes) return jpegBytes;
    const needed = targetMinBytes - jpegBytes.length;
    // Split into valid JPEG COM (0xFF 0xFE) segments (max 65500 bytes payload each)
    const chunks = [];
    let remaining = needed;
    while (remaining > 4) {
      const segDataLen = Math.min(remaining - 4, 60000);
      const segLenField = segDataLen + 2;
      const seg = new Uint8Array(4 + segDataLen);
      seg[0] = 0xff;
      seg[1] = 0xfe;
      seg[2] = (segLenField >> 8) & 0xff;
      seg[3] = segLenField & 0xff;
      // Fill with ASCII spaces (0x20)
      seg.fill(0x20, 4);
      chunks.push(seg);
      remaining -= seg.length;
    }
    // Insert right after SOI (first 2 bytes: FF D8)
    const totalAdd = chunks.reduce((s, c) => s + c.length, 0);
    const out = new Uint8Array(jpegBytes.length + totalAdd);
    out.set(jpegBytes.subarray(0, 2), 0);
    let pos = 2;
    for (const c of chunks) {
      out.set(c, pos);
      pos += c.length;
    }
    out.set(jpegBytes.subarray(2), pos);
    return out;
  }

  async function compressCanvasToRange(canvas, minKb, maxKb) {
    const maxBytes = Math.max(2048, maxKb * 1024 - 256); // tiny safety buffer under max
    const minBytes = Math.max(0, minKb * 1024 + 256); // tiny buffer above min

    // First test quality 0.94
    let bestBlob = await canvasToJpegBlob(canvas, 0.94);
    if (bestBlob.size > maxBytes) {
      let lo = 0.08;
      let hi = 0.94;
      bestBlob = await canvasToJpegBlob(canvas, lo);
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        const b = await canvasToJpegBlob(canvas, mid);
        if (b.size <= maxBytes) {
          bestBlob = b;
          lo = mid;
        } else {
          hi = mid;
        }
      }
    }

    // If still below minBytes and room allows, try quality 0.99 first
    if (bestBlob.size < minBytes && minBytes <= maxBytes) {
      const hiBlob = await canvasToJpegBlob(canvas, 0.99);
      if (hiBlob.size <= maxBytes) {
        bestBlob = hiBlob;
      }
      if (bestBlob.size < minBytes) {
        const arr = new Uint8Array(await bestBlob.arrayBuffer());
        const padded = padJpegToMinBytes(arr, minBytes);
        if (padded.length <= maxKb * 1024) {
          bestBlob = new Blob([padded], { type: 'image/jpeg' });
        }
      }
    }

    return bestBlob;
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast(t('toastDownloaded'));
    // Gently highlight the WhatsApp share banner right after a successful download
    const vc = document.querySelector('.viral-card');
    if (vc) {
      vc.style.borderColor = 'var(--success)';
      setTimeout(() => { vc.style.borderColor = ''; }, 3000);
    }
    const waBtn = $('whatsappShareBtn');
    if (waBtn) {
      const msg = lang === 'hi'
        ? 'मैंने अभी FormReady से 2 सेकंड में अपनी फॉर्म फोटो/PDF सही KB में बना ली — 100% फ्री, ऑफलाइन और बिना किसी अपलोड के! तुम भी ट्राई करो: https://amanshukla2822007-lab.github.io/formready/'
        : 'I just resized my exam photo/PDF to exact KB in 2 seconds using FormReady — 100% free, offline & private (no upload)! Try it: https://amanshukla2822007-lab.github.io/formready/';
      waBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }
  }

  function attachDropzone(zoneId, inputId, onFiles) {
    const zone = $(zoneId);
    const input = $(inputId);
    input.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length) onFiles(Array.from(e.target.files));
      input.value = '';
    });
    ['dragenter', 'dragover'].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.remove('dragover');
      });
    });
    zone.addEventListener('drop', (e) => {
      const files = Array.from(e.dataTransfer.files || []).filter((f) => f.type.startsWith('image/'));
      if (files.length) onFiles(files);
    });
  }

  /* ---------- Sample Generators (for instant demo testing) ---------- */
  function generateDemoPhoto() {
    const c = document.createElement('canvas');
    c.width = 600; c.height = 760;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 760);
    grad.addColorStop(0, '#eef4fb');
    grad.addColorStop(1, '#d8e6f5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 600, 760);
    // Shoulders / shirt
    ctx.fillStyle = '#1e3a5f';
    ctx.beginPath();
    ctx.ellipse(300, 740, 235, 220, 0, Math.PI, 0, false);
    ctx.fill();
    // Shirt collar
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(235, 535); ctx.lineTo(300, 640); ctx.lineTo(365, 535);
    ctx.closePath(); ctx.fill();
    // Neck
    ctx.fillStyle = '#d49e7a';
    ctx.fillRect(255, 455, 90, 95);
    // Face
    ctx.fillStyle = '#e0ac84';
    ctx.beginPath();
    ctx.ellipse(300, 325, 118, 150, 0, 0, Math.PI * 2);
    ctx.fill();
    // Hair
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.ellipse(300, 225, 124, 90, 0, Math.PI, 0, false);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(185, 285, 20, 0, Math.PI * 2);
    ctx.arc(415, 285, 20, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(255, 315, 11, 0, Math.PI * 2);
    ctx.arc(345, 315, 11, 0, Math.PI * 2);
    ctx.fill();
    // Brows
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(232, 290); ctx.quadraticCurveTo(255, 280, 276, 290); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(324, 290); ctx.quadraticCurveTo(345, 280, 368, 290); ctx.stroke();
    // Smile
    ctx.strokeStyle = '#9c5c46';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(300, 385, 34, 0.2, Math.PI - 0.2); ctx.stroke();
    return new Promise((resolve) => c.toBlob(resolve, 'image/jpeg', 0.92));
  }

  function generateDemoSign() {
    const c = document.createElement('canvas');
    c.width = 700; c.height = 280;
    const ctx = c.getContext('2d');
    // Slightly greyish shadowed paper to demonstrate background cleaner!
    const grad = ctx.createLinearGradient(0, 0, 700, 280);
    grad.addColorStop(0, '#cfd4da');
    grad.addColorStop(0.55, '#dfe3e8');
    grad.addColorStop(1, '#bcc2c9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 700, 280);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(95, 185);
    ctx.bezierCurveTo(130, 60, 175, 55, 145, 195);
    ctx.bezierCurveTo(165, 110, 215, 115, 210, 180);
    ctx.bezierCurveTo(235, 140, 265, 130, 275, 178);
    ctx.bezierCurveTo(310, 105, 325, 190, 365, 155);
    ctx.bezierCurveTo(395, 130, 405, 185, 440, 162);
    ctx.bezierCurveTo(490, 128, 520, 195, 595, 148);
    ctx.stroke();
    // Underline flourish
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(115, 212);
    ctx.quadraticCurveTo(360, 195, 585, 206);
    ctx.stroke();
    return new Promise((resolve) => c.toBlob(resolve, 'image/jpeg', 0.9));
  }

  /* ---------- 1. PHOTO RESIZER ---------- */
  function renderPhotoPresets() {
    const wrap = $('photoPresets');
    wrap.innerHTML = '';
    PHOTO_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-chip${photoState.activePreset === p.id ? ' active' : ''}`;
      btn.innerHTML = `${p.name}<span>${p.hint}</span>`;
      btn.addEventListener('click', () => {
        photoState.activePreset = p.id;
        $('photoW').value = p.w;
        $('photoH').value = p.h;
        $('photoMinKb').value = p.minKb;
        $('photoMaxKb').value = p.maxKb;
        renderPhotoPresets();
        processPhoto();
      });
      wrap.appendChild(btn);
    });
  }

  let photoProcessSeq = 0;
  async function processPhoto() {
    const w = Math.max(100, Math.min(2000, parseInt($('photoW').value, 10) || 413));
    const h = Math.max(100, Math.min(2400, parseInt($('photoH').value, 10) || 531));
    $('photoDims').textContent = `${w}×${h}`;
    if (!photoState.img) return;

    const seq = ++photoProcessSeq;
    const canvas = $('photoCanvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = $('photoBg').value || '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const addStrip = $('photoAddStrip').checked;
    const stripH = addStrip ? Math.max(40, Math.round(h * 0.16)) : 0;
    const drawH = h - stripH;

    const img = photoState.img;
    const zoom = (parseInt($('photoZoom').value, 10) || 100) / 100;
    const panX = (parseInt($('photoPanX').value, 10) || 0) / 100;
    const panY = (parseInt($('photoPanY').value, 10) || 0) / 100;

    const scale = Math.max(w / img.width, drawH / img.height) * zoom;
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (w - dw) / 2 + panX * (w * 0.6);
    const dy = (drawH - dh) / 2 + panY * (drawH * 0.6);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, drawH);
    ctx.clip();
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();

    if (addStrip) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, drawH, w, stripH);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, drawH); ctx.lineTo(w, drawH); ctx.stroke();

      const name = ($('photoName').value || 'YOUR NAME').trim().toUpperCase();
      const rawDate = $('photoDate').value;
      const dateStr = rawDate ? rawDate.split('-').reverse().join('-') : new Date().toLocaleDateString('en-GB').replace(/\//g, '-');

      ctx.fillStyle = '#111827';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = Math.max(10, Math.min(24, Math.round(stripH * 0.34)));
      ctx.font = `700 ${fontSize}px sans-serif`;
      ctx.fillText(name, w / 2, drawH + stripH * 0.34, w - 12);
      ctx.font = `600 ${Math.max(9, Math.round(fontSize * 0.88))}px sans-serif`;
      ctx.fillText(`DOP: ${dateStr}`, w / 2, drawH + stripH * 0.72, w - 12);
    }

    const minKb = Math.max(1, parseFloat($('photoMinKb').value) || 1);
    const maxKb = Math.max(minKb, parseFloat($('photoMaxKb').value) || 50);
    const blob = await compressCanvasToRange(canvas, minKb, maxKb);
    if (seq !== photoProcessSeq) return;

    photoState.outBlob = blob;
    $('photoEmpty').classList.add('hidden');
    canvas.classList.remove('hidden');
    $('photoOrigSize').textContent = formatKB(photoState.origBytes);
    $('photoOutSize').textContent = formatKB(blob.size);
    $('photoDownloadBtn').disabled = false;
    updatePhotoStatus();
  }

  function updatePhotoStatus() {
    if (!photoState.outBlob) return;
    const kb = photoState.outBlob.size / 1024;
    const minKb = parseFloat($('photoMinKb').value) || 0;
    const maxKb = parseFloat($('photoMaxKb').value) || 9999;
    const badge = $('photoStatus');
    if (kb >= minKb && kb <= maxKb) {
      badge.className = 'status-badge ok';
      badge.textContent = `✓ ${t('statusOk')}`;
    } else if (kb <= maxKb) {
      badge.className = 'status-badge warn';
      badge.textContent = t('statusNear');
    } else {
      badge.className = 'status-badge err';
      badge.textContent = t('statusOver');
    }
  }

  async function loadPhotoBlob(blob, name) {
    const img = await loadImageFromFile(blob);
    photoState.img = img;
    photoState.origBytes = blob.size;
    photoState.filename = (name || 'exam_photo').replace(/\.[^.]+$/, '') + '_formready.jpg';
    $('photoZoom').value = 100; $('photoZoomVal').textContent = '100%';
    $('photoPanX').value = 0; $('photoPanXVal').textContent = '0';
    $('photoPanY').value = 0; $('photoPanYVal').textContent = '0';
    processPhoto();
  }

  attachDropzone('photoDropzone', 'photoInput', (files) => loadPhotoBlob(files[0], files[0].name));
  $('photoDemoBtn').addEventListener('click', async () => loadPhotoBlob(await generateDemoPhoto(), 'sample_photo.jpg'));
  $('photoAddStrip').addEventListener('change', (e) => {
    $('photoStripFields').classList.toggle('hidden', !e.target.checked);
    processPhoto();
  });
  ['photoW', 'photoH', 'photoMinKb', 'photoMaxKb', 'photoBg', 'photoName', 'photoDate'].forEach((id) => {
    $(id).addEventListener('input', processPhoto);
  });
  ['photoZoom', 'photoPanX', 'photoPanY'].forEach((id) => {
    $(id).addEventListener('input', () => {
      $('photoZoomVal').textContent = `${$('photoZoom').value}%`;
      $('photoPanXVal').textContent = $('photoPanX').value;
      $('photoPanYVal').textContent = $('photoPanY').value;
      processPhoto();
    });
  });
  $('photoDownloadBtn').addEventListener('click', () => {
    if (photoState.outBlob) triggerDownload(photoState.outBlob, photoState.filename);
  });

  /* ---------- 2. SIGNATURE RESIZER & CLEANER ---------- */
  function renderSignPresets() {
    const wrap = $('signPresets');
    wrap.innerHTML = '';
    SIGN_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-chip${signState.activePreset === p.id ? ' active' : ''}`;
      btn.innerHTML = `${p.name}<span>${p.hint}</span>`;
      btn.addEventListener('click', () => {
        signState.activePreset = p.id;
        $('signW').value = p.w;
        $('signH').value = p.h;
        $('signMinKb').value = p.minKb;
        $('signMaxKb').value = p.maxKb;
        renderSignPresets();
        processSign();
      });
      wrap.appendChild(btn);
    });
  }

  let signProcessSeq = 0;
  async function processSign() {
    const w = Math.max(80, Math.min(1500, parseInt($('signW').value, 10) || 280));
    const h = Math.max(40, Math.min(1000, parseInt($('signH').value, 10) || 120));
    $('signDims').textContent = `${w}×${h}`;
    if (!signState.img) return;

    const seq = ++signProcessSeq;
    const canvas = $('signCanvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    // Fit contain with small breathing pad
    const pad = 6;
    const img = signState.img;
    const scale = Math.min((w - pad * 2) / img.width, (h - pad * 2) / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);

    const doClean = $('signClean').checked;
    const threshold = parseInt($('signThreshold').value, 10) || 168;
    const ink = $('signInk').value;

    if (doClean || ink !== 'original') {
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        if (doClean && lum >= threshold) {
          d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
        } else {
          // Darken strokes smoothly
          const darkFactor = doClean ? Math.max(0, Math.min(1, lum / Math.max(1, threshold))) : lum / 255;
          const v = Math.round(Math.pow(darkFactor, 1.35) * 180);
          if (ink === 'blue') {
            d[i] = Math.round(v * 0.25);
            d[i + 1] = Math.round(v * 0.38);
            d[i + 2] = Math.min(255, Math.round(v * 0.65 + 75));
          } else if (ink === 'black') {
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }

    const minKb = Math.max(1, parseFloat($('signMinKb').value) || 1);
    const maxKb = Math.max(minKb, parseFloat($('signMaxKb').value) || 20);
    const blob = await compressCanvasToRange(canvas, minKb, maxKb);
    if (seq !== signProcessSeq) return;

    signState.outBlob = blob;
    $('signEmpty').classList.add('hidden');
    canvas.classList.remove('hidden');
    $('signOrigSize').textContent = formatKB(signState.origBytes);
    $('signOutSize').textContent = formatKB(blob.size);
    $('signDownloadBtn').disabled = false;
    updateSignStatus();
  }

  function updateSignStatus() {
    if (!signState.outBlob) return;
    const kb = signState.outBlob.size / 1024;
    const minKb = parseFloat($('signMinKb').value) || 0;
    const maxKb = parseFloat($('signMaxKb').value) || 9999;
    const badge = $('signStatus');
    if (kb >= minKb && kb <= maxKb) {
      badge.className = 'status-badge ok';
      badge.textContent = `✓ ${t('statusOk')}`;
    } else if (kb <= maxKb) {
      badge.className = 'status-badge warn';
      badge.textContent = t('statusNear');
    } else {
      badge.className = 'status-badge err';
      badge.textContent = t('statusOver');
    }
  }

  async function loadSignBlob(blob, name) {
    const img = await loadImageFromFile(blob);
    signState.img = img;
    signState.origBytes = blob.size;
    signState.filename = (name || 'exam_sign').replace(/\.[^.]+$/, '') + '_formready.jpg';
    processSign();
  }

  attachDropzone('signDropzone', 'signInput', (files) => loadSignBlob(files[0], files[0].name));
  $('signDemoBtn').addEventListener('click', async () => loadSignBlob(await generateDemoSign(), 'sample_sign.jpg'));
  ['signW', 'signH', 'signMinKb', 'signMaxKb', 'signInk', 'signClean'].forEach((id) => {
    $(id).addEventListener('input', processSign);
    $(id).addEventListener('change', processSign);
  });
  $('signThreshold').addEventListener('input', () => {
    $('signThresholdVal').textContent = $('signThreshold').value;
    processSign();
  });
  $('signDownloadBtn').addEventListener('click', () => {
    if (signState.outBlob) triggerDownload(signState.outBlob, signState.filename);
  });

  /* ---------- 3. PURE-JS IMAGE-TO-PDF 1.4 BUILDER & COMPRESSOR ---------- */
  function buildPdfFromJpegs(pages) {
    // pages: [{ bytes: Uint8Array, imgW, imgH, pageW, pageH, drawX, drawY, drawW, drawH, gray }]
    const enc = new TextEncoder();
    const parts = [];
    let offset = 0;
    const offsets = [0]; // index 0 unused (free object)

    function pushBytes(u8) {
      parts.push(u8);
      offset += u8.length;
    }
    function pushStr(str) {
      pushBytes(enc.encode(str));
    }
    function startObj(objNum) {
      offsets[objNum] = offset;
      pushStr(`${objNum} 0 obj\n`);
    }

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

    // Obj 1: Catalog, Obj 2: Pages
    const totalObjs = 2 + pages.length * 3;
    const kids = [];
    for (let i = 0; i < pages.length; i++) kids.push(`${3 + i * 3} 0 R`);

    startObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    startObj(2);
    pushStr(`<< /Type /Pages /Kids [ ${kids.join(' ')} ] /Count ${pages.length} >>\nendobj\n`);

    pages.forEach((p, idx) => {
      const pageObj = 3 + idx * 3;
      const imgObj = pageObj + 1;
      const contentObj = pageObj + 2;
      const imName = `/Im${idx}`;
      const cs = p.gray ? '/DeviceGray' : '/DeviceRGB';

      startObj(pageObj);
      pushStr(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.pageW.toFixed(2)} ${p.pageH.toFixed(2)}] ` +
        `/Resources << /XObject << ${imName} ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`
      );

      startObj(imgObj);
      pushStr(
        `<< /Type /XObject /Subtype /Image /Width ${p.imgW} /Height ${p.imgH} ` +
        `/ColorSpace ${cs} /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`
      );
      pushBytes(p.bytes);
      pushStr('\nendstream\nendobj\n');

      const streamStr = `q ${p.drawW.toFixed(2)} 0 0 ${p.drawH.toFixed(2)} ${p.drawX.toFixed(2)} ${p.drawY.toFixed(2)} cm ${imName} Do Q`;
      const streamBytes = enc.encode(streamStr);
      startObj(contentObj);
      pushStr(`<< /Length ${streamBytes.length} >>\nstream\n`);
      pushBytes(streamBytes);
      pushStr('\nendstream\nendobj\n');
    });

    const xrefPos = offset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

    return new Blob(parts, { type: 'application/pdf' });
  }

  async function renderPdfPageJpeg(img, maxDim, quality, grayscale) {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    if (grayscale) {
      const id = ctx.getImageData(0, 0, w, h);
      const d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
        d[i] = g; d[i + 1] = g; d[i + 2] = g;
      }
      ctx.putImageData(id, 0, 0);
    }
    const blob = await canvasToJpegBlob(c, quality);
    const bytes = new Uint8Array(await blob.arrayBuffer());
    return { bytes, w, h };
  }

  async function generateTargetPdf() {
    const targetKb = parseInt($('pdfTargetKb').value, 10) || 200;
    const targetBytes = targetKb * 1024;
    const pageMode = $('pdfPageSize').value;
    const margin = parseFloat($('pdfMargin').value) || 0;
    const grayscale = $('pdfGray').checked;

    const attempts = [
      { maxDim: 1600, q: 0.82 },
      { maxDim: 1400, q: 0.72 },
      { maxDim: 1200, q: 0.62 },
      { maxDim: 1050, q: 0.50 },
      { maxDim: 900, q: 0.42 },
      { maxDim: 800, q: 0.34 },
      { maxDim: 680, q: 0.28 },
      { maxDim: 560, q: 0.22 }
    ];

    let bestBlob = null;
    for (const att of attempts) {
      const pages = [];
      for (const item of pdfState.items) {
        const encoded = await renderPdfPageJpeg(item.img, att.maxDim, att.q, grayscale);
        let pageW, pageH, drawW, drawH, drawX, drawY;
        if (pageMode === 'fit') {
          pageW = encoded.w * 0.75 + margin * 2;
          pageH = encoded.h * 0.75 + margin * 2;
          drawW = encoded.w * 0.75;
          drawH = encoded.h * 0.75;
          drawX = margin;
          drawY = margin;
        } else {
          // A4 Portrait or Landscape automatically
          const landscape = encoded.w > encoded.h;
          pageW = landscape ? 841.89 : 595.28;
          pageH = landscape ? 595.28 : 841.89;
          const availW = pageW - margin * 2;
          const availH = pageH - margin * 2;
          const sc = Math.min(availW / encoded.w, availH / encoded.h);
          drawW = encoded.w * sc;
          drawH = encoded.h * sc;
          drawX = (pageW - drawW) / 2;
          drawY = (pageH - drawH) / 2;
        }
        pages.push({
          bytes: encoded.bytes,
          imgW: encoded.w,
          imgH: encoded.h,
          pageW, pageH, drawX, drawY, drawW, drawH,
          gray: false // canvas exports RGB JPEG always
        });
      }
      bestBlob = buildPdfFromJpegs(pages);
      if (bestBlob.size <= targetBytes) break;
    }
    return bestBlob;
  }

  function renderPdfList() {
    const list = $('pdfList');
    list.innerHTML = '';
    const totalOrig = pdfState.items.reduce((s, it) => s + it.size, 0);
    $('pdfPages').textContent = pdfState.items.length;
    $('pdfOrigSize').textContent = pdfState.items.length ? formatKB(totalOrig) : '—';
    $('pdfBuildBtn').disabled = pdfState.items.length === 0;
    $('pdfClearBtn').classList.toggle('hidden', pdfState.items.length === 0);

    if (!pdfState.items.length) {
      $('pdfOutSize').textContent = '—';
      $('pdfStatus').className = 'status-badge neutral';
      $('pdfStatus').textContent = t('waiting');
      return;
    }

    $('pdfStatus').className = 'status-badge ok';
    $('pdfStatus').textContent = t('ready');

    pdfState.items.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'pdf-item';
      row.innerHTML = `
        <img class="pdf-thumb" src="${item.thumbUrl}" alt="${item.name}" />
        <div class="pdf-meta">
          <div class="pdf-name">${idx + 1}. ${item.name}</div>
          <div class="pdf-sub">${item.img.width}×${item.img.height} · ${formatKB(item.size)}</div>
        </div>
        <div class="pdf-actions">
          <button class="mini-btn" type="button" title="Move up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button class="mini-btn" type="button" title="Move down" ${idx === pdfState.items.length - 1 ? 'disabled' : ''}>↓</button>
          <button class="mini-btn danger" type="button" title="Remove">×</button>
        </div>
      `;
      const [upBtn, dnBtn, rmBtn] = row.querySelectorAll('button');
      upBtn.addEventListener('click', () => {
        if (idx > 0) {
          [pdfState.items[idx - 1], pdfState.items[idx]] = [pdfState.items[idx], pdfState.items[idx - 1]];
          renderPdfList();
        }
      });
      dnBtn.addEventListener('click', () => {
        if (idx < pdfState.items.length - 1) {
          [pdfState.items[idx + 1], pdfState.items[idx]] = [pdfState.items[idx], pdfState.items[idx + 1]];
          renderPdfList();
        }
      });
      rmBtn.addEventListener('click', () => {
        URL.revokeObjectURL(item.thumbUrl);
        pdfState.items.splice(idx, 1);
        renderPdfList();
      });
      list.appendChild(row);
    });
  }

  attachDropzone('pdfDropzone', 'pdfInput', async (files) => {
    for (const f of files) {
      if (!f.type.startsWith('image/')) continue;
      const img = await loadImageFromFile(f);
      const thumbUrl = URL.createObjectURL(f);
      pdfState.items.push({ name: f.name, size: f.size, img, thumbUrl });
    }
    renderPdfList();
  });

  $('pdfClearBtn').addEventListener('click', () => {
    pdfState.items.forEach((it) => URL.revokeObjectURL(it.thumbUrl));
    pdfState.items = [];
    renderPdfList();
  });

  $('pdfBuildBtn').addEventListener('click', async () => {
    if (!pdfState.items.length) {
      showToast(t('toastNeedImg'));
      return;
    }
    const btn = $('pdfBuildBtn');
    btn.disabled = true;
    try {
      const pdfBlob = await generateTargetPdf();
      $('pdfOutSize').textContent = formatKB(pdfBlob.size);
      const targetKb = parseInt($('pdfTargetKb').value, 10) || 200;
      const status = $('pdfStatus');
      if (pdfBlob.size <= targetKb * 1024) {
        status.className = 'status-badge ok';
        status.textContent = `✓ ${t('statusOk')}`;
      } else {
        status.className = 'status-badge warn';
        status.textContent = t('statusOver');
      }
      const rawName = ($('pdfFileName').value || 'FormReady_Documents').trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
      triggerDownload(pdfBlob, `${rawName}.pdf`);
    } finally {
      btn.disabled = false;
    }
  });

  /* ---------- 4. EXACT AGE CALCULATOR ---------- */
  function toIsoDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function updateAge() {
    const dobVal = $('ageDob').value;
    const asOnVal = $('ageAsOn').value;
    if (!dobVal || !asOnVal) return;

    const dob = new Date(`${dobVal}T00:00:00`);
    const ref = new Date(`${asOnVal}T00:00:00`);
    if (ref < dob) {
      $('ageYears').textContent = '—';
      $('ageMonths').textContent = '—';
      $('ageDays').textContent = '—';
      $('ageSummary').textContent = lang === 'hi' ? 'कटऑफ तारीख जन्म तिथि के बाद होनी चाहिए।' : 'Cutoff date must be after Date of Birth.';
      $('ageEligBox').className = 'elig-box err';
      $('ageEligBox').textContent = lang === 'hi' ? 'अमान्य तारीख' : 'Invalid date range';
      return;
    }

    let y = ref.getFullYear() - dob.getFullYear();
    let m = ref.getMonth() - dob.getMonth();
    let d = ref.getDate() - dob.getDate();

    if (d < 0) {
      m -= 1;
      const prevMonthDays = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      d += prevMonthDays;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }

    const totalDays = Math.round((ref - dob) / 86400000);
    const totalMonths = y * 12 + m;

    // Next birthday from cutoff
    let nextB = new Date(ref.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextB < ref) nextB = new Date(ref.getFullYear() + 1, dob.getMonth(), dob.getDate());
    const daysToBday = Math.round((nextB - ref) / 86400000);

    $('ageYears').textContent = y;
    $('ageMonths').textContent = m;
    $('ageDays').textContent = d;
    $('ageTotMonths').textContent = totalMonths.toLocaleString();
    $('ageTotDays').textContent = totalDays.toLocaleString();
    $('ageNextBday').textContent = daysToBday === 0 ? (lang === 'hi' ? 'आज!' : 'Today!') : `${daysToBday}d`;

    const bornDay = dob.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { weekday: 'long' });
    $('ageSummary').textContent = lang === 'hi'
      ? `जन्म दिन: ${bornDay}`
      : `Born on a ${bornDay}`;

    // Eligibility check
    const minAge = parseInt($('ageMin').value, 10) || 18;
    const baseMax = parseInt($('ageMax').value, 10) || 27;
    const relax = parseInt($('ageCategory').value, 10) || 0;
    const effMax = baseMax + relax;

    const minDate = new Date(dob.getFullYear() + minAge, dob.getMonth(), dob.getDate());
    const maxDate = new Date(dob.getFullYear() + effMax, dob.getMonth(), dob.getDate());
    const box = $('ageEligBox');

    if (ref < minDate) {
      box.className = 'elig-box err';
      const diff = Math.ceil((minDate - ref) / 86400000);
      box.textContent = lang === 'hi'
        ? `पात्र नहीं — न्यूनतम उम्र (${minAge} वर्ष) से ${diff} दिन कम`
        : `Not Eligible — under ${minAge} yrs by ${diff} days`;
    } else if (ref > maxDate) {
      box.className = 'elig-box err';
      const diff = Math.ceil((ref - maxDate) / 86400000);
      box.textContent = lang === 'hi'
        ? `पात्र नहीं — अधिकतम उम्र (${effMax} वर्ष छूट सहित) से ${diff} दिन ज़्यादा`
        : `Not Eligible — over ${effMax} yrs (with relaxation) by ${diff} days`;
    } else {
      box.className = 'elig-box ok';
      box.textContent = lang === 'hi'
        ? `✓ पात्र हैं! (उम्र सीमा: ${minAge}–${effMax} वर्ष)`
        : `✓ Eligible! (Age limit: ${minAge}–${effMax} yrs)`;
    }
  }

  $('ageAsOn').value = toIsoDate(new Date());
  ['ageDob', 'ageAsOn', 'ageMin', 'ageMax', 'ageCategory'].forEach((id) => {
    $(id).addEventListener('input', updateAge);
    $(id).addEventListener('change', updateAge);
  });
  document.querySelectorAll('.cutoff-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $('ageAsOn').value = chip.dataset.date === 'today' ? toIsoDate(new Date()) : chip.dataset.date;
      updateAge();
    });
  });
  $('copyAgeBtn').addEventListener('click', async () => {
    const txt = `Exact Age as on ${$('ageAsOn').value}: ${$('ageYears').textContent} Years, ${$('ageMonths').textContent} Months, ${$('ageDays').textContent} Days (DOB: ${$('ageDob').value}) — ${$('ageEligBox').textContent}`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast(t('toastCopied'));
    } catch {
      showToast(txt);
    }
  });

  /* ---------- 5. PERSISTENT DOCUMENT CHECKLIST ---------- */
  function loadChecklistState() {
    try {
      return JSON.parse(localStorage.getItem('fr_checklist') || '{}');
    } catch {
      return {};
    }
  }

  function renderChecklist() {
    const state = loadChecklistState();
    const wrap = $('checklistItems');
    wrap.innerHTML = '';
    let done = 0;

    CHECKLIST_DEF.forEach((item) => {
      const checked = Boolean(state[item.id]);
      if (checked) done++;
      const row = document.createElement('label');
      row.className = `check-row${checked ? ' checked' : ''}`;
      row.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''} />
        <div class="check-copy">
          <div class="check-title">${lang === 'hi' ? item.hi : item.en}</div>
          <div class="check-hint">${lang === 'hi' ? item.hintHi : item.hintEn}</div>
        </div>
      `;
      row.querySelector('input').addEventListener('change', (e) => {
        const s = loadChecklistState();
        s[item.id] = e.target.checked;
        localStorage.setItem('fr_checklist', JSON.stringify(s));
        renderChecklist();
      });
      wrap.appendChild(row);
    });

    const pct = Math.round((done / CHECKLIST_DEF.length) * 100);
    $('checkProgressFill').style.width = `${pct}%`;
    $('checkProgressLabel').textContent = lang === 'hi'
      ? `${done} / ${CHECKLIST_DEF.length} तैयार (${pct}%)`
      : `${done} / ${CHECKLIST_DEF.length} Ready (${pct}%)`;
  }

  $('checkResetBtn').addEventListener('click', () => {
    localStorage.removeItem('fr_checklist');
    renderChecklist();
  });

  /* ---------- Boot ---------- */
  renderPhotoPresets();
  renderSignPresets();
  renderPdfList();
  applyLang();

  const initialTab = location.hash.replace('#', '');
  if (['photo', 'sign', 'pdf', 'age', 'checklist'].includes(initialTab)) {
    switchTab(initialTab);
  }
})();
