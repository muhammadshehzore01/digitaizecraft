// // D:\digitaizecraft\frontend\src\app\services\[slug]\page.jsx
// "use client";

// import React, { useState, useEffect } from "react";
// import Metadata from "../../../seo/Metadata";
// import JsonLd from "../../../seo/JsonLd";
// import BreadcrumbSchema from "../../../seo/BreadcrumbSchema";
// import { generateServiceSchema } from "../../../seo/SchemaGenerator";
// import { getServiceBySlug, getServices } from "../../../lib/api/services";

// import Container from "../../../components/ui/Container";
// import Badge from "../../../components/ui/Badge";
// import Button from "../../../components/ui/Button";
// import BeforeAfterSlider from "../../../components/ui/BeforeAfterSlider";

// import Process from "../../../components/sections/Process";
// import Manufacturing from "../../../components/sections/Manufacturing";
// import Materials from "../../../components/sections/Materials";
// import FAQ from "../../../components/sections/FAQ";
// import CTA from "../../../components/sections/CTA";

// import {
//   Clock,
//   ShieldCheck,
//   Zap,
//   CheckCircle2,
//   Sparkles
// } from "lucide-react";

// export function ServicePage({ slug, onOpenQuote, onNavigate }) {
//   const [service, setService] = useState(null);
//   const [allServices, setAllServices] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       if (!slug) {
//         console.error("SERVICE SLUG MISSING");
//         return;
//       }

//       const srv = await getServiceBySlug(slug);

//       const list = await getServices();

//       setService(srv);
//       setAllServices(list || []);
//     }

//     fetchData();
//   }, [slug]);

//   if (!service) {
//     return (
//       <div className="py-20 text-center text-slate-500">
//         Loading service specs...
//       </div>
//     );
//   }

//   const breadcrumbs = [
//     { name: "Home", url: "/" },
//     { name: "Services", url: "/services" },
//     { name: service.name, url: `/services/${service.slug}` }
//   ];

//   const serviceSchema = service.schema_json || generateServiceSchema(service);

//   return (
//     <>
//       <Metadata
//         title={service.meta_title || `${service.name} | DigitizeCraft`}
//         description={service.meta_description || service.short_description}
//         image={service.hero_image}
//         canonical={`/services/${service.slug}`}
//       />

//       {serviceSchema && <JsonLd schema={serviceSchema} />}

//       <section className="bg-slate-950 text-white pt-12 pb-16 border-b border-slate-800 bg-grid-pattern relative overflow-hidden">
//         <Container>
//           <BreadcrumbSchema items={breadcrumbs} />

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
//             <div className="lg:col-span-7 space-y-6">
//               <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
//                 <Sparkles className="w-4 h-4 text-amber-300" />
//                 <span>Enterprise Service Specification</span>
//               </div>

//               <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
//                 {service.name}
//               </h1>

//               <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
//                 {service.description || service.short_description}
//               </p>

//               <div className="flex flex-wrap items-center gap-4 text-xs font-semibold pt-2">
//                 <Badge variant="gold" className="text-sm px-4 py-1.5">
//                   Starting at {service.starting_price}
//                 </Badge>

//                 <span className="flex items-center gap-1.5 text-slate-300">
//                   <Clock className="w-4 h-4 text-blue-400" />
//                   Turnaround: {service.turnaround}
//                 </span>

//                 <span className="flex items-center gap-1.5 text-slate-300">
//                   <ShieldCheck className="w-4 h-4 text-emerald-400" />
//                   100% Machine Test Sewn
//                 </span>
//               </div>

//               <div className="pt-4 flex items-center gap-4">
//                 <Button
//                   variant="primary"
//                   size="lg"
//                   onClick={onOpenQuote}
//                   icon={Zap}
//                 >
//                   Order This Digitizing Service
//                 </Button>
//               </div>
//             </div>

//             <div className="lg:col-span-5">
//               <BeforeAfterSlider
//                 beforeImage="https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=800&q=80"
//                 afterImage={
//                   service.hero_image ||
//                   "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80"
//                 }
//                 beforeLabel="Original Vector Logo"
//                 afterLabel="Digitized Stitch Preview"
//               />
//             </div>
//           </div>
//         </Container>
//       </section>

//       <section className="py-16 bg-white border-b border-slate-200">
//         <Container>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-slate-900">
//                 Key Digitizing Specifications
//               </h2>

//               <ul className="space-y-3 text-sm text-slate-700">
//                 {service.features?.map((feat, idx) => (
//                   <li
//                     key={idx}
//                     className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80"
//                   >
//                     <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
//                     <span>{feat}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="space-y-6">
//               <h2 className="text-2xl font-bold text-slate-900">
//                 Popular Garment Applications
//               </h2>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                 {service.popular_types?.map((type, idx) => (
//                   <div
//                     key={idx}
//                     className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/80 text-sm font-semibold text-slate-900 flex items-center gap-2"
//                   >
//                     <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
//                     {type}
//                   </div>
//                 ))}
//               </div>

//               <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
//                 <h3 className="font-bold text-base">
//                   Included Machine Formats
//                 </h3>

//                 <p className="text-xs text-slate-300 leading-relaxed">
//                   Tajima (.DST), Wilcom Master (.EMB), Barudan (.DAT), Brother (.PES), Melco (.EXP), Pulse (.PXF). Includes free thread color run sheets.
//                 </p>

//                 <Button
//                   variant="gold"
//                   size="sm"
//                   onClick={onOpenQuote}
//                   className="w-full"
//                 >
//                   Upload Artwork for {service.name}
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </Container>
//       </section>

//       <Process onOpenQuote={onOpenQuote} />
//       <Manufacturing />
//       <Materials />
//       <FAQ />
//       <CTA onOpenQuote={onOpenQuote} />
//     </>
//   );
// }

// export default ServicePage;





import ServicePage from "./ServicePage";

export default async function Page({ params }) {
  const { slug } = await params;

  return (
    <ServicePage slug={slug} />
  );
}