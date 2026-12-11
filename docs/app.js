(() => {
  const CHECKOUT_LINKS = {
    topmate: 'https://topmate.io/companylimited',
    supportEmail: 'corplimitedai@gmail.com'
  };

  // 1. Dark / Light iOS Appearance Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const metaTheme = document.getElementById('metaThemeColor');

  function applyTheme(mode) {
    root.setAttribute('data-theme', mode);
    try { localStorage.setItem('scorpio_web_theme', mode); } catch (_) {}
    if (metaTheme) metaTheme.setAttribute('content', mode === 'light' ? '#F2F4F8' : '#050916');
    if (themeIcon) {
      themeIcon.innerHTML = mode === 'light'
        ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
        : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
    }
  }

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('scorpio_web_theme') ||
      (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  } catch (_) {}
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(next === 'light' ? 'Daylight Silver Appearance' : 'iOS Obsidian Dark Appearance');
    });
  }

  // 1b. Mobile Navigation Drawer Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuIcon = document.getElementById('mobileMenuIcon');
  const mobileMenuSheet = document.getElementById('mobileMenuSheet');
  const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
  let mobileMenuOpen = false;

  function setMobileMenu(open) {
    mobileMenuOpen = open;
    if (mobileMenuSheet) mobileMenuSheet.classList.toggle('open', open);
    if (mobileMenuBackdrop) mobileMenuBackdrop.classList.toggle('open', open);
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (mobileMenuIcon) {
      mobileMenuIcon.innerHTML = open
        ? '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>'
        : '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>';
    }
  }

  if (mobileMenuBtn && mobileMenuSheet && mobileMenuBackdrop) {
    mobileMenuBtn.addEventListener('click', () => setMobileMenu(!mobileMenuOpen));
    mobileMenuBackdrop.addEventListener('click', () => setMobileMenu(false));
    mobileMenuSheet.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenu(false);
    });
  }

  // 1c. Mobile Sticky Bottom Bar (appears once scrolled past Hero CTAs)
  const heroCta = document.getElementById('heroCta');
  const mobileStickyBar = document.getElementById('mobileStickyBar');
  if ('IntersectionObserver' in window && heroCta && mobileStickyBar) {
    const observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      mobileStickyBar.classList.toggle('visible', !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }, { threshold: 0.1 });
    observer.observe(heroCta);
  }

  // 2. Dynamic Island Toast
  const toastEl = document.getElementById('islandToast');
  const toastText = document.getElementById('islandToastText');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastText) return;
    toastText.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  // 3. Pro Checkout Toast + Support Email Helper
  const buyTopmateBtn = document.getElementById('buyTopmateBtn');
  if (buyTopmateBtn) {
    buyTopmateBtn.addEventListener('click', () => {
      showToast('Opening Topmate secure checkout…');
    });
  }

  const requestQrEmailBtn = document.getElementById('requestQrEmailBtn');
  if (requestQrEmailBtn) {
    requestQrEmailBtn.addEventListener('click', () => {
      const subject = encodeURIComponent('ScorpioLauncher Pro APK — Support / Custom Request');
      const body = encodeURIComponent(
        'Hi ScorpioLauncher Team,\n\n' +
        'I have a question about ScorpioLauncher Pro APK.\n' +
        'My Car / Head Unit Model: \n'
      );
      showToast('Opening email to ' + CHECKOUT_LINKS.supportEmail);
      window.location.href = 'mailto:' + CHECKOUT_LINKS.supportEmail + '?subject=' + subject + '&body=' + body;
    });
  }

  // 4. Load live release.json metadata
  let apkRelativePath = 'downloads/ScorpioLauncher-v1.0.0.apk';
  let apkFileName = 'ScorpioLauncher-v1.0.0.apk';

  fetch('release.json', { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (!data) return;
      const versionLabel = 'v' + (data.versionName || '1.0.0');
      apkRelativePath = data.apkPath || apkRelativePath;
      apkFileName = data.apkFileName || apkFileName;
      document.querySelectorAll('.js-version-label').forEach(el => { el.textContent = versionLabel; });
      document.querySelectorAll('.js-size-label').forEach(el => { el.textContent = data.sizeLabel || '2.64 MB'; });
      document.querySelectorAll('.js-pkg-label').forEach(el => { el.textContent = data.packageName || 'com.scorpio.launcher'; });
      document.querySelectorAll('.js-pro-pkg-label').forEach(el => { el.textContent = data.proPackageName || 'com.scorpio.launcher.pro'; });
      document.querySelectorAll('.js-android-label').forEach(el => { el.textContent = (data.minAndroid || 'Android 7.0+') + ' (API ' + (data.minSdk || 24) + ')'; });
      document.querySelectorAll('.js-apk-link').forEach(el => {
        el.setAttribute('href', apkRelativePath);
        el.setAttribute('download', apkFileName);
      });
    })
    .catch(() => {});

  // 5. Copy Direct Download Link for Car Head Unit
  const copyLinkBtn = document.getElementById('copyLinkBtn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      const fullUrl = new URL(apkRelativePath, window.location.href).href;
      try {
        await navigator.clipboard.writeText(fullUrl);
        showToast('APK link copied — paste in your car browser!');
      } catch (_) {
        showToast('APK URL: ' + apkFileName);
      }
    });
  }

  // 6. Copy Contact Email
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = CHECKOUT_LINKS.supportEmail;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied: ' + email);
      } catch (_) {
        showToast(email);
      }
    });
  }

  // 7. Reload Preview iframe
  const previewFrame = document.getElementById('previewFrame');
  const reloadPreviewBtn = document.getElementById('reloadPreviewBtn');
  if (previewFrame && reloadPreviewBtn) {
    reloadPreviewBtn.addEventListener('click', () => {
      previewFrame.src = 'preview.html?embed=1&t=' + Date.now();
      showToast('Dashboard simulator reset');
    });
  }

  // 8. Interactive Dial Card Selection
  const dialCards = document.querySelectorAll('.dial-card');
  dialCards.forEach(card => {
    card.addEventListener('click', () => {
      dialCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      showToast('Dial Preview: ' + card.querySelector('h3').textContent);
    });
  });

  // 9. Live Real-Time Pure-Analog Apple Watch Canvas Renderer (3 Dials)
  const watchConfigs = [
    { id: 'watchMeridian', style: 'meridian' },
    { id: 'watchChrono', style: 'chrono' },
    { id: 'watchMinimal', style: 'minimal' }
  ];

  const daysShort = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  function drawAnalogWatch(canvas, style, now) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.44;
    const isLight = root.getAttribute('data-theme') === 'light';

    ctx.clearRect(0, 0, w, h);

    const halo = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.12);
    halo.addColorStop(0, isLight ? 'rgba(10, 132, 255, 0.14)' : 'rgba(10, 132, 255, 0.24)');
    halo.addColorStop(1, 'rgba(10, 132, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.12, 0, Math.PI * 2);
    ctx.fill();

    const bezelGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
    if (isLight) {
      bezelGrad.addColorStop(0, '#FFFFFF');
      bezelGrad.addColorStop(0.5, '#C4CDD9');
      bezelGrad.addColorStop(1, '#8D99AE');
    } else {
      bezelGrad.addColorStop(0, '#6B7792');
      bezelGrad.addColorStop(0.45, '#2A334A');
      bezelGrad.addColorStop(1, '#101522');
    }
    ctx.save();
    ctx.shadowColor = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = bezelGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const dialR = R * 0.94;
    const dialGrad = ctx.createRadialGradient(cx - dialR * 0.2, cy - dialR * 0.24, dialR * 0.08, cx, cy, dialR);
    if (style === 'chrono') {
      dialGrad.addColorStop(0, '#1B2542');
      dialGrad.addColorStop(0.65, '#0D1324');
      dialGrad.addColorStop(1, '#060912');
    } else if (style === 'minimal') {
      dialGrad.addColorStop(0, '#162038');
      dialGrad.addColorStop(0.7, '#0B101D');
      dialGrad.addColorStop(1, '#050810');
    } else {
      dialGrad.addColorStop(0, '#1C2640');
      dialGrad.addColorStop(0.62, '#0E1426');
      dialGrad.addColorStop(1, '#070A14');
    }
    ctx.fillStyle = dialGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, dialR - 1, 0, Math.PI * 2);
    ctx.stroke();

    const hours = now.getHours();
    const mins = now.getMinutes();
    const secs = now.getSeconds() + now.getMilliseconds() / 1000;

    if (style === 'minimal') {
      ctx.strokeStyle = 'rgba(100, 210, 255, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, dialR * 0.89, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        const inner = dialR * (i % 3 === 0 ? 0.69 : 0.76);
        const outer = dialR * 0.86;
        ctx.strokeStyle = i % 3 === 0 ? '#FFFFFF' : 'rgba(235, 240, 255, 0.56)';
        ctx.lineWidth = i % 3 === 0 ? 5.2 : 2.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
        ctx.stroke();
      }
    } else {
      for (let i = 0; i < 60; i++) {
        const a = (i * 6 - 90) * Math.PI / 180;
        const isHour = i % 5 === 0;
        if (style === 'meridian' && i === 15) continue;
        const inner = dialR * (isHour ? 0.77 : 0.85);
        const outer = dialR * 0.90;
        ctx.strokeStyle = isHour ? '#F5F7FF' : 'rgba(220, 230, 255, 0.34)';
        ctx.lineWidth = isHour ? (i % 15 === 0 ? 5.5 : 3.8) : 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(225, 234, 255, 0.66)';
    ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCORPIO-N', cx, cy - dialR * 0.36);

    const dateX = cx + dialR * 0.48;
    const dateY = cy;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(dateX - 24, dateY - 17, 48, 34, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF6B00';
    ctx.font = '700 10px -apple-system, sans-serif';
    ctx.fillText(daysShort[now.getDay()], dateX, dateY - 6);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 15px -apple-system, sans-serif';
    ctx.fillText(String(now.getDate()), dateX, dateY + 7);

    if (style === 'meridian' || style === 'chrono') {
      const subY = cy + dialR * 0.42;
      const subR = dialR * 0.21;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, subY, subR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const subAngle = (secs * 6 - 90) * Math.PI / 180;
      ctx.strokeStyle = '#FF6B00';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, subY);
      ctx.lineTo(cx + Math.cos(subAngle) * (subR * 0.78), subY + Math.sin(subAngle) * (subR * 0.78));
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, subY, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    if (style === 'chrono') {
      const subX = cx - dialR * 0.43;
      const subR = dialR * 0.20;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.strokeStyle = 'rgba(100, 210, 255, 0.26)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(subX, cy, subR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const h24Angle = (((hours + mins / 60) / 24) * 360 - 90) * Math.PI / 180;
      ctx.strokeStyle = '#64D2FF';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(subX, cy);
      ctx.lineTo(subX + Math.cos(h24Angle) * (subR * 0.74), cy + Math.sin(h24Angle) * (subR * 0.74));
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(subX, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    const hourAngle = (((hours % 12) + mins / 60) * 30 - 90) * Math.PI / 180;
    drawTaperedHand(ctx, cx, cy, hourAngle, dialR * 0.52, 10, '#FFFFFF', '#0A84FF');

    const minAngle = ((mins + secs / 60) * 6 - 90) * Math.PI / 180;
    drawTaperedHand(ctx, cx, cy, minAngle, dialR * 0.76, 7.5, '#F5F7FF', '#64D2FF');

    const secAngle = (secs * 6 - 90) * Math.PI / 180;
    ctx.save();
    ctx.strokeStyle = '#FF6B00';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 107, 0, 0.45)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(secAngle) * (dialR * 0.22), cy - Math.sin(secAngle) * (dialR * 0.22));
    ctx.lineTo(cx + Math.cos(secAngle) * (dialR * 0.84), cy + Math.sin(secAngle) * (dialR * 0.84));
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 7.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF6B00';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#090D18';
    ctx.beginPath();
    ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
    ctx.clip();
    const sheen = ctx.createLinearGradient(cx - dialR, cy - dialR, cx + dialR * 0.35, cy + dialR * 0.35);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    sheen.addColorStop(0.45, 'rgba(255, 255, 255, 0.03)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.ellipse(cx - dialR * 0.18, cy - dialR * 0.36, dialR * 0.96, dialR * 0.62, -0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTaperedHand(ctx, cx, cy, angle, length, width, fill, coreColor) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-14, -width * 0.36);
    ctx.lineTo(length * 0.84, -width * 0.5);
    ctx.lineTo(length, 0);
    ctx.lineTo(length * 0.84, width * 0.5);
    ctx.lineTo(-14, width * 0.36);
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = coreColor;
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.roundRect(10, -width * 0.18, length * 0.68, width * 0.36, 4);
    ctx.fill();
    ctx.restore();
  }

  const canvases = watchConfigs.map(cfg => ({
    el: document.getElementById(cfg.id),
    style: cfg.style
  }));

  function tickWatches() {
    const now = new Date();
    for (const item of canvases) {
      if (item.el) drawAnalogWatch(item.el, item.style, now);
    }
    requestAnimationFrame(tickWatches);
  }
  requestAnimationFrame(tickWatches);
})();
