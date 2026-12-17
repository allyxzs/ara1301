
import { readFileSync } from "node:fs";
import { planRoute } from "./core.ts";
import { DEMO } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args=process.argv.slice(2).filter(x=>!x.startsWith("--lang"));
const cmd=args[0]??"demo";
try{
  if(cmd==="--version"||cmd==="version") console.log("ara1301 1.0.0");
  else if(cmd==="demo") console.log(JSON.stringify(planRoute(DEMO),null,2));
  else if(cmd==="plan"){if(!args[1])throw new Error("usage: ara1301 plan <file.json>");
    console.log(JSON.stringify(planRoute(JSON.parse(readFileSync(args[1],"utf8"))),null,2));}
  else if(cmd==="grafico") process.stdout.write(graficoSvg());
  else if(cmd==="serve") serve();
  else {console.error("usage: ara1301 [demo|plan <file.json>|grafico|serve|--version] [--lang en|pt|es]");process.exit(2);}
}catch(e:any){console.error("error:",e.message??e);process.exit(1);}
