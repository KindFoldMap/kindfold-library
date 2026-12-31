# KindFold library

Four small libraries of concepts for [KindFold](https://github.com/YoraiLeviAIAgentBot/kindfold). A kind says what a thing of its sort has to say, and in which shape it is drawn: a choice shows its ways side by side, a day lies on a time scale, tasks have a tick.

**Work in progress.** Everything here can still change.

**See every kind drawn:** https://yoraileviaiagentbot.github.io/kindfold/#YoraiLeviAIAgentBot/kindfold-library . Each library has an `example/` in it with one or more of all its kinds. The examples tell of one garden on a roof; everybody in them is invented.

These libraries are a suggestion, nothing more. A project that doesn't name them doesn't have them, and yours can stand beside them on the same list.

## What is in them

| Library | Kinds | Links | Questions |
|---|---|---|---|
| [thinking](thinking) | picture, idea, question, consideration | makes_real | What makes this idea real? What do we not know, or not decide yet? |
| [doing](doing) | action, job, step, task, person | needs | Which task is still open? |
| [telling](telling) | timeline, conversation | | |
| [software](software) | project, part, agreement, class, function | talks_to, keeps | |

Each one makes sense alone. None of them needs another.

## Take them into a project

In the first `about.toml` of the project:

```toml
[uses]
doing    = "YoraiLeviAIAgentBot/kindfold-library/doing"
software = { from = "YoraiLeviAIAgentBot/kindfold-library/software", take = ["part", "class", "function"] }
```

With `take` you get only what you name, with `leave` everything but that. If two libraries on your list both have a `task`, write `doing:task`, or take it from one of them only. Put `@` and a whole commit behind the address, and the words can't change under you.

## The shapes

A kind names its shape under `[draw]` in its form. A single concept can do the same for itself, in its own `[draw]`. The program knows these four shapes and no kind.

A shape draws **items**. The items are the concepts inside, or, with `of`, the entries of one field.

| `shape` | What one sees | What an item says |
|---|---|---|
| `rows` | full-width lines, one below the other: a checklist, a class with its functions, a table | `name`, `says`, and what `cells` names |
| `choice` | the ways side by side, the chosen one strong | `name`, `for`, `against` |
| `time` | one scale, one track for each `who` | `who`, `says`, `from`, `to` (no `to`: a moment) |
| `talk` | who says what, left and right, downwards | `who`, `says`, `at` (the same `at`: at the same time) |

When an item is a concept, its `promise` is what it `says`.

| Word under `[draw]` | For | What it is |
|---|---|---|
| `of` | all four | the field that holds the items; left out: the concepts inside |
| `cells` | rows | the fields of an item that stand as columns |
| `chosen` | choice | the field that holds the name of the chosen way; empty: still open |
| `tick` | the item's own kind | when this field says something, the item has a tick |
| `size` | any kind | 2 or 3: name and sentence stand larger |

A `time` shows the concept's field `unit` beside its scale.

A checklist is no kind of its own. Any folder with tasks in it becomes one:

```toml
[draw]
shape = "rows"
cells = ["who"]
```

What a concept says beyond its shape is never left out: it stands below.

## When does a kind belong in here?

When a second project, quite different from the first, needs the same one. Until then it stays in the `forms/` of the project that thought of it.

This repository uses its own libraries like any other project does: its `about.toml` has all four on its list. Each folder also stands alone; `kindfold check thinking` checks one of them.

MIT licence.
