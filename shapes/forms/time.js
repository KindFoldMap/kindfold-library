// One scale of time, a track for each "who". What has no "to" is a moment; what has no "from" stands below, as a line.
function draw(box, look) {
  const { T, H, told, str, long, text } = look, num = v => typeof v === 'number' && Number.isFinite(v), all = look.items(box), on = all.filter(i => num(i.data.from)), off = all.filter(i => !num(i.data.from)), marks = [], inside = [], unit = str(box.data.unit); if (!all.length) return { w: 0, h: 0 };
  let y = 0, right = 0;
  if (on.length) {
    const end = i => num(i.data.to) ? Math.max(i.data.to, i.data.from) : i.data.from, a = Math.min(...on.map(i => i.data.from)), b = Math.max(...on.map(end)), span = b - a || 1, who = [...new Set(on.map(i => str(i.data.who)))], left = who.some(Boolean) ? Math.min(160, Math.max(...who.map(w => long(w, T, true))) + 2) + 14 : 0;
    const short = Math.min(span, ...on.map(i => end(i) - i.data.from).filter(x => x > 0)), scale = Math.max(620, Math.min(1500, span / short * 24)) / span, X = t => left + 4 + (t - a) * scale; y = T * H + 10; right = X(b) + 4; const top = y, rules = [];          // so wide that the shortest stretch can still be seen as one, within reason
    for (const w of who) {
      const from = y, lanes = [], label = text(w, 0, y + 4, Math.max(1, left - 14), { bold: true }); if (label.h) marks.push(label);
      for (const i of on.filter(i => str(i.data.who) === w)) {
        const x = X(i.data.from), bar = Math.max(3, X(end(i)) - x), k = i.node, L = [text(`${i.data.from}${num(i.data.to) ? ' to ' + i.data.to : ''}${unit ? ' ' + unit : ''}`, x, 0, 200, { ink: 'grey', px: T * .85 }), ...(k ? [] : [text(i.name, x, 0, Math.max(150, bar), { bold: true }), text(i.says, x, 0, Math.max(150, bar))])];
        const wide = Math.max(bar, k ? k.w : 0, ...L.map(t => t.w)), h = 20 + L.reduce((s, t) => s + t.h, 0) + (k ? k.h + 4 : 0); let l = lanes.findIndex(q => q.x <= x - 8); if (l < 0) l = lanes.push({ x: 0, h: 0, L: [] }) - 1;
        lanes[l].x = x + wide; lanes[l].h = Math.max(lanes[l].h, h); lanes[l].L.push([i, x, bar, L]); right = Math.max(right, x + wide);
      }
      y += 6; for (const q of lanes) { for (const [i, x, bar, L] of q.L) { marks.push(num(i.data.to) ? look.box(x, y, bar, 8, { fill: 'ink' }) : look.dot(x + 4, y + 4)); let h = y + 11; for (const t of L) { if (t.h) marks.push({ ...t, y: h }); h += t.h; } if (i.node) inside.push({ i: i.node.i, x, y: h + 2 }); } y += q.h; }
      y = Math.max(y, from + label.h + 10); rules.push(y);
    }
    const p = 10 ** Math.floor(Math.log10(span / 6)), s = [1, 2, 5, 10].map(k => k * p).find(k => span / k <= 8) || span;
    for (let k = Math.ceil(a / s - 1e-9); k * s <= b + 1e-9; k++) { const v = +(k * s).toPrecision(10), t = text(`${v}${unit ? ' ' + unit : ''}`, X(v) + 3, 0, 120, { ink: 'grey' }); marks.unshift(look.box(X(v), top - 4, 1, y - top + 4, { fill: .72 })); marks.push(t); right = Math.max(right, t.x + t.w); }
    for (const r of rules) marks.push(look.box(0, r - .5, right, 1, { fill: .6 }));
  }
  for (const i of off) { if (i.node) { inside.push({ i: i.node.i, x: 0, y: y + 8 }); right = Math.max(right, i.node.w); y += i.node.h + 8; } else { const t = text([str(i.data.who), i.name, i.says].filter(told).join(': '), 0, y + 8, Math.max(600, right)); marks.push(t); right = Math.max(right, t.w); y += t.h + 8; } }
  return { w: right, h: y, marks, inside };
}
