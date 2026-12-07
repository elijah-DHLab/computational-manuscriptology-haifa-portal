/* Statistics engine for the textual-variation dashboard.
 * Unit of analysis: chunks labelled with one of NC clusters. A "region" is a set of chunks;
 * its profile is the vector of cluster counts.
 *
 * Effect size : Jensen-Shannon divergence (base 2, 0..1) between a region and its reference.
 * Significance: empirical, via equal-length contiguous windows drawn from a pool of works.
 *               Windows keep the run structure of the clusters (adjacent chunks are not independent),
 *               so this is safer than a chi-square test.
 * Multiplicity: Benjamini-Hochberg FDR.
 * Descriptive : standardized residuals per cluster (which cluster drives a difference).
 */
window.Stats = (function () {
  const NC = 7;
  let D = null, P = null;   // P[k] = prefix sums of "chunk is in cluster k"
  const nullCache = new Map();

  function init(data) {
    D = data;
    const n = D.c.length;
    P = Array.from({length: NC}, () => new Int32Array(n + 1));
    for (let i = 0; i < n; i++) for (let k = 0; k < NC; k++) P[k][i + 1] = P[k][i] + (D.c[i] === k ? 1 : 0);
    nullCache.clear();
  }

  const counts = (a, b) => Array.from({length: NC}, (_, k) => P[k][b + 1] - P[k][a]);   // inclusive a..b
  const sum = v => v.reduce((s, x) => s + x, 0);

  function jsd(x, y) {
    const sx = sum(x), sy = sum(y);
    if (!sx || !sy) return NaN;
    let d = 0;
    for (let k = 0; k < NC; k++) {
      const p = x[k] / sx, q = y[k] / sy, m = (p + q) / 2;
      if (p > 0) d += 0.5 * p * Math.log2(p / m);
      if (q > 0) d += 0.5 * q * Math.log2(q / m);
    }
    return d;
  }

  // standardized residuals of a region against a reference profile (descriptive only)
  function residuals(x, ref) {
    const L = sum(x), M = sum(ref);
    return x.map((xk, k) => {
      const q = ref[k] / M, e = L * q, sd = Math.sqrt(L * q * (1 - q));
      return sd > 0 ? (xk - e) / sd : 0;
    });
  }

  // pool: array of work objects {first,last}; T: pooled count vector. Returns sorted null statistics.
  function nullStats(poolKey, pool, T, L, maxWin = 4000) {
    const key = poolKey + "|" + L;
    if (nullCache.has(key)) return nullCache.get(key);
    let total = 0;
    pool.forEach(w => { const m = w.last - w.first + 1 - L + 1; if (m > 0) total += m; });
    const stride = Math.max(1, Math.ceil(total / maxWin)), out = [];
    pool.forEach(w => {
      for (let s = w.first; s + L - 1 <= w.last; s += stride) {
        const x = counts(s, s + L - 1);
        out.push(jsd(x, T.map((t, k) => t - x[k])));
      }
    });
    const arr = Float64Array.from(out.filter(v => !isNaN(v))).sort();
    nullCache.set(key, arr);
    return arr;
  }

  // empirical p (one-sided, "at least as different") and percentile (share of windows less different)
  function pFromNull(arr, obs) {
    const n = arr.length;
    if (!n) return {p: null, pct: null, nWin: 0};
    let lo = 0, hi = n;                       // first index with arr[i] >= obs
    while (lo < hi) { const mid = (lo + hi) >> 1; arr[mid] >= obs - 1e-12 ? hi = mid : lo = mid + 1; }
    const ge = n - lo;
    return {p: (ge + 1) / (n + 1), pct: lo / n, nWin: n};
  }

  function bh(ps) {            // ps: array with nulls allowed; returns q-values (null where p is null)
    const idx = ps.map((p, i) => [p, i]).filter(t => t[0] !== null).sort((a, b) => a[0] - b[0]);
    const m = idx.length, q = new Array(ps.length).fill(null);
    let prev = 1;
    for (let r = m - 1; r >= 0; r--) { const v = Math.min(prev, idx[r][0] * m / (r + 1)); q[idx[r][1]] = v; prev = v; }
    return q;
  }

  return {init, counts, sum, jsd, residuals, nullStats, pFromNull, bh, NC};
})();
