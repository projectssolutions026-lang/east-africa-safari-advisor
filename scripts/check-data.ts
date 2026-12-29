import {destinations,itineraries,guides,routes} from '../src/data/content.ts';
const fail=(m:string)=>{console.error(`DATA CHECK FAILED: ${m}`);process.exitCode=1;};
for(const [label,items] of [['destinations',destinations],['itineraries',itineraries],['guides',guides],['routes',routes]] as const){
 const slugs=items.map((x:any)=>x.slug); if(new Set(slugs).size!==slugs.length) fail(`Duplicate ${label} slug`);
 for(const item of items as any[]) if(!item.summary && !item.scenery) fail(`Missing summary: ${item.slug}`);
}
console.log(`Starter dataset check: ${destinations.length} destinations, ${itineraries.length} itineraries, ${guides.length} guides, ${routes.length} routes.`);
console.log('Reminder: official park fee/permit sources, unique long-form content and image licensing checks are separate launch gates.');
