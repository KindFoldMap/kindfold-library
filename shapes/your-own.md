# A shape of your own

You know something that no shape here shows well? Write one. It takes two files in the `forms/` of your project: `NAME.toml` with `is = "shape"` and what it `says`, and `NAME.js` with one function, `draw(box, look)`. A kind then says `shape = "NAME"` under `[draw]`. KindFoldMap itself needs no change.

## An example: who waits for whom

Swimlanes show an order. A grid shows at one look who waits for whom: each thing inside is a row and a column.

`forms/grid.js`:

```js
function draw(box, look) {
  if (!box.inside.length) return { w: 0, h: 0 };
  const L = box.inside, T = look.T, side = Math.max(...L.map(k => look.long(k.name))) + T, wide = side, high = T * 2, marks = [];
  L.forEach((k, i) => {
    marks.push(look.text(k.name, 0, high * (i + 1) + 4, side));                    // the row
    marks.push(look.text(k.name, side + i * wide + 4, 4, wide));                   // the column
    L.forEach((m, j) => {
      const x = side + j * wide, y = high * (i + 1);
      marks.push(look.box(x, y, wide, high, { line: 'line' }));
      if (box.links.some(l => l.name === 'waits_for' && l.from === i && l.to === j)) marks.push(look.dot(x + wide / 2, y + high / 2, 5, { ink: 'bad' }));
    });
  });
  return { w: side + L.length * wide, h: high * (L.length + 1), marks };
}
```

`forms/grid.toml`:

```toml
is   = "shape"
says = "a grid: each thing inside is a row and a column, with a dot where the row waits for the column"
```

`waits_for` is a link of that project, one more file in its `forms/`. The boxes inside aren't placed by this shape, so they stand below the grid by themselves: nothing gets lost.

## What you get: `box`

| | |
|---|---|
| `box.name`, `box.says` | the name and the sentence |
| `box.data` | its fields, as they stand in the file |
| `box.draw` | what stands under `[draw]`, from the kind and from the concept itself |
| `box.inside` | the concepts inside. Each has `i`, `name`, `says`, `data`, `draw`, and `w`, `h`: the room it needs |
| `box.links` | the links among the boxes inside: `from` and `to` are their numbers `i`, with `name`, `says`, `colour`, `dashed`. Use these and not the words in `data`: a file may write a link in several ways |
| `box.away` | by the name of a link: the things it points at, wherever they lie. Each has `name`, `says`, `kind`, `where`, `data`, and `to`, its number |

## What helps you: `look`

| | |
|---|---|
| `look.T` | the height of ordinary letters; measure everything by it |
| `look.items(box)` | what is to be drawn: the entries of the field or link named by `of`, or the concepts inside |
| `look.long(text, height, bold)` | how wide a text gets |
| `look.text(text, x, y, width, { px, ink, bold })` | a text that breaks at this width; its `h` says how high it got |
| `look.box(x, y, w, h, { fill, line, thick, round, to })` | a box; `fill` is a number from 0 to 1 (how pale its concept's colour gets), `"white"` or `"ink"` |
| `look.line(x, y, x2, y2, { ink, thick, arrow, dashed })` | a line |
| `look.dot(x, y, radius, { ink })`, `look.tick(x, y, on, size, { shows, to })` | a dot, a checkbox; `shows` is the name of the field that it stands for, of the box it is drawn in |
| `look.move(marks, dx, dy)` | the same marks somewhere else |
| `look.told(value)`, `look.str(value)` | whether a field says anything, and what it says as one text |

`ink` and `line` are colours: `"black"`, `"grey"`, `"good"`, `"bad"`, `"white"`, `"line"`, or like `"#1f5fbf"`. A word that isn't known is passed over without a sound, so look at the picture. A box with `to` leads to the real thing when somebody taps it. A tick with `shows` is set by the map itself, from that field; a tap on it does what the kind of the box says one can do with the field (`[does.NAME]` with `flips`), and nothing when the kind says nothing about it.

## What you give back

| | |
|---|---|
| `w`, `h` | how large the drawing is |
| `marks` | the list of marks |
| `inside` | only if you place the boxes inside yourself: `{ i, x, y }` for each, not one over the other and none outside |
| `front` | `{ w, marks }`: something small in front of the name, as a checkbox |

## What it can't do

The code runs locked in. It reaches no file, no address and no other box. Don't build on the time or on chance: the same files should always give the same picture. After three seconds it is stopped. If it fails, the concept is drawn as a plain box, and "not read" on the page says why.
