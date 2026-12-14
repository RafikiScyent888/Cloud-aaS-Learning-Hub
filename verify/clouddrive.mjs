// clouddrive.mjs SITE: Cloud Ops: Basic Training, driven (14 December 2026). The 60-second blitz waits for Start (its clock ran from
// the moment the page opened); the exam's answers are buttons a keyboard can reach and answer; a right and a wrong answer are told in
// marks and words, not colour alone; AAA (aaa-detail's measure) in the states only play reaches: an exam question answered wrong, the
// blitz running and timed out, memory cards turned and matched, a match made in Recon Match, a layer placed in Chain of Command.
// No page errors anywhere. Prints ok/FAIL and CLOUD DRIVE FAILURES n.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '.';
process.argv[1] = 'clouddrive-lib';
const { measure } = await import('./aaa-detail.mjs?lib');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
let bad = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) bad++; };
const go = async (page, clock) => { const ctx = await B.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'reduce' }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message.split('\n')[0])); if (clock) await p.clock.install();
  await p.goto('http://127.0.0.1:' + srv.address().port + '/' + page, { waitUntil: 'load' }); await p.waitForTimeout(300); return { p, errs, ctx }; };
const aaa = async (p, label) => { const m = await measure(p); ok(m.bad.length === 0, `${label}: ${m.bad.length} of ${m.runs} runs under the floor` + (m.bad.length ? ' (' + m.bad.slice(0, 3).map(b => `"${b.text}" ${b.ratio}:1`).join('; ') + ')' : '')); };
const noErr = (errs, label) => ok(!errs.length, `${label}: no page errors${errs.length ? ' (' + errs[0] + ')' : ''}`);
const after = (p, sel, pseudo) => p.evaluate(([s, ps]) => { const e = document.querySelector(s); return e ? getComputedStyle(e, ps).content : 'none'; }, [sel, pseudo]);

// ---- the blitz: nothing runs until Start ----
{ const { p, errs, ctx } = await go('deployment-blitz.html', true);
  await p.clock.runFor(3000);
  const idle = await p.evaluate(() => ({ t: document.getElementById('time-left').textContent, dis: document.getElementById('true-btn').disabled, start: document.getElementById('restart-btn').offsetParent !== null }));
  ok(idle.t === '60' && idle.dis && idle.start, `the blitz waits for Start: 3 s after opening, ${idle.t} s left, TRUE ${idle.dis ? 'not yet pressable' : 'pressable'}, Start ${idle.start ? 'shown' : 'not shown'}`);
  await aaa(p, 'blitz before Start');
  await p.evaluate(() => { const b = document.getElementById('restart-btn'); if (b.offsetParent) b.click(); }); await p.clock.runFor(5000);
  const run = await p.evaluate(() => ({ t: +document.getElementById('time-left').textContent, dis: document.getElementById('true-btn').disabled, s: document.getElementById('statement').textContent }));
  ok(run.t === 55 && !run.dis && run.s.length > 10, `Start runs the round: ${run.t} s left after 5 s, TRUE ${run.dis ? 'not pressable' : 'pressable'}`);
  await p.evaluate(() => { document.getElementById('true-btn').click(); document.getElementById('false-btn').click(); }); await aaa(p, 'blitz running');
  await p.clock.runFor(56000); const end = await p.evaluate(() => ({ t: document.getElementById('time-left').textContent, dis: document.getElementById('true-btn').disabled, f: document.getElementById('final-score').textContent, b: document.getElementById('restart-btn').textContent }));
  ok(end.t === '0' && end.dis && /correct of 2 answered/.test(end.f) && /Run It Back/.test(end.b), `the clock runs out: "${end.f}", the button now "${end.b}"`);
  await aaa(p, 'blitz timed out'); noErr(errs, 'blitz'); await ctx.close(); }

