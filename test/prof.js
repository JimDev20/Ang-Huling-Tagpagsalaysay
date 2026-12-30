// Test page only: measures how long the main building functions take while loading.
window.PF = {};
for (const k of ['tub', 'bake', 'person', 'face', 'village', 'berbanyaMore', 'tiled', 'treeGroup', 'ground', 'mapOf']) {
  let d = 0; PF[k] = 0;
  const hook = () => { const f = window[k]; if (!f || f.hooked) return; const g = function (...a) { const t = d++ ? 0 : performance.now(), r = f.apply(this, a); if (!--d) PF[k] += performance.now() - t; return r }; g.hooked = 1; window[k] = g };
  hook();
}
