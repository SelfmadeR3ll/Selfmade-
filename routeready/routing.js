// Route math: distances, optimization (nearest neighbor + 2-opt), ETAs.
// Pure functions, no DOM — usable from the browser and from Node tests.
(function (root) {
  const R_MILES = 3958.8;
  const ROAD_FACTOR = 1.3; // straight-line → rough road distance

  function haversine(a, b) {
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R_MILES * Math.asin(Math.sqrt(h));
  }

  function roadMiles(a, b) { return haversine(a, b) * ROAD_FACTOR; }

  function timeToMin(t) {
    if (!t) return null;
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  }
  function minToTime(min) {
    min = Math.round(min);
    const h = Math.floor(min / 60) % 24, m = min % 60;
    const ap = h >= 12 ? 'PM' : 'AM';
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ap}`;
  }

  // Total length of a path: depot → stops… (→ depot)
  function pathLength(depot, stops, returnToDepot) {
    if (!stops.length) return 0;
    let d = depot ? roadMiles(depot, stops[0]) : 0;
    for (let i = 1; i < stops.length; i++) d += roadMiles(stops[i - 1], stops[i]);
    if (returnToDepot && depot) d += roadMiles(stops[stops.length - 1], depot);
    return d;
  }

  // Simulate the day: arrival/departure times + lateness penalty.
  function schedule(depot, stops, opts) {
    const speed = Math.max(opts.avgSpeed || 30, 1);
    let clock = timeToMin(opts.startTime || '08:00');
    let prev = depot;
    let late = 0;
    const out = stops.map((s) => {
      const miles = prev ? roadMiles(prev, s) : 0;
      clock += (miles / speed) * 60;
      const open = timeToMin(s.windowStart);
      const close = timeToMin(s.windowEnd);
      let wait = 0;
      if (open != null && clock < open) { wait = open - clock; clock = open; }
      const arrive = clock;
      if (close != null && arrive > close) late += arrive - close;
      clock += Number(s.duration || 0);
      prev = s;
      return { id: s.id, miles, arrive, depart: clock, wait, late: close != null && arrive > close };
    });
    let endMiles = 0;
    if (opts.returnToDepot && depot && stops.length) {
      endMiles = roadMiles(prev, depot);
      clock += (endMiles / speed) * 60;
    }
    return { stops: out, endTime: clock, lateMinutes: late, endMiles };
  }

  function cost(depot, stops, opts) {
    const miles = pathLength(depot, stops, opts.returnToDepot);
    const { lateMinutes } = schedule(depot, stops, opts);
    return miles + lateMinutes * 0.5; // each late minute ≈ half a mile of penalty
  }

  function nearestNeighbor(depot, stops) {
    const left = stops.slice();
    const route = [];
    let cur = depot || left[0];
    while (left.length) {
      let bi = 0, bd = Infinity;
      for (let i = 0; i < left.length; i++) {
        // Prefer stops whose window opens earlier when distances are close
        const w = timeToMin(left[i].windowStart);
        const d = roadMiles(cur, left[i]) + (w != null ? w / 120 : 0);
        if (d < bd) { bd = d; bi = i; }
      }
      cur = left.splice(bi, 1)[0];
      route.push(cur);
    }
    return route;
  }

  function twoOpt(depot, route, opts) {
    let best = route.slice();
    let bestCost = cost(depot, best, opts);
    let improved = true, guard = 0;
    while (improved && guard++ < 200) {
      improved = false;
      for (let i = 0; i < best.length - 1; i++) {
        for (let k = i + 1; k < best.length; k++) {
          const cand = best.slice(0, i).concat(best.slice(i, k + 1).reverse(), best.slice(k + 1));
          const c = cost(depot, cand, opts);
          if (c + 1e-9 < bestCost) { best = cand; bestCost = c; improved = true; }
        }
      }
    }
    return best;
  }

  function optimize(depot, stops, opts) {
    const located = stops.filter((s) => isFinite(s.lat) && isFinite(s.lng));
    const unlocated = stops.filter((s) => !(isFinite(s.lat) && isFinite(s.lng)));
    if (located.length < 2) return located.concat(unlocated);
    const nn = nearestNeighbor(depot, located);
    return twoOpt(depot, nn, opts || {}).concat(unlocated);
  }

  const api = { haversine, roadMiles, pathLength, schedule, optimize, timeToMin, minToTime };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Routing = api;
})(typeof window !== 'undefined' ? window : globalThis);
