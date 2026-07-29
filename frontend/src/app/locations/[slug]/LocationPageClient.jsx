"use client";
import React, { useState, useEffect } from 'react';
import Metadata from '../../../seo/Metadata';
import JsonLd from '../../../seo/JsonLd';
import BreadcrumbSchema from '../../../seo/BreadcrumbSchema';
import { generateLocalBusinessSchema } from '../../../seo/SchemaGenerator';
import { getLocationBySlug } from '../../../lib/api/locations';
import { getServices } from '../../../lib/api/services';

import GeoHero from '../../../geo/GeoHero';
import GeoContent from '../../../geo/GeoContent';
import GeoServices from '../../../geo/GeoServices';
import GeoFAQ from '../../../geo/GeoFAQ';
import GeoLinks from '../../../geo/GeoLinks';
import Manufacturing from '../../../components/sections/Manufacturing';
import Process from '../../../components/sections/Process';
import CTA from '../../../components/sections/CTA';

export function LocationPage({ slug = 'los-angeles-ca', onOpenQuote, onNavigate }) {
  const [location, setLocation] = useState(null);
  const [services, setServices] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const loc = await getLocationBySlug(slug);
      const srvs = await getServices();
      setLocation(loc);
      setServices(srvs || []);
    }
    fetchData();
  }, [slug]);

  if (!location) return <div className="py-20 text-center text-slate-500">Loading location hub...</div>;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: `${location.city}, ${location.state}`, url: `/locations/${location.slug}` }
  ];

  const localSchema = location.schema_json || generateLocalBusinessSchema(location);

  return (
    <>
      <Metadata 
        title={location.meta_title || `Embroidery Digitizing Services ${location.city} ${location.state}`}
        description={location.meta_description || `Top-rated embroidery digitizing for ${location.city} shops and clothing brands.`}
        image={location.hero_image}
        canonical={`/locations/${location.slug}`}
      />
      {localSchema && <JsonLd schema={localSchema} />}

      <div className="bg-slate-950 px-4 pt-4 text-white">
        <BreadcrumbSchema items={breadcrumbs} />
      </div>

      <GeoHero location={location} onOpenQuote={onOpenQuote} />
      <GeoContent location={location} />
      <GeoServices location={location} services={services} onNavigate={onNavigate} onOpenQuote={onOpenQuote} />
      <Process onOpenQuote={onOpenQuote} />
      <Manufacturing />
      <GeoFAQ location={location} />
      <CTA onOpenQuote={onOpenQuote} />
      <GeoLinks location={location} onNavigate={onNavigate} />
    </>
  );
}

export default LocationPage;
