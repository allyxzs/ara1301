
import { test } from "node:test"; import assert from "node:assert/strict";
import { planRoute, haversineKm } from "../src/core.ts"; import { DEMO } from "../src/demo.ts";
test("demo route covers every stop once",()=>{const r=planRoute(DEMO);
  assert.equal(r.stops,6); assert.equal(new Set(r.order).size,6); assert.equal(r.order[0],"Riverside Chapel");});
test("totals add up",()=>{const r=planRoute(DEMO);
  assert.equal(r.totalMinutes,r.visitMinutes+r.walkMinutes); assert.equal(r.visitMinutes,205);
  assert.ok(r.distanceKm>0&&r.distanceKm<5);});
test("span, themes and eras",()=>{const r=planRoute(DEMO);
  assert.equal(r.spanYears,214); assert.equal(r.oldest,1748); assert.ok(r.themes.includes("work"));
  assert.equal(r.eras["before-1800"],1); assert.equal(r.storyCoveragePct,100);});
test("warnings flag accessibility",()=>{assert.ok(planRoute(DEMO).warnings.some(w=>w.includes("Rail Station")));});
test("haversine zero and known distance",()=>{const s=DEMO.stops[0];
  assert.equal(haversineKm(s,s),0); assert.ok(Math.abs(haversineKm({lat:0,lon:0} as any,{lat:0,lon:1} as any)-111.19)<0.1);});
test("validation rejects bad input",()=>{assert.throws(()=>planRoute({stops:[]}));
  assert.throws(()=>planRoute({stops:[{name:"X",year:1900,minutes:10,lat:999,lon:0}]}));
  assert.throws(()=>planRoute({stops:[{name:"X",year:1900,minutes:0,lat:0,lon:0}]}));});
test("single stop route",()=>{const r=planRoute({stops:[{name:"Only",year:2000,theme:"t",minutes:15,lat:0,lon:0,story:"A sufficiently long story."}]});
  assert.equal(r.totalMinutes,15); assert.equal(r.distanceKm,0); assert.equal(r.narrativeScore>0,true);});
test("missing story lowers coverage and warns",()=>{const r=planRoute({stops:[
  {name:"A",year:1900,theme:"t",minutes:10,lat:0,lon:0},{name:"A",year:1910,theme:"t",minutes:10,lat:0,lon:0.01}]});
  assert.equal(r.storyCoveragePct,0); assert.ok(r.warnings.some(w=>w.startsWith("duplicate-name")));});
