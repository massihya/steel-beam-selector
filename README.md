# Steel Beam Selector

A free steel beam selection tool for architectural and structural technology students.

It checks all 283 Canadian W-shape sections for a simply supported beam under full-span uniform load, following CSA S16:

- Section class (flange and web)
- Bending resistance, Mr
- Shear resistance, Vr
- Unbraced length, Lu
- Deflection under variable load and total load

## Inputs

- Beam span and tributary joist spans
- Dead and variable area loads, plus additional line loads
- Compression-flange bracing condition and brace spacing
- Optional limits on depth, flange width, and nominal mass
- Deflection limits (L/360, L/240, or your own)

## Output

Passing sections ranked three ways: lightest overall, lightest within a depth limit, and shallowest. Every calculation step is shown in the workbook with its code clause, so you can follow the reasoning instead of trusting a black box.

## Verification

- Computed Mr, Vr, section class, and Lu compared with published table values
- All 2,024 tabulated Mr values checked, every section at every unbraced length
- 9 load cases covering different spans, self-weight on and off, and all bracing conditions

## Scope and limits

Simply supported W-shapes, strong-axis bending, full-span uniform load. Not checked: web bearing and crippling, point loads, vibration, torsion, and lateral loads. This is a learning and preliminary sizing tool, not a substitute for a licensed engineer's design.

## Roadmap

- Web version so it runs in a browser with no Excel
- Wood beam and reinforced concrete beam modules
- Worked examples from college courses

Contributions welcome, especially worked examples and section table updates.

Built by Massih Yawar, Architectural Engineering Technician student at NSCC, Halifax.
