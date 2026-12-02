# vasyl.cc — design notes

## 0. Brief

- **Subject:** Vasyl Halushchak, senior full-stack engineer and SaaS architect, Isernia (IT).
  Ten-plus years of Laravel/Vue/Livewire/Filament; gestionali, SaaS, e-commerce and the
  integrations that tie them together (SDI, GLS/BRT/SDA, Stripe, Modbus, OPC-UA).
- **Audience:** Italian companies that need custom management software; recruiters and CTOs.
- **Job:** get hired for projects. Show real work, keep the email one tap away.
- **Language:** Italian (`lang="it"`).
- **Assets:** real screenshots of the live sites (HydraLabs, Labeldoo, Molihost), captured
  Dec 2026, plus Noleggio Express (formerly NeGestionale, renamed). CGS and Kivato have no
  public site: they show their schema instead of a screenshot.
- **Assumptions (to verify):** case-study paragraphs and the per-project schemas are written
  from the CV lines only (simplified, illustrative), marked `draft: true` in `src/data/site.ts`.

## 1. Concept

First pick (tombolo / bobbin lace, Isernia) was rejected by the owner: no sewing or craft
metaphors. Alternatives offered: Protocollo (Italian paperwork), Quadro elettrico (Industria 4.0
panel), Scavo (Isernia La Pineta strata), Lo schema. **Owner chose Lo schema.**

```
Idea:        His own line, taken literally: "dallo schema del database al deploy". The site is drawn as
             database schemas: the hero is the schema of the portfolio, every project shows its data model.
Metaphor:    an ER diagram in a database tool, and `php artisan migrate`.
Signature:   the hero schema migrates: tables are created one by one (rows appear top-down), relations
             draw themselves with crow's feet once both ends exist, a Laravel-style migration log ticks
             DONE. The intro runs 3 migrations, scrolling the hero runs the rest. At rest the tables drift
             a few px and the relations re-route live; hovering a table lights its keys green.
Emotion:     calm precision. Things fall into place.
Motion verb: "migrate": slide into place, then the key locks (a small green square appears).
Screenshot:  the hero: the name in condensed mono beside the six-table schema and the DONE log.
```

Anchor: the tagline is his; the migration filenames use the years his work started (2015, 2019,
2022). The 404 is a real MySQL error (`SQLSTATE[42S02] ... Table 'vasyl.pagine' doesn't exist`)
with a foreign key pointing at a dashed ghost table. The footer is an `INSERT INTO progetti`.

## 2. System

**Palette**
- `ground` #0e1320 (editor dark), `raised` #161d2e (table bodies)
- `ink` #e8ebf1 (14:1 on ground), `muted` #9aa3b5 (7.9:1)
- `line` rgb(232 235 241 / 0.16): hairlines and relations at rest
- `key` #0ef77b: primary-key green (owner's pick). Keys, focus ring, current nav, selection. Never body text.
- curtain = ink (rows inserted across the screen)

**Type**
- Display: Martian Mono, wght 300, wdth 87.5, tracking -0.06 to -0.075em. Names, headings, numbers.
  Also the voice of the diagrams (10.5 px) and meta (11-12 px).
- Text/UI: Switzer 400/500. Body 17-18 px / 1.5.

**Grid:** 12 cols, gutter `clamp(1rem, 1.6vw + .6rem, 2.5rem)`; lines at col 1, 5, 7. Phones: 4 cols.

**Shape:** radius 0. Squares, not dots (keys are squares).

**Motion**
- expo family. Hover 0.3-0.6 s.
- Key link (nav, secondary): underline draws, a green key square locks at its end.
- Button: ink fills from the left like a selected row.
- Project rows: a selection band fills from the left, green bar on the edge, id turns into a key,
  name slides; preview of the work (or its schema) parks in the gap left of the description.
- Next project: its schema's relations turn green.
- Transition: 8 ink rows inserted left to right (staggered), then deleted to the right.
- Idle: hero and case schemas drift on the gsap ticker; paused off screen; off under reduced motion.
- Reduced motion: every diagram finished and still, log all DONE.

**Composition**
```
HOME   hero: text cols 1-6 bottom-left | schema cols 7-12 + migration log | status / Fig. 1 caption
       statement: "Prima lo schema, poi il codice." + two paragraphs (cols 5-12)
       Lavori: a table view with a column header row (id, nome, descrizione, anni, stato)
       Profilo: sticky labels left, bio + facts, Percorso, Competenze (comma lists)
       finale: INSERT line, question, email at display size, links, colophon
CASE   crumb, name (mega mono), summary + meta, Fig. 2 the project's schema (pans on phones),
       screenshots, Contesto / Idea / Dettagli / Esito as one reading column, next project + its schema
404    "Tabella non trovata." + SQLSTATE line, schema with a dangling FK to a ghost table
```

**Genericness test:** a generic "developer portfolio" lands on a terminal, mono everywhere and an
acid accent (that was the previous site). Here the mono is one voice next to Switzer, the image is
a real data model rather than a fake console, the accent is the primary-key green the owner chose,
and the copy is about schemas, not "passion for code".
