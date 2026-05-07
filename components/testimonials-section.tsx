'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  image: string;
  message: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    image: '/images/testimonial-1.jpg',
    message: 'The salon is extremely clean and hygienic. Felt safe and comfortable throughout my visit. Highly recommended!',
  },
  {
    id: 2,
    name: 'Rajesh Patel',
    image: '/images/testimonial-2.jpg',
    message: 'Amazing service quality! The haircut and styling were exactly what I wanted. Staff is very professional.',
  },
  {
    id: 3,
    name: 'Aisha Khan',
    image: '/images/testimonial-3.jpg',
    message: 'Staff is very polite and professional. They really listen to what you want and deliver excellent results every time.',
  },
];

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.offsetWidth * 0.9;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(index % testimonials.length);
    }
  };

  return (
    <section id="trust" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-balance text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto text-balance">
            Trusted by our happy clients
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6"
            style={{ scrollBehavior: 'smooth', scrollSnapType: 'x mandatory' }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 w-[90vw] snap-center"
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  if (scrollRef.current) {
                    const cardWidth = scrollRef.current.offsetWidth * 0.9;
                    scrollRef.current.scrollTo({
                      left: index * cardWidth,
                      behavior: 'smooth',
                    });
                  }
                }}
                className={`transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-3 h-3 bg-primary'
                    : 'w-2 h-2 bg-border'
                } rounded-full`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="h-full flex flex-col bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Profile Section */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
          <Image
            src={testimonial.image || "/placeholder.svg"}
            alt={testimonial.name}
            fill
            className="rounded-full object-cover"
            sizes="(max-width: 768px) 56px, 64px"
          />
        </div>
        <div>
          <h3 className="font-bold text-foreground text-sm md:text-base">
            {testimonial.name}
          </h3>
          <p className="text-accent text-xs md:text-sm">Verified Customer</p>
        </div>
      </div>

      {/* Message */}
      <p className="text-foreground text-sm md:text-base leading-relaxed flex-grow">
        {testimonial.message}
      </p>

      {/* Rating Stars */}
      <div className="flex gap-1 mt-6 pt-6 border-t border-border">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-4 h-4 md:w-5 md:h-5 fill-accent"
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
