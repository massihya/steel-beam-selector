/*
 * Verifies the web tool in index.html against Steel_Beam_Selector_v2.xlsx.
 *
 * Expected values below were obtained by recalculating the workbook
 * headlessly (LibreOffice) for six input cases, including the workbook's
 * preloaded example, and reading the Calc sheet values back.
 * Run: node tests/verify.js
 */
"use strict";
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const mod = { exports: {} };
new Function("module", "exports", script)(mod, mod.exports);
const { SECTIONS, selectBeam } = mod.exports;

let checks = 0, failures = 0;
function ok(cond, label, detail) {
  checks++;
  if (!cond) { failures++; console.log("FAIL", label, detail || ""); }
}
function near(actual, expected, label, tol = 1e-9) {
  ok(actual !== null && Math.abs(actual - expected) <= Math.max(tol, Math.abs(expected) * tol),
     label, `js=${actual} workbook=${expected}`);
}

const base = { span: 6.25, leftJoist: 0, rightJoist: 0, deadArea: 0, varArea: 0,
  addDead: 12.3, addVar: 17.4, selfWeight: "Within loads", bracing: "End supports",
  braceSpacing: "", omega2: "Conservative (1.00)", maxDepth: 259, maxWidth: "", maxMass: "",
  exclude1: "", exclude2: "", exclude3: "", varDeflLimit: 360, totalDeflLimit: 240,
  deflCap: "", deflRounding: "Whole mm", Fy: 345, E: 200000, G: 77000, phi: 0.9, g: 9.81, kv: 5.34 };

const cases = {
  workbook: { over: {}, pass: 1,
    lightest: ["W250x80"], bold: [], shallowest: ["W250x80"] },
  light: { over: { span: 4.5, leftJoist: 3, rightJoist: 3, deadArea: 1.2, varArea: 1.9,
      addDead: 0, addVar: 0, selfWeight: "Add by section", bracing: "Continuous", maxDepth: "" },
    pass: 274, lightest: ["W250x18", "W200x19", "W310x21", "W200x22", "W250x22"],
    bold: ["W250x18", "W200x19", "W310x21"], shallowest: ["W150x30", "W150x37", "W200x36"] },
  heavy: { over: { span: 9, leftJoist: 6, rightJoist: 6, deadArea: 3.5, varArea: 4.8,
      addDead: 5, addVar: 0, selfWeight: "Add by section", bracing: "At spacing",
      braceSpacing: 1500, maxDepth: "" },
    pass: 175, lightest: ["W610x92", "W610x101", "W530x109", "W610x113", "W530x123"],
    bold: ["W610x92", "W610x101", "W610x113"], shallowest: ["W310x253", "W310x283", "W310x313"] },
  deflection: { over: { span: 10, leftJoist: 4, rightJoist: 4, deadArea: 1.0, varArea: 2.4,
      addDead: 0, addVar: 0, selfWeight: "Add by section", bracing: "Continuous", maxDepth: "" },
    pass: 218, lightest: ["W460x60", "W530x66", "W410x67", "W460x68", "W530x72"],
    bold: ["W460x60", "W530x66", "W530x74"], shallowest: ["W250x149", "W250x167", "W310x107"] },
  omega: { over: { omega2: "UDL between supports (1.13)" }, pass: 1,
    lightest: ["W250x80"], bold: [], shallowest: ["W250x80"] },
  exactcap: { over: { deflCap: 20, deflRounding: "Exact", maxDepth: "", selfWeight: "Add by section" },
    pass: 223, lightest: ["W360x64", "W360x72", "W530x72", "W310x74", "W410x74"],
    bold: ["W610x82", "W610x92", "W610x101"], shallowest: ["W250x101", "W250x115", "W250x131"] },
};

