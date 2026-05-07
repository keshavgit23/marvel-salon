"use client";

import { Button } from "@/components/ui/button";
import { CalendarDays, MessageCircle } from "lucide-react";

export function ServicesCTA() {
  const whatsappNumber = "918329585278"; // Replace with actual number
  const whatsappMessage = encodeURIComponent(
    "Hi! I'd like to book an appointment at Marvel Salon."
  );

  const handleBookAppointment = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank"
    );
  };

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-2xl bg-primary/5 border border-primary/10 p-8 md:p-12">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 flex flex-col items-center text-center gap-6">
            {/* Headline */}
            <h3 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              Ready to book an appointment?
            </h3>

            {/* Supporting text */}
            <p className="text-muted-foreground text-lg max-w-md">
              Call or WhatsApp us today for a fresh new look.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <Button
                size="lg"
                onClick={handleBookAppointment}
                className="w-full sm:w-auto px-8 py-6 text-base font-medium rounded-full gap-2"
              >
                <CalendarDays className="w-5 h-5" />
                Book Appointment
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleWhatsApp}
                className="w-full sm:w-auto px-8 py-6 text-base font-medium rounded-full gap-2 border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 bg-transparent"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
