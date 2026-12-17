
import { planRoute } from "./core.ts";
import { DEMO } from "./demo.ts";
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
export function graficoSvg():string{
  const r=planRoute(DEMO); const max=Math.max(...r.itinerary.map(i=>i.visitMinutes));
  const bars=r.itinerary.map((it,i)=>{const h=Math.round(180*it.visitMinutes/max),x=70+i*105,y=250-h;
    return `<rect x="${x}" y="${y}" width="64" height="${h}" rx="8" fill="#f5c542"/><text x="${x+32}" y="${y-8}" text-anchor="middle" fill="#f7f2e9" font-size="15">${it.visitMinutes} min</text><text x="${x+32}" y="278" text-anchor="middle" fill="#d8cfc0" font-size="12">${esc(it.name.split(" ")[0])}</text><text x="${x+32}" y="296" text-anchor="middle" fill="#f5c542" font-size="12">${it.year}</text>`;}).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 330" font-family="sans-serif"><rect width="720" height="330" fill="#171006"/><text x="36" y="42" fill="#f7f2e9" font-size="24" font-weight="bold">ARA 1301 · visit minutes per stop (route order)</text><line x1="50" y1="250" x2="690" y2="250" stroke="#f5c542"/>${bars}</svg>\n`;
}
