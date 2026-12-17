
// core.ts — local-history walking-route planner (pure, testable, stdlib only).
export interface Stop { name:string; year:number; theme:string; minutes:number; lat:number; lon:number; story?:string; accessible?:boolean }
export interface RouteInput { town?:string; stops:Stop[]; startName?:string }
const r2=(x:number)=>Math.round(x*100)/100;
export function haversineKm(a:Stop,b:Stop):number{
  const R=6371, rad=(d:number)=>d*Math.PI/180;
  const dLat=rad(b.lat-a.lat), dLon=rad(b.lon-a.lon);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));
}
export function validate(input:any):RouteInput{
  if(!input||!Array.isArray(input.stops)||input.stops.length===0) throw new Error("stops must be a non-empty array");
  for(const s of input.stops){
    if(!s||typeof s.name!=="string"||!s.name.trim()) throw new Error("every stop needs a name");
    if(!Number.isFinite(s.year)||s.year<0||s.year>2100) throw new Error(`invalid year for ${s.name}`);
    if(!Number.isFinite(s.minutes)||s.minutes<=0) throw new Error(`invalid minutes for ${s.name}`);
    if(!Number.isFinite(s.lat)||s.lat<-90||s.lat>90||!Number.isFinite(s.lon)||s.lon<-180||s.lon>180)
      throw new Error(`invalid coordinates for ${s.name}`);
    s.theme=typeof s.theme==="string"&&s.theme.trim()?s.theme:"general";
  }
  return input as RouteInput;
}
export function planRoute(raw:any){
  const input=validate(raw); const stops=input.stops;
  const start=stops.find(s=>s.name===input.startName)??[...stops].sort((x,y)=>x.year-y.year)[0];
  const remaining=new Set(stops); const order:Stop[]=[start]; remaining.delete(start);
  let distanceKm=0; const legs:{from:string;to:string;km:number;walkMinutes:number}[]=[];
  while(remaining.size){
    const cur=order[order.length-1];
    let best:Stop|null=null,bestKm=Infinity;
    for(const s of remaining){const km=haversineKm(cur,s); if(km<bestKm){bestKm=km;best=s;}}
    legs.push({from:cur.name,to:best!.name,km:r2(bestKm),walkMinutes:Math.round(bestKm/5*60)});
    distanceKm+=bestKm; order.push(best!); remaining.delete(best!);
  }
  const visitMinutes=stops.reduce((t,s)=>t+s.minutes,0);
  const walkMinutes=legs.reduce((t,l)=>t+l.walkMinutes,0);
  const years=stops.map(s=>s.year), spanYears=Math.max(...years)-Math.min(...years);
  const themes=[...new Set(stops.map(s=>s.theme))].sort();
  const withStory=stops.filter(s=>s.story&&s.story.trim().length>=12).length;
  let reversals=0; for(let i=1;i<order.length;i++) if(order[i].year<order[i-1].year) reversals++;
  const eras={"before-1800":0,"1800s":0,"1900s":0,"2000s":0} as Record<string,number>;
  for(const y of years) eras[y<1800?"before-1800":y<1900?"1800s":y<2000?"1900s":"2000s"]++;
  const narrativeScore=Math.max(0,Math.min(100,Math.round(
    35*(withStory/stops.length)+25*Math.min(1,themes.length/5)+25*Math.min(1,spanYears/200)
    +15*(order.length>1?1-reversals/(order.length-1):1))));
  const warnings:string[]=[];
  if(visitMinutes+walkMinutes>480) warnings.push("long-day: over 8 hours with walking");
  for(const s of stops) if(!s.story||s.story.trim().length<12) warnings.push(`missing-story: ${s.name}`);
  const seen=new Set<string>(); for(const s of stops){const k=s.name.toLowerCase();
    if(seen.has(k)) warnings.push(`duplicate-name: ${s.name}`); seen.add(k);}
  for(const s of stops) if(s.accessible===false) warnings.push(`check-accessibility: ${s.name}`);
  let clock=0;
  const itinerary=order.map((s,i)=>{const leg=i?legs[i-1].walkMinutes:0; clock+=leg;
    const item={step:i+1,name:s.name,year:s.year,theme:s.theme,visitMinutes:s.minutes,
      arriveAfterMinutes:clock,story:s.story??""}; clock+=s.minutes; return item;});
  return {town:input.town??"",stops:stops.length,order:order.map(s=>s.name),
    chronological:[...stops].sort((x,y)=>x.year-y.year).map(s=>s.name),legs,itinerary,
    visitMinutes,walkMinutes,totalMinutes:visitMinutes+walkMinutes,distanceKm:r2(distanceKm),
    spanYears,oldest:Math.min(...years),newest:Math.max(...years),themes,eras,
    storyCoveragePct:Math.round(100*withStory/stops.length),yearReversals:reversals,
    narrativeScore,warnings};
}
