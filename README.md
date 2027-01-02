# KindFoldMap library

Five small libraries for [KindFoldMap](https://github.com/KindFoldMap/kindfoldmap). Four bring concepts: a kind says what a thing of its sort has to say, and in which shape it is drawn. The fifth brings the shapes: a choice shows its ways side by side, a day lies on a time scale, swimlanes show who does what. KindFoldMap itself knows none of these kinds and none of these shapes; without a library it draws folders as boxes in boxes.

**Work in progress.** Everything here can still change.

**See every kind drawn:** https://kindfoldmap.github.io/kindfoldmap/#KindFoldMap/kindfold-library . Each library has an `example/` in it with one or more of all its kinds. The examples tell of one garden on a roof; everybody in them is invented.

These libraries are a suggestion, nothing more. A project that doesn't name them doesn't have them, and yours can stand beside them on the same list.

## What is in them

| Library | Kinds | Links | Questions |
|---|---|---|---|
| [thinking](thinking) | picture, idea, question, consideration | makes_real | What makes this idea real? What do we not know, or not decide yet? |
| [doing](doing) | action, job, step, task, person | needs | Which task is still open? |
| [telling](telling) | timeline, conversation | | |
| [software](software) | project, part, agreement, class, function | talks_to, keeps | |
| [shapes](shapes) | swimlanes, way | passes | |

Each of the first four makes sense without the other three. All four have `shapes` on their own list, so you don't have to name it to see their kinds drawn.

## Take them into a project

In the first `about.toml` of the project:

```toml
[uses]
doing    = "KindFoldMap/kindfold-library/doing@v0.3.1"
software = { from = "KindFoldMap/kindfold-library/software@v0.3.1", take = ["part", "class", "function"] }
```

With `take` you get only what you name, with `leave` everything but that. If two libraries on your list both have a `task`, write `doing:task`, or take it from one of them only. The version behind the `@` keeps the words as they are until you write another one.

## The shapes

A kind names its shape under `[draw]` in its form. A single concept can do the same for itself, in its own `[draw]`. To name a shape in your own project, put `shapes` on your list:

```toml
[uses]
shapes = "KindFoldMap/kindfold-library/shapes@v0.3.1"
```

A shape draws **items**. The items are the concepts inside, or, with `of`, the entries of one field, or the things that a link points at, wherever they lie.

| `shape` | What one sees | What an item says |
|---|---|---|
| `rows` | full-width lines, one below the other: a checklist, a class with its functions, a table | `name`, `says`, and what `cells` names |
| `choice` | the ways side by side, the chosen one strong | `name`, `for`, `against` |
| `time` | one scale, one track for each `who` | `who`, `name`, `says`, `from`, `to` (no `to`: a moment) |
| `talk` | who says what, left and right, downwards | `who`, `says`, `at` (the same `at`: at the same time) |
| `lanes` | swimlanes: one lane for each `who`, the steps from left to right, with arrows | `who`, `name`, `says`, `after` (the step before it, if that is not the one above) |
| `ticked` | a tick in front of the concept's own name | nothing; it draws no items |

When an item is a concept, its `promise` is what it `says`.

| Word under `[draw]` | For | What it is |
|---|---|---|
| `of` | all but ticked | the field or the link that holds the items; left out: the concepts inside |
| `cells` | rows | the fields of an item that stand as columns |
| `chosen` | choice | the field that holds the name of the chosen way; empty: still open |
| `tick` | ticked, and rows for the items in it | when this field says something, the tick is set |

A `time` shows the concept's field `unit` beside its scale.

A checklist is no kind of its own. Any folder with tasks in it becomes one:

```toml
[draw]
shape = "rows"
cells = ["who"]
```

**Swimlanes across the tree.** Files and folders are a tree, and a way through a project often isn't. `way` is a kind whose link `passes` names things in different folders. Each folder becomes a lane, and a tap on a step leads to the real place: [from-dry-to-wet](shapes/example/from-dry-to-wet.toml).

What a concept says beyond its shape is never left out: it stands below.

### A shape of your own

A shape is two files in the `forms/` of any library or project: `NAME.toml` with `is = "shape"` and what it `says`, and `NAME.js` with one function. This is all of `ticked`:

```js
function draw(box, look) { return { w: 0, h: 0, front: { w: look.T * 1.35, marks: [look.tick(0, 0, look.told(box.data[box.draw.tick]), look.T, { shows: box.draw.tick })] } }; }
```

`box` is one concept as plain data: its name, its fields, what is inside, its links. `look` measures and breaks texts and makes marks: text, box, line, dot, tick. The answer is a size, the marks, and where the boxes inside go; the longer ones here are examples to start from. **[Write your own](shapes/your-own.md)** lists everything `box` and `look` have, with a whole example: a grid that shows who waits for whom. The code runs locked in: it reaches no file, no address and no other box, and after a few seconds it is stopped. If it fails, the concept is drawn as a plain box, and the page says why.

## When does a kind belong in here?

When a second project, quite different from the first, needs the same one. Until then it stays in the `forms/` of the project that thought of it.

This repository uses its own libraries like any other project does: its `about.toml` has all five on its list. Each folder also stands alone; `kindfold check thinking` checks one of them.

MIT licence.
