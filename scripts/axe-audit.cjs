/* eslint-disable no-console */
const puppeteer = require('puppeteer');
const fs = require('fs');
const { AxePuppeteer } = require('axe-puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const url = 'http://localhost:5173/';

  console.log('Abriendo', url);
  await page.goto(url, { waitUntil: 'networkidle2' });

  const results = await new AxePuppeteer(page).analyze();

  const out = {
    url,
    timestamp: new Date().toISOString(),
    violations: results.violations,
  };

  fs.writeFileSync('axe-report.json', JSON.stringify(out, null, 2));
  console.log('Reporte guardado en axe-report.json - violaciones:', results.violations.length);

  await browser.close();
})();
