"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Users,
} from "lucide-react";

export function ConsultationCtaSection() {
  const benefits = [
    {
      icon: CheckCircle2,
      title: "Custom Strategy",
      description: "Personalized roadmap for your digital goals",
    },
    {
      icon: Users,
      title: "Expert Consultation",
      description: "Meet with our experienced advisors",
    },
    {
      icon: Clock,
      title: "Quick Timeline",
      description: "30-minute focused strategy session",
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Pick a time that works for you",
    },
  ];

  // Simulate available slots
  const totalSlots = 20;
  const bookedSlots = 14;
  const availableSlots = totalSlots - bookedSlots;
  const progressPercentage = (bookedSlots / totalSlots) * 100;

  return (
    <section
      className="container-padding-x section-padding-y bg-gradient-to-r from-primary/5 to-primary/10"
      aria-labelledby="consultation-heading"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col gap-4">
              <p className="text-primary font-semibold uppercase tracking-wide text-sm">
                Limited Availability
              </p>
              <h2
                id="consultation-heading"
                className="heading-lg text-foreground"
              >
                Book Your Free Consultation
              </h2>
              <p className="text-muted-foreground text-base">
                Only {availableSlots} consultation slots remaining this month. Schedule your 30-minute strategy session with our experts today.
              </p>
            </div>

            {/* Availability Bar */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Available Slots
                </span>
                <span className="text-sm text-muted-foreground">
                  {bookedSlots}/{totalSlots}
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-secondary">
                <div
                  className="h-3 rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                  role="progressbar"
                  aria-valuenow={bookedSlots}
                  aria-valuemin={0}
                  aria-valuemax={totalSlots}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {availableSlots} slot{availableSlots !== 1 ? "s" : ""} available
              </p>
            </div>

            {/* CTA Button */}
            <Button size="lg" className="w-full sm:w-auto">
              Schedule Your Consultation
            </Button>
          </div>

          {/* Right Column - Benefits */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card
                  key={index}
                  className="border bg-white/50 backdrop-blur-sm"
                >
                  <CardContent className="flex flex-col gap-3 p-5">
                    {/* Icon */}
                    <IconComponent className="text-primary h-6 w-6" />

                    {/* Content */}
                    <div className="flex flex-col gap-1">
                      <h3 className="text-foreground font-semibold text-sm">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground text-xs">
                        {benefit.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
