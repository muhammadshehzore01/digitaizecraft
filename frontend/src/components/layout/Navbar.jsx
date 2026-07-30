"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Cpu,
  MapPin,
  Briefcase,
} from "lucide-react";

import Button from "../ui/Button";

export function Navbar({
  locations = [],
  services = [],
  industries = [],
  onOpenQuote,
}) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const router = useRouter();

  const onNavigate = (url) => {
    router.push(url);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const renderDropdown = (items, type) => {
    if (!items.length) {
      return (
        <div className="px-3 py-2 text-xs text-slate-400">
          No data available
        </div>
      );
    }

    return items.map((item) => {
      const url =
        type === "services"
          ? `/services/${item.slug}`
          : type === "locations"
          ? `/locations/${item.slug}`
          : `/industries/${item.slug}`;

      const label =
        type === "services"
          ? item.name
          : type === "locations"
          ? `${item.city}, ${item.state}`
          : item.title;

      return (
        <a
          key={item.slug}
          href={url}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(url);
          }}
          className="p-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-600"
        >
          {label}
        </a>
      );
    });
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-blue-900 to-indigo-600 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-blue-400" />
          </div>

          <div>
            <div className="text-xl font-black text-slate-900">
              Digitize<span className="text-blue-600">Craft</span>
            </div>

            <div className="text-[10px] text-slate-500 uppercase">
              Embroidery & Vector
            </div>
          </div>
        </a>


        <div className="hidden lg:flex items-center gap-2">

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="px-3 py-2 text-sm hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/about");
            }}
            className="px-3 py-2 text-sm hover:text-blue-600"
          >
            About
          </a>


          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm">
              Services
              <ChevronDown size={16} />
            </button>

            {activeDropdown === "services" && (
              <div className="absolute top-full left-0 w-72 bg-white border rounded-xl shadow-xl p-3 grid">
                {renderDropdown(services, "services")}
              </div>
            )}
          </div>


          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("locations")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm">
              <MapPin size={15} />
              Locations
              <ChevronDown size={16} />
            </button>

            {activeDropdown === "locations" && (
              <div className="absolute top-full left-0 w-80 bg-white border rounded-xl shadow-xl p-3 grid grid-cols-2">
                {renderDropdown(locations, "locations")}
              </div>
            )}
          </div>


          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("industries")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 px-3 py-2 text-sm">
              <Briefcase size={15} />
              Industries
              <ChevronDown size={16} />
            </button>

            {activeDropdown === "industries" && (
              <div className="absolute top-full left-0 w-72 bg-white border rounded-xl shadow-xl p-3 grid">
                {renderDropdown(industries, "industries")}
              </div>
            )}
          </div>


          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/portfolio");
            }}
            className="px-3 py-2 text-sm hover:text-blue-600"
          >
            Portfolio
          </a>


          <a
            href="/blogs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/blogs");
            }}
            className="px-3 py-2 text-sm hover:text-blue-600"
          >
            Blog
          </a>


          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/contact");
            }}
            className="px-3 py-2 text-sm hover:text-blue-600"
          >
            Contact
          </a>

        </div>


        <div className="flex items-center gap-3">

          <Button
            variant="primary"
            size="md"
            icon={Sparkles}
            onClick={() => onOpenQuote?.()}
          >
            Get Instant Quote
          </Button>


          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

        </div>

      </div>


      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white p-5 space-y-3">

          <button onClick={() => onNavigate("/")} className="block">
            Home
          </button>

          <button onClick={() => onNavigate("/about")} className="block">
            About
          </button>

          <div className="font-semibold pt-2">
            Services
          </div>

          {services.map((service) => (
            <button
              key={service.slug}
              onClick={() => onNavigate(`/services/${service.slug}`)}
              className="block pl-3 text-sm"
            >
              {service.name}
            </button>
          ))}


          <div className="font-semibold pt-2">
            Locations
          </div>

          {locations.map((location) => (
            <button
              key={location.slug}
              onClick={() => onNavigate(`/locations/${location.slug}`)}
              className="block pl-3 text-sm"
            >
              {location.city}, {location.state}
            </button>
          ))}


          <div className="font-semibold pt-2">
            Industries
          </div>

          {industries.map((industry) => (
            <button
              key={industry.slug}
              onClick={() => onNavigate(`/industries/${industry.slug}`)}
              className="block pl-3 text-sm"
            >
              {industry.title}
            </button>
          ))}


          <button onClick={() => onNavigate("/portfolio")}>
            Portfolio
          </button>

          <button onClick={() => onNavigate("/blogs")}>
            Blog
          </button>

          <button onClick={() => onNavigate("/contact")}>
            Contact
          </button>

        </div>
      )}

    </nav>
  );
}

export default Navbar;