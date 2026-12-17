
import { test } from "node:test"; import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts"; import { DEMO } from "../src/demo.ts";
test("health, demo, plan and page",async()=>{const srv=criarServidor();
  await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
  const port=(srv.address() as any).port, base=`http://127.0.0.1:${port}`;
  try{
    const h=await (await fetch(base+"/api/health")).json();
    assert.deepEqual(h,{ok:true,agente:"ara1301",porta:13010});
    const d=await (await fetch(base+"/api/demo")).json(); assert.equal(d.result.stops,6);
    const p=await (await fetch(base+"/api/plan",{method:"POST",body:JSON.stringify(DEMO)})).json();
    assert.equal(p.totalMinutes,d.result.totalMinutes);
    const bad=await fetch(base+"/api/plan",{method:"POST",body:"{}"}); assert.equal(bad.status,400);
    const html=await (await fetch(base+"/")).text(); assert.ok(html.includes("ARA 1301"));
  }finally{srv.close();}
});
