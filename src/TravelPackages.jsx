import React,{useState} from 'react';
import {CalendarDays} from 'lucide-react';
import PackageItinerary from './PackageItinerary';
import {packageHref,packageEnquiryHref,packageFromPath,publicPackages} from './packageRoutes';
import {useCollection,mediaUrl,safeUrl} from './siteContent';
import './travelPackages.css';

export default function TravelPackages({path=window.location.pathname}){
  const rows=useCollection('TravelPackages');
  const packages=publicPackages(rows);
  const credits=packages.filter(p=>p.credit).filter((p,i,all)=>all.findIndex(c=>c.image===p.image)===i).map(p=>({key:p.id,image:p.image,title:p.imageAlt,source:p.source,author:p.credit,license:'Image license',licenseUrl:p.license}));
  const [destination,setDestination]=useState(()=>{const requested=new URLSearchParams(window.location.search).get('destination');return requested||'';});
  const destinations=[...new Set(packages.map(p=>p.destination))];
  const effectiveDestination=destinations.includes(destination)?destination:'';
  const visible=packages.filter(p=>!effectiveDestination||p.destination===effectiveDestination);
  const pack=packageFromPath(path,rows);
  if(pack)return <PackageItinerary pack={pack}/>;
  if(path.split('/').filter(Boolean).length>1)return <main className="travel-packages"><section className="wrap package-intro"><h1>Itinerary unavailable</h1><p>Choose another journey from our travel packages.</p><a className="package-view" href="/travel-packages/">All itineraries</a></section></main>;
  return <main className="travel-packages">
    <section className="wrap package-intro">
      <nav className="package-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Travel Packages</span></nav>
      <p className="package-eyebrow">{packages.length} itineraries</p>
      <h1>Travel Packages</h1>
      <p>Find the right itinerary for your next journey. Explore destinations across India and request a tailored quotation.</p>
    </section>
    <section className="wrap package-catalog" aria-label="Travel package catalogue">
      <div className="package-filters"><label htmlFor="package-destination">Destination</label><select id="package-destination" value={effectiveDestination} onChange={e=>setDestination(e.target.value)}><option value="">All destinations</option>{destinations.map(d=><option key={d}>{d}</option>)}</select><p role="status">{visible.length} {visible.length===1?'itinerary':'itineraries'}</p></div>
      {!packages.length&&<p role="status" className="package-empty">Travel packages are being prepared. Please contact us to plan your journey.</p>}
      {destinations.map(d=>{const rows=visible.filter(p=>p.destination===d);return rows.length>0&&<section key={d} className="package-group" aria-label={d}>
        <div className="package-group-heading"><h2>{d}</h2><span>{rows.length} {rows.length===1?'itinerary':'itineraries'}</span></div>
        <div className="package-grid">{rows.map(p=><article className="package-card" key={p.id}>
          <a className="package-photo" href={packageHref(p)} aria-label={`View ${p.title}, ${p.nights} nights and ${p.days} days`}>{mediaUrl(p.image)&&<img src={mediaUrl(p.image)} alt={p.imageAlt} loading="lazy" decoding="async" width="960" height="640"/>}</a>
          <div className="package-card-body"><p className="package-duration"><CalendarDays size={16} aria-hidden="true"/>{p.nights} nights / {p.days} days</p><h3><a href={packageHref(p)}>{p.title}</a></h3>{p.transfer&&<p className="package-transfer">{p.transfer}</p>}<div className="package-card-actions"><a className="package-view" href={packageHref(p)}>View itinerary</a><a className="package-quote" href={packageEnquiryHref(p)}>Request quote</a></div></div>
        </article>)}</div>
      </section>;})}
      <details className="package-photo-credits"><summary>Photo credits</summary><ul>{credits.filter(c=>visible.some(p=>p.image===c.image)).map(c=><li key={c.key}><a href={safeUrl(c.source)||undefined} target="_blank" rel="noreferrer">{c.title}</a> by {c.author} · <a href={safeUrl(c.licenseUrl)||undefined} target="_blank" rel="noreferrer">{c.license}</a>. Displayed with a cropped frame.</li>)}</ul></details>
    </section>
  </main>;
}
