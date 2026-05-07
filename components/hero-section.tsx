import { Button } from "@/components/ui/button";
import { MapPin, Star, Users, Wallet } from "lucide-react";
import Image from "next/image";

const features = [
  { icon: Users, label: "Unisex Salon" },
  { icon: Star, label: "Skilled Professionals" },
  { icon: Wallet, label: "Affordable Pricing" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/salon-hero.jpg"
          alt="Marvel Salon interior - modern unisex salon"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm border border-background/20 text-background mb-8">
            <MapPin className="h-4 w-4" />
            <span className="text-sm font-medium">
              Karwand Naka, Shirpur
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-background tracking-tight mb-6 text-balance">
            Marvel Salon
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-background/90 mb-8 max-w-xl mx-auto leading-relaxed text-pretty">
            Your trusted destination for premium hair styling, grooming, and
            beauty services. Where style meets perfection for everyone.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10">
            {features.map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm border border-background/20"
              >
                <feature.icon className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-background">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 py-6 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <a href="#contact">Book Appointment Now</a>
          </Button>

          {/* Trust Indicator */}
          <p className="mt-8 text-sm text-background/70">
            Trusted by 500+ happy customers in Shirpur
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-background/70">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-background/30 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
