import React,{useRef,useState} from 'react';
import {CalendarDays,X} from 'lucide-react';
import packages from './travelPackages.json';
import credits from './packageImageCredits.json';
import './travelPackages.css';

const enquiryLink=p=>'/customize-trip/?'+new URLSearchParams({package:p.title,destination:p.destination,duration:`${p.nights}N / ${p.days}D`});
export default function TravelPackages(){
  const [destination,setDestination]=useState(''),[selected,setSelected]=useState(null);
  const dialog=useRef(null);
  const destinations=[...new Set(packages.map(p=>p.destination))];
  const visible=packages.filter(p=>!destination||p.destination===destination);
  const open=p=>{setSelected(p);dialog.current.showModal();};
  return <main className="travel-packages">
    <section className="wrap package-intro">
      <nav className="package-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Travel Packages</span></nav>
      <p className="package-eyebrow">{packages.length} itineraries</p>
      <h1>Travel Packages</h1>
      <p>Find the right itinerary for your next journey. Explore destinations across India and request a tailored quotation.</p>
    </section>
    <section className="wrap package-catalog" aria-label="Travel package catalogue">
      <div className="package-filters"><label htmlFor="package-destination">Destination</label><select id="package-destination" value={destination} onChange={e=>setDestination(e.target.value)}><option value="">All destinations</option>{destinations.map(d=><option key={d}>{d}</option>)}</select><p role="status">{visible.length} {visible.length===1?'itinerary':'itineraries'}</p></div>
      {destinations.map(d=>{const rows=visible.filter(p=>p.destination===d);return rows.length>0&&<section key={d} className="package-group" aria-label={d}>
        <div className="package-group-heading"><h2>{d}</h2><span>{rows.length} {rows.length===1?'itinerary':'itineraries'}</span></div>
        <div className="package-grid">{rows.map(p=><article className="package-card" key={p.id}>
          <button className="package-photo" onClick={()=>open(p)} aria-label={`View ${p.title}, ${p.nights} nights and ${p.days} days`}><img src={p.image} alt={p.imageAlt} loading="lazy" decoding="async" width="960" height="640"/></button>
          <div className="package-card-body"><p className="package-duration"><CalendarDays size={16} aria-hidden="true"/>{p.nights} nights / {p.days} days</p><h3><button onClick={()=>open(p)}>{p.title}</button></h3>{p.transfer&&<p className="package-transfer">{p.transfer}</p>}<div className="package-card-actions"><button className="package-view" onClick={()=>open(p)}>View package</button><a className="package-quote" href={enquiryLink(p)}>Request quote</a></div></div>
        </article>)}</div>
      </section>;})}
      <details className="package-photo-credits"><summary>Photo credits</summary><ul>{credits.filter(c=>visible.some(p=>p.image===c.image)).map(c=><li key={c.key}><a href={c.source} target="_blank" rel="noreferrer">{c.title}</a> by {c.author} · <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a>. Displayed with a cropped frame.</li>)}</ul></details>
    </section>
    <dialog ref={dialog} className="package-dialog" aria-labelledby="package-dialog-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}>{selected&&<><div className="package-dialog-heading"><h2 id="package-dialog-title">{selected.title}</h2><button aria-label="Close package details" onClick={()=>dialog.current.close()}><X/></button></div><img src={selected.image} alt={selected.imageAlt} width="960" height="640"/><p className="package-duration"><CalendarDays size={16} aria-hidden="true"/>{selected.nights} nights / {selected.days} days</p><p>{selected.destination}</p>{selected.transfer&&<p>{selected.transfer}</p>}<p>Tell us your travel dates and group size. Our team will help you plan the itinerary, accommodation and transfers for your journey.</p><a className="package-quote" href={enquiryLink(selected)}>Request quote</a></>}</dialog>
  </main>;
}
