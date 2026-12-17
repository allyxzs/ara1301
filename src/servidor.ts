
import { createServer } from "node:http";
import { planRoute } from "./core.ts";
import { DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA=13010;
const json=(res:any,code:number,obj:any)=>{res.writeHead(code,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(obj));};
export function criarServidor(){
  return createServer((req,res)=>{
    const url=new URL(req.url??"/","http://127.0.0.1");
    if(req.method==="GET"&&url.pathname==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(PAGINA);return;}
    if(req.method==="GET"&&url.pathname==="/api/health")return json(res,200,{ok:true,agente:"ara1301",porta:PORTA});
    if(req.method==="GET"&&url.pathname==="/api/demo")return json(res,200,{input:DEMO,result:planRoute(DEMO)});
    if(req.method==="POST"&&url.pathname==="/api/plan"){
      let body=""; req.on("data",c=>{body+=c; if(body.length>1_000_000)req.destroy();});
      req.on("end",()=>{try{json(res,200,planRoute(JSON.parse(body)));}catch(e:any){json(res,400,{error:String(e.message??e)});}});
      return;
    }
    json(res,404,{error:"not found"});
  });
}
export function serve(){criarServidor().listen(PORTA,"127.0.0.1",()=>console.log(`ARA 1301 at http://127.0.0.1:${PORTA}`));}
