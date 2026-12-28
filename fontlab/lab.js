// preview only: switch the title font between A, B and C
(() => {
  const fonts = { A: ['Syne', "'Syne Variable'"], B: ['Bricolage', "'LabB'"], C: ['Unbounded', "'LabC'"] };
  const css = document.createElement('style');
  css.textContent = ['b', 'c'].map((k) => `@font-face{font-family:'Lab${k.toUpperCase()}';src:url(/builditlikeap-website-test/fontlab/${k}.woff2);font-weight:100 900}`).join('')
    + '#lab{position:fixed;right:12px;bottom:12px;z-index:9999;display:flex;gap:4px;padding:5px;border-radius:99px;background:#000c}#lab button{border:0;border-radius:99px;padding:9px 13px;font:600 12px sans-serif;color:#fff;background:none;cursor:pointer}#lab button[aria-pressed=true]{background:#ff8226;color:#000}';
  document.head.append(css);
  const bar = document.createElement('div'); bar.id = 'lab';
  const pick = async (k) => {
    try { localStorage.lab = k; } catch (e) {}
    document.documentElement.style.setProperty('--display', `${fonts[k][1]}, sans-serif`);
    for (const b of bar.children) b.setAttribute('aria-pressed', b.value === k);
    await document.fonts.load(`700 40px ${fonts[k][1]}`);
    dispatchEvent(new Event('resize')); // the home name is also drawn on a canvas
  };
  for (const k in fonts) { const b = document.createElement('button'); b.value = k; b.textContent = `${k} ${fonts[k][0]}`; b.onclick = () => pick(k); bar.append(b); }
  document.body.append(bar);
  let saved; try { saved = localStorage.lab; } catch (e) {}
  pick(fonts[saved] ? saved : 'A');
})();
