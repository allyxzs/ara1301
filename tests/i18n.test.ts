
import { test } from "node:test"; import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs"; import { PAGINA } from "../src/pagina.ts";
function dicts(){const m=PAGINA.match(/const I18N=(\{.*?\});let lang/s); assert.ok(m); return JSON.parse(m[1]);}
test("trilingual dictionaries share exact keys",()=>{const d=dicts();
  assert.deepEqual(Object.keys(d.pt).sort(),Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(),Object.keys(d.en).sort());
  for(const L of ["en","pt","es"]) for(const v of Object.values(d[L])) assert.ok(String(v).length>0);});
test("selector, localStorage and English default",()=>{assert.ok(PAGINA.includes('data-lang="en"'));
  assert.ok(PAGINA.includes('data-lang="pt"')); assert.ok(PAGINA.includes('data-lang="es"'));
  assert.ok(PAGINA.includes("localStorage.getItem('ara1301-lang')||'en'"));
  assert.ok(PAGINA.includes("localStorage.setItem('ara1301-lang'"));
  assert.ok(PAGINA.includes("document.documentElement.lang"));});
test("three READMEs exist and cross-link",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
  assert.ok(existsSync(f),f); const s=readFileSync(f,"utf8");
  assert.ok(s.includes("README.pt-BR.md")&&s.includes("README.es.md")&&s.includes("assets/demo.gif"));}});
