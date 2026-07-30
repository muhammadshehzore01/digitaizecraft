"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";

import Metadata from "../seo/Metadata";
import JsonLd from "../seo/JsonLd";
import { generateOrganizationSchema } from "../seo/SchemaGenerator";

import Hero from "../components/sections/Hero";
import Intro from "../components/sections/Intro";
import Services from "../components/sections/Services";
import Industries from "../components/sections/Industries";
import Process from "../components/sections/Process";
import Manufacturing from "../components/sections/Manufacturing";
import Materials from "../components/sections/Materials";
import Portfolio from "../components/sections/Portfolio";
import Gallery from "../components/sections/Gallery";
import Videos from "../components/sections/Videos";
import FAQ from "../components/sections/FAQ";
import Testimonials from "../components/sections/Testimonials";
import BlogPreview from "../components/sections/BlogPreview";
import CTA from "../components/sections/CTA";
import InternalLinks from "../components/sections/InternalLinks";

import { getServices } from "../lib/api/services";
import { getPortfolio } from "../lib/api/portfolio";
import { getBlogs } from "../lib/api/blogs";
import { getIndustries } from "../lib/api/pages";


export function HomePage({ onOpenQuote }) {

  const router = useRouter();

  const onNavigate = (url) => {
    if (url) {
      router.push(url);
    }
  };


  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [industries, setIndustries] = useState([]);


  useEffect(() => {

    async function loadData() {

      try {

        const [
          srvData,
          portData,
          blogData,
          industryData
        ] = await Promise.all([
          getServices(),
          getPortfolio(),
          getBlogs(),
          getIndustries()
        ]);


        setServices(
          Array.isArray(srvData)
            ? srvData
            : []
        );

        setPortfolio(
          Array.isArray(portData)
            ? portData
            : []
        );

        setBlogs(
          Array.isArray(blogData)
            ? blogData
            : []
        );

        setIndustries(
          Array.isArray(industryData)
            ? industryData
            : []
        );


      } catch (error) {

        console.error(
          "Homepage data loading failed:",
          error
        );

        setServices([]);
        setPortfolio([]);
        setBlogs([]);
        setIndustries([]);

      }

    }


    loadData();

  }, []);



  const orgSchema = generateOrganizationSchema();



  return (
    <>

      <Metadata
        title="DigitizeCraft | Enterprise Embroidery Digitizing & Vector Service"
        description="America's premier embroidery digitizing service. 2-4 hr rush turnaround, 100% test-sewn Tajima DST & Wilcom EMB files for 1,200+ USA shops."
        canonical="/"
      />


      <JsonLd schema={orgSchema} />


      <Hero
        onOpenQuote={onOpenQuote}
      />


      {/* <Intro /> */}


      <Services
        services={services}
        onNavigate={onNavigate}
        onOpenQuote={onOpenQuote}
      />


      {/* <Industries
        industries={industries}
        onNavigate={onNavigate}
      /> */}


      {/* <Process
        onOpenQuote={onOpenQuote}
      /> */}


      {/* <Manufacturing /> */}


      <Materials />


      <Portfolio
        portfolio={portfolio}
        onNavigate={onNavigate}
        onOpenQuote={onOpenQuote}
      />


      <Gallery />


      {/* <Videos /> */}


      <Testimonials />


      <FAQ />


      <BlogPreview
        blogs={blogs}
        onNavigate={onNavigate}
      />


      <CTA
        onOpenQuote={onOpenQuote}
      />


      <InternalLinks
        onNavigate={onNavigate}
      />

    </>
  );
}


export default HomePage;