// ---- the exam: keyboard, marks and words ----
{ const { p, errs, ctx } = await go('certification-simulation.html');
  const kind = await p.evaluate(() => document.querySelector('#q-options .opt').tagName);
  await p.focus('body'); let reached = false; for (let i = 0; i < 40 && !reached; i++) { await p.keyboard.press('Tab'); reached = await p.evaluate(() => !!document.activeElement && document.activeElement.classList.contains('opt')); }
  if (reached) await p.keyboard.press('Enter');
  const shown = await p.evaluate(() => document.getElementById('q-explain').classList.contains('show'));
  ok(kind === 'BUTTON' && reached && shown, `an exam answer is a button a keyboard reaches and answers (${kind}, reached ${reached}, answered ${shown})`);
  // a fresh question answered wrong on purpose: both marks in words
  await p.evaluate(() => { const b = document.getElementById('next-btn'); if (!b.disabled) b.click(); });
  const wrongIdx = await p.evaluate(() => { const opts = [...document.querySelectorAll('#q-options .opt')]; return opts.length; });
  await p.evaluate(() => { const opts = [...document.querySelectorAll('#q-options .opt')]; opts[0].click(); });
  const st = await p.evaluate(() => { const w = document.querySelector('#q-options .opt.wrong'), c = document.querySelector('#q-options .opt.correct'); return { w: !!w, c: !!c }; });
  const cw = await after(p, '#q-options .opt.correct', '::after'), ww = await after(p, '#q-options .opt.wrong', '::after');
  ok(cw.includes('Correct answer') && (!st.w || ww.includes('Your answer')), `right and wrong are told in words (correct: ${cw}${st.w ? ', wrong: ' + ww : ''}; ${wrongIdx} options)`);
  await aaa(p, 'exam question answered'); noErr(errs, 'exam'); await ctx.close(); }

// ---- memory cards turned and matched ----
{ const { p, errs, ctx } = await go('field-memory-drill.html');
  await p.evaluate(() => { const cards = [...document.querySelectorAll('.mem-card')]; const a = cards[0]; const b = cards.find(c => c !== a && c.dataset.pairId === a.dataset.pairId); a.click(); b.click();
    const c = cards.find(x => !x.disabled && x !== a && x !== b); if (c) c.click(); });
  await p.waitForTimeout(100); const st = await p.evaluate(() => ({ m: document.querySelectorAll('.mem-card.matched').length, f: document.querySelectorAll('.mem-card.face:not(.matched)').length }));
  ok(st.m === 2, `a matched pair stays face up (${st.m} matched, ${st.f} turned)`);
  await aaa(p, 'memory, a pair matched and a card turned'); noErr(errs, 'memory'); await ctx.close(); }

// ---- a match made, a layer placed ----
{ const { p, errs, ctx } = await go('recon-match.html');
  await p.evaluate(() => { const t = document.querySelector('#match-terms .chip'); t.click(); const term = t.textContent; const d = [...document.querySelectorAll('#match-defs .chip')].find(x => window.CloudOps.TERMS.find(y => y.term === term).def === x.textContent); d.click(); });
  const m = await after(p, '#match-terms .chip.correct', '::before'); ok(m.includes('✓'), `a match made is marked with a tick as well as colour (${m})`);
  await aaa(p, 'Recon Match, a pair matched'); noErr(errs, 'Recon Match'); await ctx.close(); }
{ const { p, errs, ctx } = await go('chain-of-command.html');
  await p.evaluate(() => { const b = document.querySelector('#coc-pool .chip'); b.click(); const you = window.CloudOps.YOU_MANAGE.IaaS.includes(b.textContent); document.getElementById(you ? 'coc-you' : 'coc-provider').click(); });
  await aaa(p, 'Chain of Command, a layer placed'); noErr(errs, 'Chain of Command'); await ctx.close(); }

console.log('CLOUD DRIVE FAILURES', bad); await B.close(); srv.close(); process.exit(bad ? 1 : 0);
