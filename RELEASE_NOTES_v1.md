# Steel Beam Selector v1.0

First public release of a free steel beam selection tool for architectural
and structural technology students.

## What's included

- **Web tool** (`index.html`, live at https://massihya.github.io/steel-beam-selector/):
  checks all 283 Canadian W-shape sections for a simply supported beam
  under full-span uniform load, following CSA S16. Section class, Mr, Vr,
  unbraced length and deflection, ranked lightest / lightest bold-table /
  shallowest, with the governing check shown. Works on a phone, no install.
- **Excel workbook** (`Steel_Beam_Selector_v2.xlsx`): the same logic with
  every calculation step and formula visible, for learning and checking.
- **Worked examples** (`examples.md`): light, heavy braced-at-spacing, and
  deflection-governed cases, each reproducible from a preset button.
- **Verification** (`tests/verify.js`): web logic checked against the
  recalculated workbook across six input cases.

## Method in one paragraph

Tributary width from joist spans; factored load wf = max(1.4D, 1.25D + 1.5Q);
Mf = wf·L²/8, Vf = wf·L/2. Section class per CSA S16 Table 2 (Class 4
flagged, not designed). Mr per Cl. 13.5/13.6(a) at the exact unbraced
length, Vr per Cl. 13.4.1.1 (unstiffened web), deflection
δ = 5wL⁴/(384EI<sub>x</sub>) for variable and total service load.

## Limits

Learning and preliminary sizing only. Not checked: web bearing/crippling,
point loads, vibration, torsion, connections, composite action, continuous
spans. Verify the code edition and details before construction; this does
not replace a licensed engineer's design.

## Suggested repo topics (for the maintainer to set on GitHub)

`structural-engineering`, `steel-design`, `csa-s16`, `beam-design`,
`civil-engineering`, `architecture`, `education`, `students`, `canada`,
`w-shape`, `calculator`
