// What is inside as lines of full width, one below the other: a checklist, a class with its functions, a table.
function draw(box, look) {
  const { T, H, PAD, told, plain, str, long, text, tick } = look, items = look.items(box), d = box.draw, field = i => i.draw.tick, ticks = items.map(i => field(i) ? told(i.data[field(i)]) : null), hasTick = ticks.some(t => t !== null);
  if (!items.length) return { w: 0, h: 0 };
  // what stands behind a tick has a column only where it says more than yes: the tick says that already. And only what lies inside is ticked here: the tick of a box that lies elsewhere leads there
  const cells = [...new Set([...[].concat(d.cells || []), ...items.map(field).filter(c => c && items.some(i => field(i) === c && told(i.data[c]) && i.data[c] !== true))])].filter(c => c !== 'name' && c !== 'says' && items.some(i => told(i.data[c])));
  const C = []; let x = PAD + (hasTick ? T * 1.7 : 0);
  const column = (key, of, most, bold) => { const w = Math.min(most, Math.max(0, ...items.map(i => long(of(i), T, bold)), key ? long(plain(key), T, true) : 0) + 2); if (w > 2) { C.push({ key, of, x, w, bold }); x += w + 16; } };
  column('', i => i.name, 250, true); column('', i => i.says, 380); for (const c of cells) column(c, i => str(i.data[c]), 240);
  const W = Math.max(x - 16 + PAD, ...items.map(i => i.node ? i.node.need : 0)), marks = [], inside = []; let y = 0;
  if (cells.length) { for (const c of C) if (c.key) marks.push(text(plain(c.key), c.x, 0, c.w, { ink: 'grey', bold: true })); y = T * H + 5; }
  items.forEach((i, j) => {
    const t = C.map(c => text(c.of(i), c.x, PAD * .7, c.w, { bold: c.bold })), h = Math.max(T * H, ...t.map(q => q.h)) + PAD * 1.4, own = [...(ticks[j] !== null ? [tick(PAD, PAD * .7 + T * .12, ticks[j], T, i.node ? { shows: field(i) } : { to: i.to })] : []), ...t];
    if (i.node) { inside.push({ i: i.node.i, x: 0, y, w: W, head: { h, marks: own } }); y += h + i.node.rest + 3; }            // a concept keeps its box: its name, its sentence and the columns stand in one line, what else is in it below
    else { marks.push(look.box(0, y, W, h, { fill: j % 2 ? .97 : .93 }), ...look.move(own, 0, y)); y += h; }
  });
  return { w: W, h: y, marks, inside };
}
