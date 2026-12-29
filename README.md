# Steel Beam Selector

A free steel beam selection tool for architectural and structural technology students.

**Live demo:** https://massihya.github.io/steel-beam-selector/

![Steel Beam Selector showing the workbook example: W250x80 is the only section passing a 6.25 m unbraced span with a 259 mm depth limit](screenshot.svg)

It checks all 283 Canadian W-shape sections for a simply supported beam under full-span uniform load, following CSA S16:

- Section class (flange and web)
- Bending resistance, Mr
- Shear resistance, Vr
- Unbraced length, Lu
- Deflection under variable load and total load

Use it in the browser with no install, or download the Excel workbook
(`Steel_Beam_Selector_v2.xlsx`) to see every calculation step and formula.

## Inputs

- Beam span and tributary joist spans
- Dead and variable area loads, plus additional line loads
- Beam self-weight included in the loads, or added per section
- Compression-flange bracing: continuous, at a spacing, or end supports only
- Moment gradient option (ω2 = 1.00, or 1.13 for UDL braced at the supports)
- Optional limits on depth, flange width, and nominal mass, plus up to three excluded sections
- Deflection limits (L/360, L/240, or your own), optional absolute cap, whole-mm or exact rounding

## Output

Passing sections ranked three ways, with the governing check and utilization
shown for each:

1. Lightest overall (within your depth, width, mass and exclusion limits)
2. Lightest among sections printed bold in the CISC selection table (an availability hint, not a guarantee)
3. Shallowest, for the least floor depth

You can also check any single section in full: class, Mr/Mf, Vr/Vf,
deflections against their allowables, Lu, and the governing ratio.
Class 4 shapes are flagged for a manual check instead of being designed.

See [examples.md](examples.md) for three worked examples: light load,
heavy load braced at spacing, and a deflection-governed long span. Each
one is a preset button in the web tool, so you can reproduce it in one click.

## Verification

- The web tool's logic is checked against the workbook by
  [`tests/verify.js`](tests/verify.js) (`node tests/verify.js`): six input
  cases including the workbook's preloaded example, pass counts, all three
  rankings, and spot checks of class, Mr, Vr, Lu and deflection. Expected
  values come from recalculating the workbook headlessly.
- Workbook method: computed Mr, Vr, class and Lu compared with published
  table values; all 2,024 tabulated Mr values (every section, every
  unbraced length) reproduced within table rounding; 9 load cases checked
  against a separate implementation with no pass/fail mismatches.

## Scope and limits

Simply supported W-shapes, strong-axis bending, full-span uniform load,
load applied through the shear centre or to a restrained flange.
Not checked: web bearing/crippling, point loads, vibration, torsion,
connections, composite action, continuous spans, or other load combinations.

This is a learning and preliminary sizing tool, not a substitute for a
licensed engineer's design. Verify the code edition and details before
construction. Price and stock need a supplier quote.

## Roadmap

- Wood beam and reinforced concrete beam modules
- More worked examples from college courses
- Point-load and continuous-span cases, if they can be verified the same way

Contributions welcome, especially worked examples and section table
updates. See [CONTRIBUTING.md](CONTRIBUTING.md) and the open issues.

Built by Massih Yawar, Architectural Engineering Technician student at NSCC, Halifax.
