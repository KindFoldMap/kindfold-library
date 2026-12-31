// Who speaks first stands left, everybody else right, downwards in time. Two with the same "at" speak at once and stand side by side.
function draw(box, look) {
  const { T, PAD, told, str, text } = look, items = look.items(box); if (!items.length) return { w: 0, h: 0 };
  const first = str(items[0].data.who), marks = [], inside = [], own = Math.max(0, ...items.map(i => i.node ? i.node.w : 0)), B = Math.max(330, own), W = B * 1.55; let y = 0, X = W;
  for (let a = 0; a < items.length;) {
    let b = a + 1; while (b < items.length && told(items[a].data.at) && str(items[b].data.at) === str(items[a].data.at)) b++;
    const G = items.slice(a, b), both = G.length > 1, w = both ? Math.max(own, 190, (W - 12 * (G.length - 1)) / G.length) : B; let h = 0; if (both) G.sort((p, q) => (str(q.data.who) === first) - (str(p.data.who) === first));
    G.forEach((i, j) => {
      const mine = str(i.data.who) === first, name = text([str(i.data.who), !both && told(i.data.at) ? str(i.data.at) : '', both ? 'at once' : ''].filter(Boolean).join(' · '), 4, y, w - 8, { ink: 'grey', bold: true }), x0 = both ? j * (w + 12) : 0, at = q => both ? x0 : mine ? 0 : W - q; let e = name.h + 2;
      if (i.node) { const x = at(i.node.w); inside.push({ i: i.node.i, x, y: y + e }); name.x += x; e += i.node.h; X = Math.max(X, x + i.node.w); }
      else { const t = text(i.says || i.name, PAD, y + e + PAD * .7, w - 2 * PAD), bw = Math.max(60, t.w + 2 * PAD), x = at(bw); marks.push(look.box(x, y + e, bw, t.h + PAD * 1.4, { fill: mine ? 'white' : .8, line: 'line', thick: 1, round: 9 }), ...look.move([t], x, 0)); name.x = !both && !mine ? W - name.w - 4 : x + 4; e += t.h + PAD * 1.4; X = Math.max(X, x + bw); }
      marks.push(name); X = Math.max(X, name.x + name.w); h = Math.max(h, e);
    }); y += h + 9; a = b;
  }
  return { w: X, h: y - 9, marks, inside };
}
