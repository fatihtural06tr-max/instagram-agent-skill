// Shared Playwright helpers for KUZGUN local/live testing.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const LOCAL = 'http://127.0.0.1:8080';
const OUT = '/tmp/claude-0/s/548419127919/scratchpad/shots/';
fs.mkdirSync(OUT, { recursive: true });

async function launch() {
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  return chromium.launch({ proxy: proxy ? { server: proxy, bypass: '127.0.0.1,localhost' } : undefined });
}

// Mobile widths are emulated as touch devices so hover/tap logic and
// overlay scrollbars behave like a phone.
async function context(browser, width, height = 844) {
  const mobile = width < 768;
  return browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: 'tr-TR',
    timezoneId: 'Europe/Istanbul',
    userAgent: mobile
      ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
      : undefined,
  });
}

function collect(page, bucket, label) {
  page.on('pageerror', (e) => bucket.push(`[${label}] pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') bucket.push(`[${label}] console.error: ${m.text().slice(0, 300)}`);
  });
}

async function login(page, user = 'admin', pass = process.env.KZ_TEST_PASS || '') { // yerel test kurulumunun parolasi ortam degiskeninden
  await page.goto(LOCAL + '/', { waitUntil: 'networkidle' });
  const status = await page.evaluate(async ([u, p]) => {
    const r = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': app.session.csrfToken },
      body: JSON.stringify({ identification: u, password: p, remember: true }),
    });
    return r.status;
  }, [user, pass]);
  if (status !== 200) throw new Error('login failed ' + status);
}

async function settle(page, ms = 600) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name, full = false) {
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: full });
}

async function overflowX(page) {
  return page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width && r.right > w + 1 && getComputedStyle(el).position !== 'fixed') {
        // skip elements inside horizontally scrollable containers
        let p = el.parentElement, scroller = false;
        while (p) {
          const ov = getComputedStyle(p).overflowX;
          if (ov === 'auto' || ov === 'scroll' || ov === 'hidden') { scroller = true; break; }
          p = p.parentElement;
        }
        if (!scroller) offenders.push((el.className && el.className.toString ? el.className.toString() : el.tagName).slice(0, 60) + ' r=' + Math.round(r.right));
      }
    }
    return { docW: document.documentElement.scrollWidth, clientW: w, offenders: offenders.slice(0, 8) };
  });
}

module.exports = { launch, context, collect, login, settle, shot, overflowX, LOCAL, OUT, devices };
