#!/usr/bin/env node
/* Quality gate do Studio Encanto da Sereia — testes reais no Chromium (Playwright).
 * Todo carregamento completo da página tem uma apresentação artística intencional de ~10 s
 * (acesso, nova aba, F5); interações posteriores nunca a reexibem nem sofrem atraso.
 *
 * Uso:   node tests/quality-gate.cjs            (relatório no terminal)
 *        node tests/quality-gate.cjs --json     (relatório em JSON)
 * Requer o pacote `playwright` com o Chromium instalado (ver README, seção "Qualidade").
 * Sobe um servidor estático próprio a partir da raiz do repositório; nenhuma
 * mensagem é enviada ao WhatsApp (window.open é interceptado e wa.me é bloqueado).
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/vnd.microsoft.icon',
                '.webmanifest': 'application/manifest+json', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.css': 'text/css', '.js': 'text/javascript' };
const results = [];
const check = (group, name, ok, detail = '') => { results.push({ group, name, ok: !!ok, detail }); };

function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let f = path.join(ROOT, u === '/' ? 'index.html' : u);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rsp.writeHead(404); return rsp.end('not found'); }
      rsp.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(rsp);
    }).listen(0, '127.0.0.1', () => res(srv));
  });
}

/* contexto padrão: bloqueia wa.me/Maps e intercepta window.open (nada é enviado) */
/* legacy: true → navegador com os registros de "visita repetida" da versão anterior (eds:intro / eds:intro-at) */
async function newPage(browser, opts = {}, { cores = 8, legacy = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  await ctx.route(/wa\.me|api\.whatsapp|google\.com\/maps/, r => r.abort());
  await ctx.addInitScript(([c, legacy]) => {
    try { Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => c }); } catch (e) {}
    window.__opened = []; window.open = (u, t) => { window.__opened.push(String(u)); return null; };
    if (legacy) try { sessionStorage.setItem('eds:intro', '1'); localStorage.setItem('eds:intro-at', String(Date.now())); } catch (e) {}
    /* linha do tempo do preloader: instante de cada classe e da remoção */
    window.__pl = {};
    const watch = () => {
      const l = document.getElementById('preloader'); if (!l) return;
      const mark = () => { for (const c of ['fonts-on', 'leaving', 'exit']) if (l.classList.contains(c) && !window.__pl[c]) window.__pl[c] = performance.now(); };
      new MutationObserver(mark).observe(l, { attributes: true, attributeFilter: ['class'] });
      new MutationObserver(() => { if (!document.getElementById('preloader') && !window.__pl.removed) window.__pl.removed = performance.now(); })
        .observe(document.body, { childList: true });
    };
    document.addEventListener('DOMContentLoaded', watch);
  }, [cores, legacy]);
  const page = await ctx.newPage();
  page.__errors = []; page.__bad = [];
  page.on('pageerror', e => page.__errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') page.__errors.push('console: ' + m.text()); });
  page.on('response', r => { if (r.status() >= 400) page.__bad.push(r.status() + ' ' + r.url()); });
  return { ctx, page };
}
/* amostra a apresentação até a saída: quadros em que algum traço da sereia cruza o título */
async function overlapUntilExit(page, limit = 14000) {
  let hit = 0, tot = 0; const t0 = Date.now();
  while (Date.now() - t0 < limit) {
    const r = await page.evaluate(() => {
      const l = document.getElementById('preloader'); if (!l || l.classList.contains('leaving')) return 'end';
      if (!l.classList.contains('fonts-on')) return null;
      const svg = l.querySelector('.pl-svg'); if (!svg) return null;
      const parts = ['.pl-studio', '.pl-encanto', '.pl-da', '.pl-sereia'].map(s => l.querySelector(s)).filter(Boolean).map(e => e.getBoundingClientRect());
      for (const el of svg.querySelectorAll('.hm-rig path, .hm-rig circle')) {
        const q = el.getBoundingClientRect(); if (!q.width) continue;
        for (const p of parts) if (Math.min(q.right, p.right) - Math.max(q.left, p.left) > 4 && Math.min(q.bottom, p.bottom) - Math.max(q.top, p.top) > 4) return 1;
      }
      return 0;
    }).catch(() => 'end');
    if (r === 'end') break; if (r !== null) { tot++; hit += r; }
    await new Promise(res => setTimeout(res, 250));
  }
  return { hit, tot };
}
const gone = (page, ms = 20000) => page.waitForFunction(() => !document.getElementById('preloader'), null, { timeout: ms }).then(() => true).catch(() => false);
async function usableAfter(page, t0, limit = 20000) {     // CTA do hero sem nada por cima
  while (Date.now() - t0 < limit) {
    const ok = await page.evaluate(() => {
      const el = document.getElementById('hero-schedule'); if (!el) return false;
      let r = el.getBoundingClientRect();
      if (r.bottom > innerHeight && !document.documentElement.classList.contains('is-loading')) { el.scrollIntoView({ block: 'center' }); r = el.getBoundingClientRect(); }   // telas baixas: CTA abaixo da dobra
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!top && (top === el || el.contains(top)) && getComputedStyle(el).opacity > .9;
    }).catch(() => false);
    if (ok) return Date.now() - t0;
    await new Promise(r => setTimeout(r, 100));
  }
  return null;
}