ok(SECTIONS.length === 283, "283 sections embedded", SECTIONS.length);
for (const [name, c] of Object.entries(cases)) {
  const res = selectBeam({ ...base, ...c.over });
  ok(!res.error, `${name}: no input error`, res.error);
  ok(res.passCount === c.pass, `${name}: pass count`, `js=${res.passCount} workbook=${c.pass}`);
  ok(res.class4Count === 1, `${name}: one Class 4 flagged`, res.class4Count);
  const names = (list) => list.map((r) => r.name).join(",");
  ok(names(res.lightest) === c.lightest.join(","), `${name}: lightest ranking`, names(res.lightest));
  ok(names(res.bold) === c.bold.join(","), `${name}: bold ranking`, names(res.bold));
  ok(names(res.shallowest) === c.shallowest.join(","), `${name}: shallowest ranking`, names(res.shallowest));
}

// Spot checks against recalculated Calc values for the preloaded workbook example:
// [section, flangeClass, webClass, class, M0, Mu, Mr, Lu, Vr, Mf, Vf, deflVar, deflTot, governingRatio, governingCheck, result]
const spots = [
  ["W250x80", 2, 1, 2, 376.05, 442.171472576845, 296.529013672233, 4127.29982232626, 493.143552,
   202.5146484375, 129.609375, 13.7185293530661, 23.4161104474749, 0.900619632595188, "Total deflection", "Pass"],
  ["W410x39", 2, 2, 2, 251.85, 57.6008312952412, 51.840748165717, 1731.39853440419, 480.034927940402,
   202.5146484375, 129.609375, 13.7185293530661, 23.4161104474749, 3.90647619108679, "Bending", "Depth limit"],
  ["W610x101", 1, 1, 1, 1000.5, 530.787280756935, 477.708552681242, 2891.35073092869, 1297.514295,
   202.5146484375, 129.609375, 2.26247997184074, 3.86181926227989, 0.423929291826247, "Bending", "Depth limit"],
  ["W100x19", 1, 1, 1, 35.535, 20.23902870334, 18.215125833006, 1933.43839673982, 154.230318,
   202.5146484375, 129.609375, 363.137541698808, 619.838217727276, 23.8399314510491, "Total deflection", "Fail: Total deflection"],
  ["W150x22", 4, 1, 4, 54.855, 28.7490568721812, 0, null, 180.666288,
   202.5146484375, 129.609375, 144.044558207194, 245.869159698486, 999, "Bending", "Class 4 - check manually"],
];
const wb = selectBeam(base);
for (const [name, fc, wc, cls, M0, Mu, Mr, Lu, Vr, Mf, Vf, dv, dt, gov, govCheck, result] of spots) {
  const r = wb.rows.find((x) => x.name === name);
  ok(r.flangeClass === fc && r.webClass === wc && r.sectionClass === cls, `${name}: classes`,
     `js=${r.flangeClass}/${r.webClass}/${r.sectionClass} workbook=${fc}/${wc}/${cls}`);
  near(r.M0, M0, `${name}: M0`); near(r.Mu, Mu, `${name}: Mu`); near(r.Mr, Mr, `${name}: Mr`);
  if (Lu === null) ok(r.Lu === null, `${name}: Lu n/a`, r.Lu); else near(r.Lu, Lu, `${name}: Lu`);
  near(r.Vr, Vr, `${name}: Vr`); near(r.Mf, Mf, `${name}: Mf`); near(r.Vf, Vf, `${name}: Vf`);
  near(r.deflVar, dv, `${name}: deflection variable`); near(r.deflTot, dt, `${name}: deflection total`);
  near(r.governingRatio, gov, `${name}: governing ratio`);
  ok(r.governingCheck === govCheck && r.result === result, `${name}: governing/result`,
     `js=${r.governingCheck}/${r.result} workbook=${govCheck}/${result}`);
}

// Input validation mirrors the workbook messages
ok(selectBeam({ ...base, span: 0 }).error.startsWith("Check span"), "validation: span");
ok(selectBeam({ ...base, bracing: "At spacing", braceSpacing: 99999 }).error.startsWith("Brace spacing"), "validation: brace spacing");
ok(selectBeam({ ...base, exclude1: "W999x1" }).error.startsWith("Exclusions"), "validation: exclusion");

console.log(`${checks - failures}/${checks} checks passed`);
if (failures) { console.log(`${failures} FAILURES`); process.exit(1); }
console.log("Web logic matches the recalculated workbook values.");
