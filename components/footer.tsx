'use client';

import { Instagram, Youtube, Phone, MapPin, Clock } from 'lucide-react';

export function Footer() {
  const phoneNumber = '+91 8329585278';
  const whatsappNumber = '91 8329585278';
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Trust', href: '#trust' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/marvelsalon',
      icon: Instagram,
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com/@marvelsalon',
      icon: Youtube,
    },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          {/* Left Column - Contact Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">
                Contact
              </h3>
              <div className="space-y-6">
                {/* Owner */}
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">Owner</p>
                  <p className="text-base font-medium text-white">ABC Sharma</p>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-start gap-3 group hover:opacity-80 transition-opacity"
                >
                  <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-base font-medium text-white group-hover:text-orange-400 transition-colors">
                      {phoneNumber}
                    </p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Address</p>
                    <p className="text-sm font-medium text-white leading-relaxed">
                      Marvel Unisex Salon
                      <br />
                      Shop No. 12, XYZ
                      <br />
                      Near XYZ Complex
                      <br />
                      Karwand Naka, Shirpur
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Hours</p>
                    <p className="text-sm font-medium text-white">Mon – Sun: 9:00 AM – 9:00 PM</p>
                    <div className="mt-2 inline-flex items-center gap-2 bg-emerald-900/40 text-emerald-300 px-2 py-1 rounded-full text-xs font-medium border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                      Open Daily
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center-Left Column - Social Media */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">
              Follow Us
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-slate-800 text-slate-300 hover:bg-orange-500 hover:text-white transition-all duration-200 flex items-center justify-center group"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Center-Right Column - Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">
              Navigation
            </h3>
            <nav className="space-y-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-slate-400 hover:text-orange-400 transition-colors duration-200 text-sm font-medium py-2 px-1 relative group"
                >
                  {link.name}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-6"></span>
                </a>
              ))}
            </nav>
          </div>

          {/* Right Column - About */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">
              About
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Marvel Unisex Salon is dedicated to providing quality grooming services in a clean,
              comfortable, and welcoming environment. Our skilled professionals ensure every visit
              leaves you looking your best.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Copyright Bar */}
        <div className="text-center">
          <p className="text-slate-500 text-xs font-medium">
            © {currentYear} Marvel Unisex Salon. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
