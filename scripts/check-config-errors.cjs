/* eslint-disable no-console */
const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const url = process.env.URL || process.argv[2] || 'http://localhost:5174/configuracion';
  console.log('Abriendo (headless):', url);

  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();

  const logs = [];
  page.on('console', (msg) => {
    const text = msg.text();
    logs.push({ type: 'console', level: msg.type(), text });
    console.log('[console]', msg.type(), text);
  });

  page.on('pageerror', (err) => {
    logs.push({ type: 'pageerror', message: err.message, stack: err.stack });
    console.error('[pageerror]', err.message);
  });

  page.on('requestfailed', (req) => {
    logs.push({ type: 'requestfailed', url: req.url(), status: req.failure()?.errorText });
    console.warn('[requestfailed]', req.url(), req.failure() && req.failure().errorText);
  });

  // retry navigation a few times in case the dev server is still starting
  const maxRetries = 6;
  let lastErr = null;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 8000 });
      lastErr = null;
      break;
    } catch (e) {
      lastErr = e;
      console.warn(`Intento ${attempt} falló: ${e.message}`);
      // small delay before reintentar
      await new Promise((res) => setTimeout(res, 1000));
    }
  }
  if (lastErr) {
    console.error('Error opening page después de reintentos:', lastErr.message);
    logs.push({ type: 'navigationError', message: String(lastErr.message) });
  }

  // Wait a short while for runtime errors to surface
  await new Promise((res) => setTimeout(res, 2000));

  const out = { url, timestamp: new Date().toISOString(), logs };
  fs.writeFileSync('scripts/config-errors.json', JSON.stringify(out, null, 2));
  console.log('Reporte guardado en scripts/config-errors.json. Entradas:', logs.length);

  await browser.close();
})();