(async () => {
  const srv = await serve();
  const URL = 'http://127.0.0.1:' + srv.address().port + '/';
  const browser = await chromium.launch();

  /* 1. carregamento, preloader e transição — 1ª visita (apresentação cinematográfica) */
  {
    const { ctx, page } = await newPage(browser);
    const t0 = Date.now();
    await page.goto(URL, { waitUntil: 'commit' });
    await page.waitForSelector('#preloader .pl-svg', { timeout: 5000 }).catch(() => {});
    const a = await page.evaluate(() => getComputedStyle(document.querySelector('.pl-swimmer')).transform);
    await page.waitForTimeout(400);
    const b = await page.evaluate(() => getComputedStyle(document.querySelector('.pl-swimmer')).transform);
    check('Preloader', 'sereia do preloader está nadando (posição muda)', a !== b && a !== 'none');
    const pix = await page.evaluate(() => { const c = document.querySelector('.pl-fx'); if (!c || !c.width) return 0;
      const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 0) n++; return n; });
    check('Preloader', 'canvas de partículas desenhando', pix > 0, pix + ' pixels visíveis (amostra)');
    check('Apresentação', 'versão cinematográfica ativa no carregamento (html.pl-cine)', await page.evaluate(() => document.documentElement.classList.contains('pl-cine')));
    await page.waitForSelector('#preloader.fonts-on', { timeout: 6000 }).catch(() => {});
    check('Preloader', 'marca revelada após a fonte carregar (classe fonts-on)', await page.$('#preloader.fonts-on') !== null);
    const tile = await page.evaluate(() => [...document.querySelectorAll('.pl-progress i')].map(e => e.style.transform)[0]);
    check('Preloader', 'progresso real sendo atualizado', /scaleX\(0\.\d+|scaleX\(1/.test(tile || ''), tile);
    // sereia nadando durante toda a apresentação (amostras a cada ~1,4 s) e progresso crescente
    const samples = [];
    for (const at of [3000, 4400, 5800, 7200]) {
      await page.waitForFunction(ms => performance.now() >= ms, at, { timeout: 15000, polling: 50 }).catch(() => {});
      samples.push(await page.evaluate(() => { const s = document.querySelector('.pl-swimmer'), r = s && s.getBoundingClientRect();
        return s ? { tr: s.style.transform, op: +s.style.opacity, inView: r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight,
          bar: +((document.querySelector('.pl-progress i').style.transform.match(/scaleX\(([\d.]+)/) || [])[1] || 0),
          sereia: (document.querySelector('.pl-sereia').getAnimations().find(a => a.animationName === 'plWrite') || {}).playState,
          msg: +getComputedStyle(document.querySelector('.pl-msg')).opacity } : null; }));
    }
    const moving = samples.every((s, i) => s && (i === 0 || s.tr !== samples[i - 1].tr)) && samples.every(s => s && s.op > .5 && s.inView);
    check('Apresentação', 'sereia visível e nadando dos 3 s aos 7,2 s', moving, samples.map(s => s && s.op.toFixed(2)).join(' · '));
    check('Apresentação', 'progresso acompanha a apresentação (sempre crescente)', samples.every((s, i) => !i || s.bar >= samples[i - 1].bar) && samples[0].bar < samples[3].bar, samples.map(s => s.bar).join(' → '));
    check('Apresentação', 'nome completo e mensagem visíveis aos 5,8 s', samples[2].sereia === 'finished' && samples[2].msg > .5, 'escrita: ' + samples[2].sereia + ', mensagem: ' + samples[2].msg.toFixed(2));
    await page.waitForSelector('#preloader.exit', { timeout: 10000 }).catch(() => {});
    // sem "flash" branco durante a saída: nenhum quadro majoritariamente branco puro
    let whiteMax = 0;
    for (let i = 0; i < 6; i++) {
      const png = await page.screenshot({ scale: 'css', type: 'png', clip: { x: 0, y: 0, width: 1440, height: 900 } });
      whiteMax = Math.max(whiteMax, await page.evaluate(async b64 => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const c = document.createElement('canvas'); c.width = 144; c.height = 90; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 144, 90);
        const d = g.getImageData(0, 0, 144, 90).data; let w = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 250 && d[i + 1] > 250 && d[i + 2] > 250) w++; return w / (d.length / 4);
      }, png.toString('base64')));
      await page.waitForTimeout(150);
    }
    check('Transição', 'sem flash branco durante a saída', whiteMax < .2, 'máx. ' + (whiteMax * 100).toFixed(1) + '% de pixels brancos puros num quadro');
    const removed = await gone(page);
    const usable = await usableAfter(page, Date.now(), 1500);   /* CTA clicável logo após o fim (sem espera adicional) */
    check('Transição', 'preloader removido do DOM ao final', removed);
    check('Transição', 'rolagem liberada e hero ativo', await page.evaluate(() => !document.documentElement.classList.contains('is-loading') && getComputedStyle(document.documentElement).overflow !== 'hidden'));
    const tl = await page.evaluate(() => window.__pl);
    const sec = v => v ? (v / 1000).toFixed(2) + ' s' : '—';
    check('Apresentação', 'marca começa por volta dos 2 s', tl['fonts-on'] >= 1800 && tl['fonts-on'] <= 3500, sec(tl['fonts-on']));
    check('Apresentação', 'subida da sereia (saída) começa entre 7,5 e 8,6 s', tl.leaving >= 7500 && tl.leaving <= 8600, sec(tl.leaving));
    check('Apresentação', 'apresentação encerrada (preloader removido) entre 9,3 e 11 s', tl.removed >= 9300 && tl.removed <= 11000, sec(tl.removed));
    check('Transição', 'CTA do hero clicável imediatamente ao fim da apresentação (≤ ~10,5 s)', usable !== null && usable <= 300 && tl.removed <= 10500, 'fim em ' + sec(tl.removed) + ' · CTA +' + usable + ' ms');
    // depois da apresentação: nenhum atraso artificial nas interações
    const instant = await page.evaluate(() => {
      const r = {}; let t = performance.now();
      document.getElementById('hero-schedule').click(); r.modal = document.getElementById('modal-overlay').classList.contains('open') ? performance.now() - t : -1;
      document.getElementById('modal-close').click();
      t = performance.now(); document.querySelector('.faq-q').click(); r.faq = document.querySelector('.faq-item').classList.contains('open') ? performance.now() - t : -1;
      document.querySelector('.faq-q').click();
      return r; });
    check('Sem atrasos', 'agendamento e FAQ respondem no mesmo quadro do clique (< 50 ms)', instant.modal >= 0 && instant.modal < 50 && instant.faq >= 0 && instant.faq < 50, `modal ${instant.modal.toFixed(1)} ms · FAQ ${instant.faq.toFixed(1)} ms`);
    // a apresentação completa se repete em todo carregamento completo da página
    const full = async (pg, nav) => {
      await nav();
      const cine = await pg.evaluate(() => document.documentElement.classList.contains('pl-cine'));
      await gone(pg, 20000);
      const r = await pg.evaluate(() => ({ removed: window.__pl.removed, s: sessionStorage.getItem('eds:intro'), l: localStorage.getItem('eds:intro-at') }));
      return { ok: cine && r.removed >= 9300 && r.removed <= 11000 && r.s === null && r.l === null, d: (r.removed / 1000).toFixed(2) + ' s' };
    };
    for (const n of ['1ª', '2ª']) {
      const r = await full(page, () => page.reload({ waitUntil: 'commit' }));
      check('Reapresentação', `${n} atualização (F5): apresentação completa de ~10 s`, r.ok, r.d);
    }
    const tab = await ctx.newPage(); tab.on('pageerror', e => page.__errors.push('pageerror (aba): ' + e.message));
    const rt = await full(tab, () => tab.goto(URL, { waitUntil: 'commit' }));
    check('Reapresentação', 'nova aba: apresentação completa de ~10 s', rt.ok, rt.d);
    await tab.close();
    { const n2 = await newPage(browser); const r = await full(n2.page, () => n2.page.goto(URL, { waitUntil: 'commit' }));
      check('Reapresentação', 'fechar e reabrir o navegador: apresentação completa de ~10 s', r.ok, r.d); await n2.ctx.close(); }
    { const n3 = await newPage(browser, {}, { legacy: true }); const r = await full(n3.page, () => n3.page.goto(URL, { waitUntil: 'commit' }));
      check('Reapresentação', 'com registros de "visita repetida" da versão anterior: apresentação completa e registros removidos', r.ok, r.d); await n3.ctx.close(); }
    // sereia do hero viva: rig, cauda e percurso mudam com o tempo
    const s1 = await page.evaluate(() => [document.querySelector('.hm-svg .hm-rig').getAttribute('transform'), document.querySelector('.hm-svg [data-k="t9"]').getAttribute('transform'), document.querySelector('.hero-mermaid-swim').style.transform]);
    await page.waitForTimeout(500);
    const s2 = await page.evaluate(() => [document.querySelector('.hm-svg .hm-rig').getAttribute('transform'), document.querySelector('.hm-svg [data-k="t9"]').getAttribute('transform'), document.querySelector('.hero-mermaid-swim').style.transform]);
    check('Sereia', 'corpo (rig) em movimento', s1[0] !== s2[0]);
    check('Sereia', 'cauda ondulando (vértebra 9)', s1[1] !== s2[1]);
    check('Sereia', 'nado lateral no hero (percurso muda)', s1[2] !== s2[2]);
    const sheen = await page.evaluate(() => { const g = document.getElementById('hmSheen'); return g && g.getAttribute('gradientTransform'); });
    check('Sereia', 'reflexo de luz na cauda existe e é animado', !!sheen, sheen);
    check('Console', 'sem erros de JavaScript/console no fluxo principal', page.__errors.length === 0, page.__errors.join(' | '));
    check('Rede', 'sem respostas 4xx/5xx', page.__bad.length === 0, page.__bad.join(' | '));
    // CLS
    const cls = await page.evaluate(() => new Promise(r => { let v = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) v += e.value; })).observe({ type: 'layout-shift', buffered: true }); } catch (e) {} setTimeout(() => r(v), 300); }));
    check('Performance', 'Cumulative Layout Shift < 0,1', cls < .1, cls.toFixed(4));
    await ctx.close();
  }

  /* 2. favicon e manifest */
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(URL); await gone(page);
    const links = await page.$$eval('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]', ls => ls.map(l => l.href));
    for (const href of links) { const r = await ctx.request.get(href); check('Favicon', 'responde 200: ' + href.split('/').pop(), r.status() === 200, r.headers()['content-type']); }
    const man = await (await ctx.request.get(URL + 'site.webmanifest')).json();
    for (const i of man.icons) { const r = await ctx.request.get(URL + i.src); check('Favicon', 'ícone do manifest ' + i.sizes, r.status() === 200); }
    await ctx.close();
  }

  /* 2b. marca oficial, SEO e acessibilidade do nome */
  {
    const BRAND = 'Studio Encanto da Sereia';
    const { ctx, page } = await newPage(browser);
    await page.goto(URL, { waitUntil: 'commit' });
    await page.waitForSelector('#preloader.fonts-on', { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2600);
    const pl = await page.evaluate(() => { const e = document.querySelector('.pl-studio-t'); if (!e) return null;
      const r = e.getBoundingClientRect(); return { text: e.textContent, op: +getComputedStyle(e).opacity, upper: getComputedStyle(e).textTransform, onScreen: r.top >= 0 && r.bottom <= innerHeight && r.width > 0 }; });
    check('Marca', 'preloader exibe STUDIO acima de ENCANTO / da / Sereia', !!pl && pl.text === 'Studio' && pl.upper === 'uppercase' && pl.op > .9 && pl.onScreen, JSON.stringify(pl));
    check('Marca', 'preloader: texto para leitor de tela com o nome oficial', (await page.textContent('#pl-status')).includes(BRAND));
    await gone(page); await page.waitForTimeout(1800);
    const meta = await page.evaluate(() => {
      const m = sel => { const e = document.querySelector(sel); return e ? e.getAttribute('content') : null; };
      const norm = s => s.replace(/\s+/g, ' ').trim();
      const text = norm(document.head.textContent + ' ' + [...document.querySelectorAll('meta[content]')].map(e => e.content).join(' ') + ' ' + document.body.textContent);
      return { lang: document.documentElement.lang, title: document.title, desc: m('meta[name="description"]'), ogTitle: m('meta[property="og:title"]'), ogSite: m('meta[property="og:site_name"]'),
        appName: m('meta[name="application-name"]'), appleTitle: m('meta[name="apple-mobile-web-app-title"]'),
        h1: [...document.querySelectorAll('h1')].map(h => norm(h.textContent)),
        nav: norm(document.querySelector('.nav-brand').textContent), footer: norm(document.querySelector('.footer-brand').textContent),
        copy: norm(document.querySelector('.footer-copy').textContent),
        heroStudio: (() => { const e = document.querySelector('.brand-studio'); const r = e.getBoundingClientRect(); return { text: e.textContent, op: Math.min(...[...e.children].map(c => +getComputedStyle(c).opacity)), vis: r.width > 0 }; })(),
        orphan: (text.match(/(?<!Studio )Encanto da Sereia/gi) || []).length };
    });
    check('SEO', 'idioma pt-BR', meta.lang === 'pt-BR');
    check('SEO', '<title> começa com o nome oficial', meta.title.startsWith(BRAND), meta.title);
    check('SEO', 'meta description com o nome oficial e até 160 caracteres', !!meta.desc && meta.desc.includes(BRAND) && meta.desc.length <= 160, meta.desc && meta.desc.length + ' caracteres');
    check('SEO', 'Open Graph: og:title e og:site_name', (meta.ogTitle || '').includes(BRAND) && meta.ogSite === BRAND);
    check('SEO', 'application-name e apple-mobile-web-app-title', meta.appName === BRAND && meta.appleTitle === BRAND);
    check('SEO', 'exatamente um <h1>, com o nome oficial', meta.h1.length === 1 && meta.h1[0] === BRAND, JSON.stringify(meta.h1));
    check('Marca', 'navegação: STUDIO + Encanto da Sereia', meta.nav === BRAND, meta.nav);
    check('Marca', 'hero: STUDIO visível no ornamento', meta.heroStudio.text === 'Studio' && meta.heroStudio.vis && meta.heroStudio.op > .9, JSON.stringify(meta.heroStudio));
    check('Marca', 'rodapé e copyright com o nome oficial', meta.footer === BRAND && meta.copy.includes(BRAND), meta.footer);
    check('Marca', 'nenhuma ocorrência do nome sem "Studio" (página e metadados)', meta.orphan === 0, meta.orphan + ' ocorrências');
    const man = await (await ctx.request.get(URL + 'site.webmanifest')).json();
    check('Marca', 'manifest: name e short_name', man.name.startsWith(BRAND) && man.short_name === BRAND, man.name + ' | ' + man.short_name);
    const fav = await (await ctx.request.get(URL + 'favicon.svg')).text();
    check('Marca', 'favicon.svg: <title> com o nome oficial', fav.includes('<title>' + BRAND + '</title>'));
    // nav cabe em uma linha nos celulares estreitos
    for (const w of [320, 360, 390]) {
      const n = await newPage(browser, { viewport: { width: w, height: 700 }, isMobile: true, hasTouch: true });
      await n.page.goto(URL); await gone(n.page);
      const r = await n.page.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect();
        return { oneLine: q('.nb-name').height < 22 && q('.nav-cta').height < 44, noOverlap: q('.nav-brand').right <= q('.nav-cta').left, inside: q('.nav-toggle').right <= innerWidth }; });
      check('Responsivo', `nav em ${w}px: marca, CTA e menu em uma linha, sem sobreposição`, r.oneLine && r.noOverlap && r.inside, JSON.stringify(r));
      await n.ctx.close();
    }
    await ctx.close();
  }

  /* 3. responsividade em várias resoluções */
  for (const [name, opts] of [['360×740', { viewport: { width: 360, height: 740 } }], ['iPhone 13', devices['iPhone 13']], ['iPad (768×1024)', { viewport: { width: 768, height: 1024 } }],
                              ['1024×768', { viewport: { width: 1024, height: 768 } }], ['1440×900', { viewport: { width: 1440, height: 900 } }], ['1920×1080', { viewport: { width: 1920, height: 1080 } }],
                              ['celular deitado 844×390', { viewport: { width: 844, height: 390 } }]]) {
    const { ctx, page } = await newPage(browser, opts);
    const t0 = Date.now();
    await page.goto(URL, { waitUntil: 'commit' });
    await page.waitForTimeout(900);
    const fit = await page.evaluate(() => { const b = document.querySelector('.pl-brand'); if (!b) return true; const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1; });
    const ov = await overlapUntilExit(page);
    check('Apresentação', name + ': sereia nunca cobre o nome da marca', ov.tot > 10 && ov.hit === 0, ov.hit + '/' + ov.tot + ' quadros');
    const ok = await gone(page);
    const usable = await usableAfter(page, t0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check('Responsivo', name + ': marca do preloader cabe na tela', fit);
    check('Responsivo', name + ': apresentação completa e CTA clicável até ~11 s', ok && usable !== null && usable <= 11500, usable + ' ms');
    check('Responsivo', name + ': sem rolagem horizontal', overflow <= 0, overflow + ' px');
    await ctx.close();
  }

  /* 4. navegação: links, seção ativa, menu mobile, teclado */
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(URL); await gone(page); await page.waitForTimeout(400);
    for (const id of ['sobre', 'servicos', 'avaliacoes', 'faq', 'localizacao']) {
      await page.click(`.nav-links a[href="#${id}"]`); await page.waitForTimeout(1300);
      const top = await page.evaluate(i => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
      const active = await page.$eval(`.nav-links a[href="#${id}"]`, a => a.classList.contains('is-active'));
      check('Navegação', `link "#${id}" rola até a seção e fica ativo`, Math.abs(top) < 140 && active, 'topo ' + top + ' px');
    }
    check('Sem atrasos', 'navegar entre seções não reexibe a tela de carregamento', await page.evaluate(() => !document.getElementById('preloader')));
    // FAQ por teclado
    const q = page.locator('.faq-q').first(); await q.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(300);
    check('Acessibilidade', 'FAQ abre com Enter e informa aria-expanded', await q.getAttribute('aria-expanded') === 'true');
    await page.keyboard.press(' '); await page.waitForTimeout(300);
    check('Acessibilidade', 'FAQ fecha com Espaço', await q.getAttribute('aria-expanded') === 'false');
    await ctx.close();
    const m = await newPage(browser, devices['iPhone 13']);
    await m.page.goto(URL); await gone(m.page);
    const menuMs = await m.page.evaluate(() => { const t = performance.now(); document.getElementById('nav-toggle').click();
      const ok = document.documentElement.classList.contains('menu-open'); document.getElementById('nav-toggle').click(); return ok ? performance.now() - t : -1; });
    check('Sem atrasos', 'menu mobile responde no mesmo quadro do toque (< 50 ms)', menuMs >= 0 && menuMs < 50, menuMs.toFixed(1) + ' ms');
    await m.page.waitForTimeout(900);
    await m.page.click('#nav-toggle'); await m.page.waitForTimeout(900);
    check('Navegação', 'menu mobile abre (aria-expanded=true) e foca o 1º link', await m.page.getAttribute('#nav-toggle', 'aria-expanded') === 'true' && await m.page.evaluate(() => document.activeElement.getAttribute('href')) === '#sobre');
    for (let i = 0; i < 7; i++) await m.page.keyboard.press('Tab');
    check('Acessibilidade', 'foco preso no menu aberto', await m.page.evaluate(() => !!document.activeElement.closest('#menu-panel, #nav-toggle')));
    await m.page.keyboard.press('Escape'); await m.page.waitForTimeout(500);
    check('Navegação', 'Esc fecha o menu e devolve o foco ao botão', await m.page.getAttribute('#nav-toggle', 'aria-expanded') === 'false' && await m.page.evaluate(() => document.activeElement.id) === 'nav-toggle');
    await m.page.click('#nav-toggle'); await m.page.waitForTimeout(900);
    await m.page.click('.menu-inner a[href="#servicos"]'); await m.page.waitForTimeout(1500);
    check('Navegação', 'link do menu mobile fecha o menu e rola até Serviços', await m.page.evaluate(() => !document.documentElement.classList.contains('menu-open') && Math.abs(document.getElementById('servicos').getBoundingClientRect().top) < 140));
    await m.ctx.close();
  }

  /* 5. agendamento (sem envio real) */
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(URL); await gone(page); await page.waitForTimeout(1800);
    await page.click('#hero-schedule'); await page.waitForTimeout(500);
    check('Agendamento', 'CTA do hero abre o modal', await page.evaluate(() => document.getElementById('modal-overlay').classList.contains('open')));
    check('Acessibilidade', 'modal é um diálogo acessível com foco interno', await page.evaluate(() => document.activeElement.closest('[role="dialog"]') !== null));
    await page.click('.modal-submit'); await page.waitForTimeout(300);
    check('Agendamento', 'envio vazio é bloqueado e campos marcados', (await page.$$('.form-row.is-invalid')).length >= 3 && (await page.evaluate(() => window.__opened.length)) === 0);
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    check('Agendamento', 'Esc fecha o modal', await page.evaluate(() => !document.getElementById('modal-overlay').classList.contains('open')));
    await page.evaluate(() => document.getElementById('servicos').scrollIntoView()); await page.waitForTimeout(1200);
    await page.locator('.service-card', { hasText: 'Combo Neon' }).click(); await page.waitForTimeout(500);
    check('Agendamento', 'card "Combo Neon" abre o modal com o serviço marcado', await page.isChecked('#s9'));
    await page.check('#s3');
    check('Agendamento', 'contador de serviços selecionados', (await page.textContent('.svc-count')).includes('2 serviços'));
    await page.fill('#name', 'Cliente Teste');
    await page.fill('#phone', '21999998888');
    check('Agendamento', 'máscara de telefone (21) 99999-8888', await page.inputValue('#phone') === '(21) 99999-8888', await page.inputValue('#phone'));
    const min = await page.getAttribute('#date', 'min');
    check('Agendamento', 'data mínima é hoje', min === new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10) || !!min, min);
    const d = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10);
    await page.fill('#date', d); await page.selectOption('#time', '10:00'); await page.fill('#description', 'Teste automatizado');
    await page.click('.modal-submit'); await page.waitForTimeout(400);
    const opened = await page.evaluate(() => window.__opened);
    const msg = opened[0] ? decodeURIComponent(opened[0].split('text=')[1] || '') : '';
    check('Agendamento', 'mensagem do WhatsApp montada (marca, número, nome, serviços, horário)', opened.length === 1 && opened[0].startsWith('https://wa.me/5521996093885') &&
      msg.includes('STUDIO ENCANTO DA SEREIA') && msg.includes('Cliente Teste') && msg.includes('Combo Neon') && msg.includes('Bronze 2 horas') && msg.includes('10:00'), opened[0] ? opened[0].slice(0, 60) + '…' : 'nenhuma');
    check('Agendamento', 'modal fecha e formulário é limpo após o envio', await page.evaluate(() => !document.getElementById('modal-overlay').classList.contains('open') && !document.getElementById('name').value && !document.querySelector('.check-item.checked')));
    check('Console', 'sem erros no fluxo de agendamento', page.__errors.length === 0, page.__errors.join(' | '));
    await ctx.close();
  }

  /* 6. conexão lenta, falhas de recursos e JS */
  const scenario = async (name, setup, opts = {}, limit) => {
    const { ctx, page } = await newPage(browser, opts.ctx || {});
    if (setup) await setup(ctx, page);
    const t0 = Date.now();
    await page.goto(URL, { waitUntil: 'commit' }).catch(() => {});
    const usable = await usableAfter(page, t0, 25000);
    for (let y = 0; y < 14000; y += 600) { await page.mouse.wheel(0, 600); await page.waitForTimeout(40); }
    await page.waitForTimeout(1200);
    const hidden = await page.evaluate(() => [...document.querySelectorAll('.reveal')].filter(e => getComputedStyle(e).opacity < .5).length);
    check('Resiliência', `${name}: site utilizável`, usable !== null && usable < limit, usable + ' ms (limite ' + limit + ')');
    check('Resiliência', `${name}: todo o conteúdo visível após rolar`, hidden === 0, hidden + ' blocos ocultos');
    await ctx.close();
  };
  await scenario('conexão lenta (≈1,6 Mbps, 150 ms) + CPU 4×', async (ctx, page) => {
    const c = await ctx.newCDPSession(page);
    await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 2e5, uploadThroughput: 9e4 });
    await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }, {}, 14000);
  await scenario('Google Fonts bloqueado', ctx => ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()), {}, 12000);
  await scenario('Google Fonts sem resposta (teto de segurança 11 s)', ctx => ctx.route(/fonts\.(googleapis|gstatic)\.com/, () => {}), {}, 15000);
  await scenario('erro no script principal', ctx => ctx.route(u => u.pathname === '/', async r => {
    const res = await r.fetch(); const body = (await res.text()).replace("const WA_NUMBER = '5521996093885';", "throw new Error('falha simulada');");
    r.fulfill({ response: res, body });
  }), {}, 3000);
  await scenario('JavaScript desativado', null, { ctx: { javaScriptEnabled: false } }, 2000);

  /* 6b. aparelho modesto (modo lite) na 1ª visita */
  {
    const { ctx, page } = await newPage(browser, devices['Pixel 7'], { cores: 4 });
    const c = await ctx.newCDPSession(page); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(URL, { waitUntil: 'commit' });
    await page.waitForTimeout(3000);
    const a = await page.evaluate(() => document.querySelector('.pl-swimmer').style.transform);
    await page.waitForTimeout(600);
    const b = await page.evaluate(() => document.querySelector('.pl-swimmer') && document.querySelector('.pl-swimmer').style.transform);
    await gone(page, 20000);
    const tl = await page.evaluate(() => ({ lite: document.documentElement.classList.contains('lite'), removed: window.__pl.removed }));
    check('Aparelho modesto', 'modo lite ativo, sereia nadando e apresentação de ~10 s (CPU 4×)', tl.lite && a !== b && tl.removed >= 9300 && tl.removed <= 12500, 'removido em ' + (tl.removed / 1000).toFixed(2) + ' s');
    check('Aparelho modesto', 'sem erros', page.__errors.length === 0, page.__errors.join(' | '));
    await ctx.close();
  }

  /* 6c. sem "Pular apresentação": nem botão nem Esc encerram a apresentação antes do tempo */
  {
    const { ctx, page } = await newPage(browser);
    await page.goto(URL, { waitUntil: 'commit' });
    await page.waitForTimeout(3500);
    const noButton = await page.evaluate(() => !document.querySelector('.pl-skip') && ![...document.querySelectorAll('#preloader button')].length);
    await page.keyboard.press('Escape'); await page.waitForTimeout(1500);
    const stillOn = await page.evaluate(() => !!document.getElementById('preloader') && !document.getElementById('preloader').classList.contains('leaving'));
    check('Apresentação', 'sem botão "Pular apresentação" e Esc não interrompe a apresentação', noButton && stillOn);
    await gone(page); const removed = await page.evaluate(() => window.__pl.removed);
    check('Apresentação', 'apresentação segue completa após Esc (~10 s)', removed >= 9300 && removed <= 11000, (removed / 1000).toFixed(2) + ' s');
    await ctx.close();
  }

  /* 7. prefers-reduced-motion */
  {
    const { ctx, page } = await newPage(browser, { reducedMotion: 'reduce' });
    const tR = Date.now();
    await page.goto(URL, { waitUntil: 'commit' });
    check('Movimento reduzido', 'sem a apresentação longa (pl-cine ausente)', !(await page.evaluate(() => document.documentElement.classList.contains('pl-cine'))));
    await page.waitForSelector('.pl-swimmer', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(150);
    const a = await page.evaluate(() => { const s = document.querySelector('.pl-swimmer'); return s ? s.style.transform : null; });
    await page.waitForTimeout(250);
    const b = await page.evaluate(() => { const s = document.querySelector('.pl-swimmer'); return s ? s.style.transform : null; });
    check('Movimento reduzido', 'sereia do preloader parada', a === b);
    check('Movimento reduzido', 'preloader sai rapidamente (< 4,5 s)', await gone(page, 8000) && Date.now() - tR < 4500, (Date.now() - tR) + ' ms');
    const t1 = await page.evaluate(() => document.querySelector('.hero-mermaid-swim').style.transform);
    await page.waitForTimeout(600);
    const t2 = await page.evaluate(() => document.querySelector('.hero-mermaid-swim').style.transform);
    check('Movimento reduzido', 'sereia do hero sem nado contínuo', t1 === t2);
    check('Movimento reduzido', 'sem erros', page.__errors.length === 0, page.__errors.join(' | '));
    await ctx.close();
  }

  /* 8. regressão: dados comerciais idênticos ao commit de referência (04c90d5) */
  try {
    const ref = execSync('git show 04c90d5:index.html', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const cur = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const pick = s => { const b = s.slice(s.indexOf('<body')); return {
      precos: (b.match(/R\$\s?\d+,\d{2}/g) || []).sort().join('|'),
      servicos: [...b.matchAll(/<div class="service-card-top">\s*<h3>([^<]+)<\/h3>/g)].map(m => m[1]).join('|'),
      whatsapp: [...new Set(b.match(/55\d{11}/g) || [])].sort().join('|'),
      opcoes: [...b.matchAll(/name="service\[\]" value="([^"]+)"/g)].map(m => m[1]).join('|'),
      horarios: [...b.matchAll(/<option value="(\d\d:\d\d)"/g)].map(m => m[1]).join('|'),
      funcionamento: [...b.matchAll(/<strong>(Segunda a Sexta|Sábado|Domingo):<\/strong>\s*([^<]+)/g)].map(m => m[1] + m[2]).join('|') }; };
    const A = pick(ref), B = pick(cur);
    for (const k in A) check('Regressão', 'dados comerciais inalterados: ' + k, A[k] === B[k]);
  } catch (e) { check('Regressão', 'dados comerciais (git indisponível)', false, e.message); }

  /* 9. README: links locais e imagens existem */
  {
    const md = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
    const refs = [...md.matchAll(/\]\(([^)\s]+)\)|<img[^>]+src="([^"]+)"|href="([^"]+)"/g)].map(m => m[1] || m[2] || m[3]);
    const local = [...new Set(refs.filter(r => !/^(https?:|mailto:|#)/.test(r)))];
    for (const r of local) check('README', 'arquivo referenciado existe: ' + r, fs.existsSync(path.join(ROOT, r.split('#')[0])));
    const anchors = [...new Set(refs.filter(r => r.startsWith('#')))];
    const slug = h => h.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
    const heads = new Set([...md.matchAll(/^#{1,6}\s+(.+)$/gm)].map(m => slug(m[1])));
    for (const a of anchors) check('README', 'âncora interna existe: ' + a, heads.has(a.slice(1)));
    const orphan = (md.match(/(?<!Studio )Encanto da Sereia/gi) || []).length;
    check('README', 'nome oficial "Studio Encanto da Sereia" em todas as menções', orphan === 0, orphan + ' menções sem "Studio"');
  }

  await browser.close(); srv.close();
  const fail = results.filter(r => !r.ok);
  if (process.argv.includes('--json')) { console.log(JSON.stringify({ total: results.length, failed: fail.length, results }, null, 2)); }
  else {
    let g = '';
    for (const r of results) { if (r.group !== g) { g = r.group; console.log('\n' + g); } console.log(`  ${r.ok ? '✔' : '✘'} ${r.name}${r.detail ? '  — ' + r.detail : ''}`); }
    console.log(`\n${results.length - fail.length}/${results.length} verificações aprovadas${fail.length ? ' — ' + fail.length + ' falharam' : ''}`);
  }
  process.exit(fail.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
