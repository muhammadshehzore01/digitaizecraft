"use client";

import React, { useEffect } from 'react';
import { buildMetadata } from '../lib/api/seo';

export function Metadata({ title, description, image, canonical, type = "website" }) {
  const meta = buildMetadata({ title, description, image, canonical, type });

  useEffect(() => {
    // Dynamically set page title and meta tags
    if (meta.title) {
      document.title = meta.title;
    }

    // Helper function to create or update meta tags
    const setMetaTag = (selector, nameAttr, attrValue, content) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    if (meta.description) {
      setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    }

    // Open Graph
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.openGraph.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.openGraph.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.openGraph.url);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.openGraph.type);
    if (meta.openGraph.images?.[0]?.url) {
      setMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.openGraph.images[0].url);
    }

    // Twitter Card
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', meta.twitter.card);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.twitter.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.twitter.description);

    // Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', meta.canonical);

  }, [meta]);

  return null;
}

export default Metadata;

