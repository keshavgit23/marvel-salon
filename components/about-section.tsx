'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AboutSection() {
  const highlights = [
    'Skilled & Certified Professionals',
    'Clean & Hygienic Environment',
    'Affordable Pricing',
    'Personalized Grooming Experience',
  ];

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Main Content Container */}
        <div className="max-w-2xl mx-auto">
          {/* Heading */}
          <h2 className="text-4xl md:text-4xl font-bold text-foreground text-center mb-6 text-balance">
            Your Trusted Unisex Salon
          </h2>

          {/* Description */}
          <p className="text-lg text-muted-foreground text-center leading-relaxed mb-8">
            We are a unisex salon offering quality grooming services for both men and women. Focused on hygiene, comfort, and personalized care, we aim to deliver a relaxing and satisfying experience for every customer. Our skilled professionals ensure you leave looking your best and feeling confident.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center mb-12">
            <Button
              onClick={scrollToServices}
              size="lg"
              className="rounded-full px-8 py-6 text-base font-semibold"
            >
              Explore Our Services
            </Button>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 border border-border"
              >
                <div className="flex shrink-0 mt-1">
                  <Check className="w-6 h-6 text-primary stroke-[2.5]" />
                </div>
                <span className="text-foreground font-medium text-sm md:text-base">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
