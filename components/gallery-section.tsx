'use client';

import React from "react"

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: '/images/gallery-1.jpg',
    alt: 'Professional hair styling stations with mirrors and comfortable chairs',
  },
  {
    id: 2,
    src: '/images/gallery-2.jpg',
    alt: 'Hygienic salon wash area with professional shampoo basin setup',
  },
  {
    id: 3,
    src: '/images/gallery-3.jpg',
    alt: 'Clean modern salon reception area with welcoming ambience',
  },
  {
    id: 4,
    src: '/images/gallery-4.jpg',
    alt: 'Professional styling station with organized grooming supplies',
  },
  {
    id: 5,
    src: '/images/gallery-5.jpg',
    alt: 'Clean facial treatment area with professional setup',
  },
  {
    id: 6,
    src: '/images/gallery-6.jpg',
    alt: 'Full view of modern unisex salon interior with multiple stations',
  },
];

export function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleCarouselScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const imageWidth = container.offsetWidth * 0.9;
    const newIndex = Math.round(scrollLeft / imageWidth);
    setCurrentIndex(newIndex);
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-balance">
            Inside Marvel Salon
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A glimpse of our clean & modern space
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div
            className="flex overflow-x-scroll scroll-smooth snap-x snap-mandatory gap-4 pb-4"
            onScroll={handleCarouselScroll}
            style={{ scrollBehavior: 'smooth' }}
          >
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="flex-shrink-0 w-[90vw] aspect-video rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => openLightbox(galleryImages.indexOf(image))}
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                  priority={galleryImages.indexOf(image) < 2}
                />
              </div>
            ))}
          </div>

          {/* Mobile Indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const container = document.querySelector(
                    '[id="gallery"] .overflow-x-scroll'
                  ) as HTMLDivElement;
                  if (container) {
                    const imageWidth = container.offsetWidth * 0.9;
                    container.scrollLeft = imageWidth * index;
                    setCurrentIndex(index);
                  }
                }}
                className={`transition-all duration-300 rounded-full h-2 ${
                  index === currentIndex
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-muted-foreground/40'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-shadow"
              onClick={() => openLightbox(galleryImages.indexOf(image))}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                width={400}
                height={225}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                priority={galleryImages.indexOf(image) < 3}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 rounded-full p-2">
                    <svg
                      className="w-6 h-6 text-foreground"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 13H7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Main Image */}
            <Image
              src={galleryImages[lightboxIndex].src || "/placeholder.svg"}
              alt={galleryImages[lightboxIndex].alt}
              width={1200}
              height={675}
              className="w-full h-full object-cover rounded-lg"
              priority
            />

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
              aria-label="Previous image"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
              aria-label="Next image"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 text-white px-4 py-2 rounded-full text-sm">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
