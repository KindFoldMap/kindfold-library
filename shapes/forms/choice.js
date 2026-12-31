// The ways side by side and equally big, the chosen one strong. What was turned down can be read as easily as what was chosen.
function draw(box, look) {
  const { T, PAD, plain, str, told, text } = look, items = look.items(box); if (!items.length) return { w: 0, h: 0 };
  const want = str(box.data[box.draw.chosen]).trim(), hit = items.find(i => i.name === want) || null, W = 250, gap = 14, per = items.length > 4 ? Math.ceil(Math.sqrt(items.length)) : items.length, marks = [], inside = [];
  const head = text(hit ? '' : want ? `chosen: “${want}”, which is none of these` : 'open: nothing is chosen yet', 0, 0, per * (W + gap), { ink: want ? 'bad' : 'grey', bold: true }); let y = head.h ? head.h + 6 : 0; if (head.h) marks.push(head);
  const cards = items.map(i => {
    const strong = i === hit, ink = hit && !strong ? 'grey' : 'black', L = []; let h = PAD; if (i.node) return { i, strong, w: i.node.w, h: i.node.h };
    const put = (s, o = {}) => { const t = text(s, PAD + (o.in || 0), h, W - 2 * PAD - (o.in || 0), { ink, ...o }); L.push(t); h += t.h + 3; };
    if (strong) put('✓ chosen', { ink: 'good', bold: true }); put(i.name, { px: T * 1.2, bold: true }); if (i.says) put(i.says);
    for (const [key, sign, c] of [['for', '+', 'good'], ['against', '−', 'bad']]) for (const s of told(i.data[key]) ? [].concat(i.data[key]) : []) { L.push(text(sign, PAD, h, 14, { ink: c, bold: true })); put(str(s), { in: 14 }); }
    for (const [k, v] of Object.entries(i.data)) if (!['name', 'says', 'for', 'against'].includes(k) && told(v)) put(`${plain(k)}: ${str(v)}`);
    return { i, strong, L, w: W, h: h + PAD - 3 };
  });
  const w = Math.max(...cards.map(c => c.w)); let X = head.w;
  for (let a = 0; a < cards.length; a += per) {
    const R = cards.slice(a, a + per), h = Math.max(...R.map(c => c.h));
    R.forEach((c, j) => { const x = j * (w + gap); if (c.i.node) { inside.push({ i: c.i.node.i, x, y, w, h }); if (c.strong) marks.push(look.box(x - 5, y - 5, w + 10, h + 10, { line: 'good', thick: 4 })); } else marks.push(look.box(x, y, w, h, { fill: c.strong ? 'white' : .96, line: c.strong ? 'good' : hit ? '#b9bcc6' : '#7d8290', thick: c.strong ? 4 : 1.2, round: 7 }), ...look.move(c.L, x, y)); X = Math.max(X, x + w); });
    y += h + gap;
  }
  return { w: X, h: y - gap, marks, inside };
}
