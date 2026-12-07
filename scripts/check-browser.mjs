import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const dir = resolve(process.env.PORTFOLIO_DIST || 'dist');
const evidence = process.env.PORTFOLIO_EVIDENCE;
const baseline = process.argv.includes('--baseline');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = resolve(dir, '.' + path.slice('/home'.length) + (path.endsWith('/') ? 'index.html' : ''));
  if (!path.startsWith('/home/') || !file.startsWith(dir + sep)) return res.writeHead(404).end();
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }).end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const url = `http://127.0.0.1:${server.address().port}/home/`;
const browser = await chromium.launch();
try {
  if (evidence) await mkdir(evidence, { recursive: true });
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const session = await page.context().newCDPSession(page);
    let bytes = 0, requests = 0;
    await session.send('Network.enable');
    session.on('Network.loadingFinished', e => bytes += e.encodedDataLength);
    session.on('Network.requestWillBeSent', () => requests++);
    await page.addInitScript(() => new PerformanceObserver(list => {
      window.lastPaint = list.getEntries().at(-1).startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true }));
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    runs.push({ bytes, requests, lcpMs: await page.evaluate(() => window.lastPaint) });
    if (evidence && i === 0) {
      await page.screenshot({ path: resolve(evidence, 'desktop.png') });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: resolve(evidence, 'mobile.png'), fullPage: true });
    }
    await page.close();
  }
  console.log('Chromium', browser.version(), 'cold loads, uncompressed localhost, no throttling', runs);
  if (!baseline) await verify();
} finally {
  await browser.close();
  server.close();
}

async function verify() {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400 || !r.url().startsWith(url)) errors.push(r.url()); });
  await page.goto(url);
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  await staticPage.goto(url + '#work');
  assert.equal(await staticPage.locator('details').count(), 5);
  await staticPage.locator('summary').first().click();
  assert.equal(await staticPage.locator('details[open] dd').count(), 5);
  assert.equal(await staticPage.locator('#language').isVisible(), false);
  assert.equal(await staticPage.locator('#reveal-email').isVisible(), false);
  assert.ok(await staticPage.locator('#contact a').first().isVisible());
  await staticPage.close();
  const toggle = page.locator('#language');
  for (const language of ['en','pt-BR']) {
    assert.equal(await page.locator('html').getAttribute('lang'), language);
    for (const width of [320,390,768,1024,1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width} in ${language}`);
      assert.deepEqual(await page.locator('#work .projects:first-of-type h3').allTextContents(), ['Enterprise RAG', 'Agent Firewall', 'PIX Collector']);
      assert.deepEqual(await page.locator('.additional h3').allTextContents(), ['ProofPilot', 'LLM Evaluation Platform']);
      assert.equal(await page.locator('#project-llm-evaluation-platform a[href="https://github.com/fsoaz/llm-observability"]').count(), 1);
      const violations = (await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()).violations;
      assert.deepEqual(violations.map(v => [v.id,v.nodes.map(n=>n.target)]), []);
    }
    const pix = page.locator('#project-pix-collector');
    const pixUrl = 'https://github.com/fsoaz/pix-collector';
    const repository = pix.getByRole('link', {
      name: language === 'en' ? 'GitHub repository — PIX Collector' : 'Repositório no GitHub — PIX Collector',
      exact: true,
    });
    assert.ok(await repository.isVisible());
    assert.equal(await repository.getAttribute('href'), pixUrl);
    const evidence = pix.getByRole('link', {
      name: language === 'en' ? /Validation evidence/ : /Evidências de validação/,
    });
    assert.equal(await evidence.isVisible(), false);
    await pix.locator('summary').click();
    assert.ok(await evidence.isVisible());
    assert.equal(await evidence.getAttribute('href'), pixUrl + '/blob/main/docs/execution/test_evidence.md');
    await pix.locator('summary').click();
    await page.setViewportSize({ width: 320, height: 900 });
    await page.locator('html').evaluate(el => el.style.fontSize = '200%');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), '200% text overflow');
    await page.locator('html').evaluate(el => el.style.removeProperty('font-size'));
    for (const id of ['work','expertise','about','contact']) {
      await page.goto('about:blank');
      await page.goto(url + '#' + id);
      await page.waitForFunction(id => {
        const rect = document.getElementById(id).getBoundingClientRect();
        return rect.top < innerHeight && rect.bottom > 0;
      }, id, { timeout: 3000 });
    }
    await toggle.click();
  }
  await page.goto(url);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'), '#main');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
  const summaries = page.locator('summary');
  for (const i of [0,3]) { await summaries.nth(i).focus(); await page.keyboard.press('Enter'); }
  await page.locator('#reveal-email').focus();
  await page.keyboard.press('Enter');
  assert.match(await page.locator(':focus').getAttribute('href'), /^mailto:/);
  await page.locator('#project-agent-firewall').evaluate(el => el.scrollIntoView());
  const fragment = new URL(page.url()).hash;
  for (const lang of ['pt-BR','en','pt-BR']) {
    await toggle.evaluate(el => el.click());
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    assert.equal(new URL(page.url()).hash, fragment);
    assert.equal(await page.locator('details[open]').count(), 2);
    assert.equal(await page.locator('a[href^="mailto:"]').count(), 1);
    assert.equal(await page.locator(':focus').getAttribute('id'), 'language');
    assert.ok(Math.abs(await page.locator('#project-agent-firewall').evaluate(el=>el.getBoundingClientRect().top)) < 2);
  }
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('lang'), 'pt-BR');
  assert.match(await page.title(), /Desenvolvedor/);
  assert.match(await page.locator('meta[name="description"]').getAttribute('content'), /Desenvolvo/);
  assert.equal(await page.locator('details[open]').count(), 0);
  assert.equal(await page.locator('#reveal-email').count(), 1);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Browser acceptance checks passed.');
}
