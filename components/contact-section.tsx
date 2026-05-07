'use client';

import { Phone, MessageCircle, MapPin, Clock, ExternalLink } from 'lucide-react';

export function ContactSection() {
  const phoneNumber = '919529016157';
  const whatsappNumber = '918329585278';
  const googleMapsEmbed = 
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3715.87588995555!2d74.8891342!3d21.3553901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdf335b50392343%3A0x4b8dea1d9bbb243c!2sGolu's%20Enrich%20Unisex%20Salon!5e0!3m2!1sen!2sin!4v1778074300134!5m2!1sen!2sin";
  const googleMapsLink = `https://maps.google.com/?q=${encodeURIComponent("Golu's Enrich Unisex Salon")}  `;

  const isOpenToday = true; // You can make this dynamic based on current time

  return (
    <section id="contact" className="py-24 bg-secondary scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            We're ready to take care of your next look.
          </p>
        </div>

        {/* Mobile View (Stacked) & Desktop View (Two Column) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Contact Details */}
          <div className="space-y-8">
            {/* WhatsApp Button */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Marvel%20Salon.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full px-6 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl transition-colors duration-200 gap-3 shadow-lg hover:shadow-xl"
            >
              <MessageCircle className="w-6 h-6" />
              <span className="text-lg">Book on WhatsApp</span>
            </a>

            {/* Call Now Button */}
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center justify-center w-full px-6 py-4 bg-primary hover:bg-opacity-90 text-primary-foreground font-semibold rounded-2xl transition-colors duration-200 gap-3 shadow-md hover:shadow-lg"
            >
              <Phone className="w-6 h-6" />
              <span className="text-lg">Call Now</span>
            </a>

            {/* Phone Number Display */}
            <div className="flex items-center gap-3 pt-2">
              <Phone className="w-5 h-5 text-primary flex shrink-0" />
              <a
                href={`tel:${phoneNumber}`}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors"
              >
                {phoneNumber}
              </a>
            </div>

            {/* Address */}
            <div className="space-y-3 pt-4">
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 hover:bg-white/50 p-4 rounded-lg transition-colors duration-200"
              >
                <MapPin className="w-6 h-6 text-primary flex shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground text-base">Marvel Unisex Salon</p>
                  <p className="text-muted-foreground text-sm">Shop No. XYZ, Near XYZ Complex</p>
                  <p className="text-muted-foreground text-sm">Karwand Naka, Shirpur</p>
                  <p className="text-muted-foreground text-sm">Maharashtra, India</p>
                  <p className="text-primary text-xs mt-2 inline-flex items-center gap-1">
                    Open in Google Maps
                    <ExternalLink className="w-3 h-3" />
                  </p>
                </div>
              </a>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-lg p-6 space-y-4 border border-border">
              <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary flex shrink-0" />
                <h3 className="font-semibold text-foreground text-lg">Business Hours</h3>
              </div>
              <div className="space-y-2">
                <p className="text-foreground font-medium">Mon – Sun: 9:00 AM – 9:00 PM</p>
                {isOpenToday && (
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium border border-green-200">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    Open Today
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Google Map */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-96 lg:h-full lg:min-h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border">
              <iframe
                src={googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Marvel Salon Location"
              ></iframe>
            </div>
            <a
              href={googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-primary font-medium hover:underline text-sm"
            >
              View full map on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
