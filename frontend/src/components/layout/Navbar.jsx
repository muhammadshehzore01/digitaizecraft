// D:\digitaizecraft\frontend\src\components\layout\Navbar.jsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Sparkles,
  Cpu,
  MapPin,
  Briefcase,
} from "lucide-react";
import Button from "../ui/Button";

export function Navbar({
  locations = [],
  services = [],
  onOpenQuote,
  currentPath = "/",
}) {

  console.log("Navbar services:", services);
  console.log("Navbar locations:", locations);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const router = useRouter();

  const onNavigate = (url) => {
    router.push(url);
  };

  const industriesList = [
    { name: "Embroidery Shops", slug: "embroidery-shops" },
    { name: "Clothing Brands", slug: "clothing-brands" },
    { name: "Fashion Companies", slug: "fashion-companies" },
    { name: "Sportswear Uniforms", slug: "sportswear" },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-blue-900 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300 border border-blue-400/30">
            <Cpu className="w-6 h-6 text-blue-400" />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-slate-900">
              Digitize<span className="text-blue-600">Craft</span>
            </span>

            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
              Embroidery & Vector
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">

          {/* Services */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors">
              <span>Services</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {activeDropdown === "services" && (
              <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid gap-1 z-50">

                {services.map((item) => (
                  <a
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${item.slug}`);
                      setActiveDropdown(null);
                    }}
                    className="p-2.5 rounded-xl hover:bg-blue-50 transition-colors block"
                  >
                    <div className="text-xs font-bold text-slate-900 hover:text-blue-600">
                      {item.name}
                    </div>

                    <div className="text-[11px] text-slate-500">
                      {item.short_description}
                    </div>
                  </a>
                ))}

              </div>
            )}
          </div>

          {/* Locations */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("locations")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>USA Locations</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {activeDropdown === "locations" && (
              <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid grid-cols-2 gap-1 z-50">

                {locations.map((loc) => (
                  <a
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/locations/${loc.slug}`);
                      setActiveDropdown(null);
                    }}
                    className="p-2 text-xs font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors truncate"
                  >
                    {loc.city}, {loc.state}
                  </a>
                ))}

              </div>
            )}
          </div>

          {/* Industries */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("industries")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors">
              <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
              <span>Industries</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {activeDropdown === "industries" && (
              <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 grid gap-1 z-50">
                {industriesList.map((ind) => (
                  <a
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/industries/${ind.slug}`);
                      setActiveDropdown(null);
                    }}
                    className="p-2.5 text-xs font-semibold text-slate-800 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  >
                    {ind.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/portfolio");
            }}
            className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Portfolio
          </a>

          <a
            href="/blogs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/blogs");
            }}
            className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Blog
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => onOpenQuote?.()}
            icon={Sparkles}
          >
            Get Instant Quote
          </Button>

          <button
            onClick={() => onNavigate("toggle-mobile-menu")}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;