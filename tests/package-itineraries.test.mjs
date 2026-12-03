import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import test from 'node:test';
import {packageHref,packageEnquiryHref,packageFromPath,isPackagePath,publicPackages,packageFromRecord,validatePackageRecord} from '../src/packageRoutes.js';
const records=JSON.parse(readFileSync(new URL('../../AppsScript/website-seed.json',import.meta.url))).TravelPackages;
const packages=publicPackages(records);
test('all 22 imported packages have unique routes, full itineraries and no prices',()=>{
 assert.equal(packages.length,22);assert.equal(new Set(packages.map(packageHref)).size,22);
 for(const pack of packages){assert.deepEqual(packageFromPath(packageHref(pack),records),pack);assert.deepEqual(packageFromPath('/packages/'+pack.slug,records),pack);assert.deepEqual(packageFromPath('/holidays/'+pack.slug+'/',records),pack);assert(isPackagePath(packageHref(pack)));assert.equal(pack.plan.days.length,pack.days);assert(pack.plan.days.every(d=>d.title&&d.description));assert(pack.plan.inclusions.length&&pack.plan.exclusions.length);assert(!('price' in pack));assert(existsSync(new URL('../public'+pack.image,import.meta.url)));}
});
test('new, edited, draft and deleted sheet records control the public catalogue',()=>{
 const added={...records[0],ID:'new',Title:'New custom trip',Slug:'new-trip',Status:'Published'};let rows=[...records,added];assert.equal(packageFromPath('/travel-packages/new-trip/',rows).title,'New custom trip');
 rows=rows.map(r=>r.ID==='new'?{...r,Itinerary:JSON.stringify(JSON.parse(r.Itinerary).map((d,i)=>i===0?{title:'Custom arrival',description:'A new arrival plan.'}:d))}:r);assert.equal(packageFromPath('/travel-packages/new-trip/',rows).plan.days[0].title,'Custom arrival');
 assert.equal(packageFromPath('/travel-packages/new-trip/',rows.map(r=>r.ID==='new'?{...r,Status:'Draft'}:r)),undefined);
 assert.equal(packageFromPath('/travel-packages/new-trip/',rows.filter(r=>r.ID!=='new')),undefined);assert.deepEqual(publicPackages([]),[]);
});
test('quote requests preserve selected package and duration',()=>{for(const pack of packages){const url=new URL(packageEnquiryHref(pack),'https://example.test');assert.equal(url.pathname,'/customize-trip/');assert.equal(url.searchParams.get('package'),pack.title);assert.equal(url.searchParams.get('destination'),pack.destination);assert.equal(url.searchParams.get('duration'),`${pack.nights}N / ${pack.days}D`);}});
test('editor validates durations and complete itinerary days',()=>{for(const r of records)assert.doesNotThrow(()=>validatePackageRecord(r));assert.throws(()=>validatePackageRecord({...records[0],Slug:'../bad'}));assert.throws(()=>validatePackageRecord({...records[0],Days:'99'}));assert.throws(()=>validatePackageRecord({...records[0],Itinerary:'not JSON'}));assert.throws(()=>validatePackageRecord({...records[0],Itinerary:'[]'}));assert.equal(packageFromRecord({...records[0],Itinerary:'bad'}).plan.days.length,0);});
test('unknown and unrelated routes are unavailable',()=>{assert.equal(packageFromPath('/travel-packages/no-such-trip/',records),undefined);assert.equal(packageFromPath('/travel-packages/leh-ladakh-4n-5d/extra/',records),undefined);assert.equal(isPackagePath('/packages-other/'),false);assert.equal(isPackagePath('/dashboard/packages/'),false);});
