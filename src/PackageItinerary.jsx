import React from 'react';
import {CalendarDays,MapPin,Check,X} from 'lucide-react';
import {packageEnquiryHref} from './packageRoutes';
import {mediaUrl,safeUrl} from './contentModel';
import './packageItinerary.css';

export default function PackageItinerary({pack}){
  const plan=pack.plan;
  const middleDays=plan.days.slice(1,-1);
  const highlights=pack.highlights.length?pack.highlights:(middleDays.length?middleDays:plan.days).slice(0,3).map(day=>day.title);
  return <main className="travel-packages itinerary-page"><div className="wrap">
    <nav className="package-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/travel-packages/">Travel Packages</a><span aria-hidden="true">/</span><span aria-current="page">{pack.title}</span></nav>
    <section className="itinerary-hero" aria-labelledby="itinerary-title"><div className="itinerary-hero-copy">
      <a className="itinerary-destination" href={'/travel-packages/?'+new URLSearchParams({destination:pack.destination})}><MapPin size={16} aria-hidden="true"/>{pack.destination}</a>
      <h1 id="itinerary-title">{pack.title}</h1>
      <dl className="itinerary-facts"><div><dt><CalendarDays size={16} aria-hidden="true"/>Duration</dt><dd>{pack.nights} {pack.nights===1?'night':'nights'} / {pack.days} {pack.days===1?'day':'days'}</dd></div></dl>
      {pack.transfer&&<p className="itinerary-transfer">{pack.transfer}</p>}
      {pack.description&&<p className="itinerary-transfer">{pack.description}</p>}
      <h2 className="itinerary-highlights-title">On this itinerary</h2><ul className="itinerary-highlights">{highlights.map((title,i)=><li key={i}><Check size={16} aria-hidden="true"/>{title}</li>)}</ul>
      <div className="itinerary-hero-actions"><a className="package-quote" href={packageEnquiryHref(pack)}>Request a quotation</a><a className="package-view" href="#day-by-day">Explore itinerary</a></div>
    </div><figure className="itinerary-hero-photo">{mediaUrl(pack.image)&&<img src={mediaUrl(pack.image)} alt={pack.imageAlt} width="960" height="640" fetchPriority="high"/>}</figure></section>
    <section id="day-by-day" className="itinerary-days" aria-labelledby="itinerary-days-title"><p className="package-eyebrow">Day by day</p><h2 id="itinerary-days-title">The itinerary</h2><ol>{plan.days.map((day,i)=><li key={i}><p className="itinerary-day-number">Day {i+1}</p><div><h3>{day.title}</h3><p>{day.description}</p></div></li>)}</ol></section>
    <section className="itinerary-details" aria-labelledby="itinerary-inclusions-title"><p className="package-eyebrow">The details</p><h2 id="itinerary-inclusions-title">What is and is not included</h2><div className="itinerary-inclusion-grid">{[['Included',plan.inclusions,Check],['Not included',plan.exclusions,X]].map(([title,items,Icon])=><section className="itinerary-inclusion-panel" key={title} aria-label={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}><Icon size={17} aria-hidden="true"/><span>{item}</span></li>)}</ul></section>)}</div><p className="itinerary-booking-note">The final itinerary, accommodation, meals and included services will be confirmed in your quotation. Visits and activities depend on local access, weather and availability.</p></section>
    <section className="itinerary-enquiry"><div><h2>Make this journey yours</h2><p>Share your dates and group size. We’ll help bring your travel plans together.</p></div><a className="package-quote" href={packageEnquiryHref(pack)}>Request a quotation</a></section>
    <nav className="itinerary-return" aria-label="More packages"><a className="package-view" href={'/travel-packages/?'+new URLSearchParams({destination:pack.destination})}>More in {pack.destination}</a><a className="package-view" href="/travel-packages/">All itineraries</a></nav>
    {pack.credit&&<p className="itinerary-photo-credit">Photo: <a href={safeUrl(pack.source)||undefined} target="_blank" rel="noreferrer">{pack.credit}</a> · <a href={safeUrl(pack.license)||undefined} target="_blank" rel="noreferrer">Image license</a>. Cropped for display.</p>}
  </div></main>;
}
