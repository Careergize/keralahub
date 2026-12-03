// Public package data comes exclusively from the TravelPackages sheet.
export const packageHref=pack=>`/travel-packages/${pack.slug}/`;
export const packageEnquiryHref=pack=>'/customize-trip/?'+new URLSearchParams({package:pack.title,destination:pack.destination,duration:`${pack.nights}N / ${pack.days}D`});
export const isPackagePath=path=>/^\/(?:travel-packages|holidays|packages)(?:\/|$)/.test(path);
export const packageLines=value=>String(value||'').split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
export function readPackageDays(value){
  try {const days=JSON.parse(value||'[]');return Array.isArray(days)?days.filter(day=>day&&typeof day.title==='string'&&typeof day.description==='string').map(day=>({title:day.title,description:day.description})):[];}catch{return [];}
}
export function packageFromRecord(row){
  return {id:row.ID||'',title:row.Title||'',slug:row.Slug||'',destination:row.Destination||'',nights:Number(row.Nights||0),days:Number(row.Days||1),transfer:row.Transfer||'',description:row.Description||'',image:row['Image URL']||'',imageAlt:row['Image alt']||row.Title||'',credit:row['Image credit']||'',source:row['Image source']||'',license:row['Image license']||'',highlights:packageLines(row.Highlights),plan:{days:readPackageDays(row.Itinerary),inclusions:packageLines(row.Inclusions),exclusions:packageLines(row.Exclusions)}};
}
export function publicPackages(rows=[]){return rows.filter(row=>row.Status==='Published').slice().sort((a,b)=>Number(a['Sort order']||0)-Number(b['Sort order']||0)).map(packageFromRecord);}
export function packageFromPath(path,rows=[]){
  const match=path.match(/^\/(?:travel-packages|holidays|packages)\/([^/]+)\/?$/);
  return match?publicPackages(rows).find(pack=>pack.slug===match[1]):undefined;
}
export function validatePackageRecord(record){
  for(const key of ['Title','Slug','Destination'])if(!String(record[key]||'').trim())throw new Error(key+' is required.');
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.Slug)||record.Slug.length>120)throw new Error('Use a URL slug with lowercase letters, numbers and hyphens (up to 120 characters).');
  if(!/^\d+$/.test(String(record.Nights))||Number(record.Nights)>59)throw new Error('Choose 0 to 59 nights.');
  if(Number(record.Days)!==Number(record.Nights)+1)throw new Error('Days must equal nights plus one.');
  let days;try{days=JSON.parse(record.Itinerary);}catch{throw new Error('Invalid itinerary.');}
  if(!Array.isArray(days)||days.length!==Number(record.Days))throw new Error('Add one itinerary entry for each day.');
  if(days.some(d=>!d||typeof d.title!=='string'||!d.title.trim()||d.title.length>200||typeof d.description!=='string'||!d.description.trim()||d.description.length>4000))throw new Error('Each day needs a title and description.');
  if(record.Itinerary.length>40000)throw new Error('Please shorten the itinerary to 40000 characters.');
  if(!['Draft','Published','Archived'].includes(record.Status))throw new Error('Choose a publication status.');
  return record;
}
