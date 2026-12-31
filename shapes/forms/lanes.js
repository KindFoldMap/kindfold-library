// Swimlanes: a lane for each "who", the steps from left to right in their order, and an arrow from each step to the next one.
// With `of` naming a link, the steps are the things it points at, wherever they lie, and the lanes are the folders they lie in.
// An item can say `after`: the name of the step before it, or a list of them. Concepts are joined by the links among them.
function draw(box, look) {
  const { T, H, PAD, told, str, long, text } = look, items = look.items(box); if (!items.length) return { w: 0, h: 0 };
  const field = box.draw.lane || (items[0].to !== undefined ? 'where' : 'who'), who = [...new Set(items.map(i => str(i.data[field])))], left = Math.min(150, Math.max(...who.map(w => long(w, T, true))) + 2) + 16, W = 170, gap = 44, marks = [], inside = [], by = new Map(items.map((i, j) => [i.name, j])), before = items.map(() => []);
  if (box.links.length) { const at = new Map(items.map((i, j) => [i.node && i.node.i, j])); for (const l of box.links) before[at.get(l.from)].push([at.get(l.to), l.name]); } else items.forEach((i, j) => { const A = told(i.data.after) ? [].concat(i.data.after).map(n => by.get(str(n))).filter(n => n !== undefined && n !== j) : j ? [j - 1] : []; for (const b of A) before[j].push([b, '']); });
  // the column of a step: behind everything it follows, and never two in the same place
  const col = items.map(() => 0); for (let r = 0; r < items.length; r++) { let more = false; items.forEach((i, j) => { for (const [b] of before[j]) if (col[j] < col[b] + 1 && col[b] + 1 < items.length) { col[j] = col[b] + 1; more = true; } }); if (!more) break; }
  const used = new Set(), lane = items.map(i => who.indexOf(str(i.data[field]))); items.forEach((i, j) => { while (used.has(lane[j] + ':' + col[j])) col[j]++; used.add(lane[j] + ':' + col[j]); });
  const cards = items.map(i => { if (i.node) return { w: i.node.w, h: i.node.h }; const a = text(i.name, PAD, PAD * .8, W - 2 * PAD, { bold: true }), s = text(i.says, PAD, PAD * .8 + a.h, W - 2 * PAD); return { w: W, h: a.h + s.h + PAD * 1.6, L: [a, s] }; }), n = Math.max(...col) + 1;
  const X = [left], Y = []; for (let c = 0; c < n; c++) X.push(X[c] + gap + Math.max(20, ...cards.filter((_, j) => col[j] === c).map(c => c.w))); const right = X[n] - gap + (before.some((L, j) => L.some(([b]) => col[j] <= col[b])) ? gap : PAD); let y = 0;
  who.forEach((w, k) => { const h = Math.max(...cards.filter((_, j) => lane[j] === k).map(c => c.h)) + 2 * PAD + 8; marks.push(look.box(0, y, right, h, { fill: k % 2 ? .86 : .93 }), text(w, PAD, y + PAD + 4, left - PAD - 8, { bold: true })); Y.push([y, h]); y += h; });
  const P = cards.map((c, j) => ({ x: X[col[j]], y: Y[lane[j]][0] + (Y[lane[j]][1] - c.h) / 2, w: c.w, h: c.h }));
  P.forEach((p, j) => { if (items[j].node) inside.push({ i: items[j].node.i, x: p.x, y: p.y }); else marks.push(look.box(p.x, p.y, p.w, p.h, { fill: 'white', line: 'line', thick: 1.2, round: 6, to: items[j].to }), ...look.move(cards[j].L, p.x, p.y)); });
  // an arrow keeps to the free strips: beside the columns, and along the upper edge of a lane when a card stands in between; it never runs over a card
  before.forEach((L, j) => { for (const [b] of L) {
    const p = P[b], q = P[j], ahead = col[j] > col[b], out = X[col[b] + 1] - gap * .55, a = [p.x + p.w, p.y + p.h / 2], strip = Y[lane[j]][0] + 6, block = items.some((_, k) => lane[k] === lane[j] && col[k] > col[b] && col[k] < col[j]), K = [a];
    if (!ahead) K.push([out, a[1]], [out, strip], [q.x + q.w / 2, strip], [q.x + q.w / 2, q.y]);
    else { const z = [q.x, q.y + q.h / 2], into = X[col[j]] - gap * .45; if (block) K.push([out, a[1]], [out, strip], [into, strip], [into, z[1]], z); else if (Math.abs(a[1] - z[1]) < 1) K.push(z); else K.push([out, a[1]], [out, z[1]], z); }
    for (let k = 1; k < K.length; k++) marks.push(look.line(...K[k - 1], ...K[k], { ink: ahead ? 'black' : 'grey', dashed: !ahead, arrow: k === K.length - 1 }));
  } });
  return { w: right, h: y, marks, inside };
}
