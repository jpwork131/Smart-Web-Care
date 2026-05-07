"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function ContactCtaSection() {
  return (
    <section
      className="container-padding-x section-padding-y bg-background"
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center gap-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 px-6 py-16 text-center md:px-12 md:py-20">
          {/* Icon */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <MessageCircle className="text-primary h-8 w-8" />
          </div>

          {/* Heading */}
          <h2
            id="contact-heading"
            className="heading-md text-foreground"
          >
            Get in Touch
          </h2>

          {/* Description */}
          <p className="text-muted-foreground max-w-md text-base">
            Ready to transform your digital presence? Let&apos;s start a conversation about your project and goals.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button size="lg" className="gap-2">
              <MessageCircle className="h-5 w-5" />
              Chat with WhatsApp
            </Button>
            <a
              href="mailto:hello@smartwebcare.com"
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Or email us →
            </a>
          </div>

          {/* Support Message */}
          <p className="text-xs text-muted-foreground pt-4">
            We typically respond within 1 hour during business hours
          </p>
        </div>
      </div>
    </section>
  );
}
