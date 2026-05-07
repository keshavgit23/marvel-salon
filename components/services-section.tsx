"use client";

import { useRef, useState, useEffect } from "react";
import {
  Scissors,
  Sparkles,
  Droplets,
  Wind,
  Palette,
  User,
  Heart,
  Smile,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ServicesCTA } from "./services-cta";

interface Service {
  name: string;
  tagline: string;
  icon: LucideIcon;
  isPopular?: boolean;
}

const menServices: Service[] = [
  { name: "Haircut", tagline: "Sharp styles, clean finish", icon: Scissors, isPopular: true },
  { name: "Beard Styling", tagline: "Define your look", icon: User, isPopular: true },
  { name: "Beard Trimming", tagline: "Neat & precise grooming", icon: Scissors },
  { name: "Beard Shaving", tagline: "Smooth, professional shave", icon: Droplets },
  { name: "Hair Color", tagline: "Natural & trendy shades", icon: Palette },
  { name: "Hair Spa", tagline: "Relax, repair, refresh", icon: Sparkles },
  { name: "Hair Blow Dry", tagline: "Style that lasts", icon: Wind },
  { name: "Hair Wash", tagline: "Fresh & clean feel", icon: Droplets },
];

const womenServices: Service[] = [
  { name: "Full Body Waxing", tagline: "Smooth skin, long-lasting", icon: Sparkles, isPopular: true },
  { name: "Full Leg Waxing", tagline: "Silky smooth finish", icon: Heart },
  { name: "Face Waxing", tagline: "Gentle & precise", icon: Smile },
  { name: "Face Bleach", tagline: "Instant glow", icon: Sparkles, isPopular: true },
  { name: "Haircut", tagline: "Styled to suit you", icon: Scissors },
  { name: "Hair Color", tagline: "Vibrant & elegant tones", icon: Palette },
  { name: "Hair Spa", tagline: "Deep nourishment", icon: Sparkles },
  { name: "Hair Blow Dry", tagline: "Perfect finishing touch", icon: Wind },
];

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <div className="relative flex-shrink-0 w-44 md:w-auto bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
      {service.isPopular && (
        <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-medium px-2 py-0.5 rounded-full">
          Popular
        </span>
      )}
      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h4 className="font-semibold text-foreground mb-1 text-balance">{service.name}</h4>
      <p className="text-sm text-muted-foreground leading-snug">{service.tagline}</p>
    </div>
  );
}

function ServiceCarousel({
  services,
  title,
}: {
  services: Service[];
  title: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const calculateMaxIndex = () => {
      const cardWidth = 176 + 16; // w-44 (176px) + gap-4 (16px)
      const visibleCards = Math.floor(el.clientWidth / cardWidth);
      setMaxIndex(Math.max(0, services.length - visibleCards));
    };

    calculateMaxIndex();
    window.addEventListener("resize", calculateMaxIndex);
    return () => window.removeEventListener("resize", calculateMaxIndex);
  }, [services.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const cardWidth = 176 + 16;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(index, maxIndex));
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [maxIndex]);

  return (
    <div className="mb-12">
      <h3 className="text-xl font-semibold text-foreground mb-6 px-4 md:px-0">
        {title}
      </h3>

      {/* Mobile Carousel */}
      <div className="md:hidden">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {services.map((service, index) => (
            <div key={index} className="snap-start">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>

        {/* Scroll Indicators */}
        <div className="flex justify-center gap-1.5 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-24 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-12 px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-balance">
            Professional care for everyone — quality styling at affordable prices
          </p>
        </div>

        {/* Men's Services */}
        <ServiceCarousel services={menServices} title="Men's Services" />

        {/* Women's Services */}
        <ServiceCarousel services={womenServices} title="Women's Services" />

        {/* CTA Block */}
        <ServicesCTA />
      </div>
    </section>
  );
}
