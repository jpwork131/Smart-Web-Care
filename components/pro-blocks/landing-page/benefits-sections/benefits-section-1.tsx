"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Award,
  Clock,
  Zap,
  TrendingUp,
  DollarSign,
  Users,
} from "lucide-react";

export function BenefitsSection1() {
  const benefits = [
    {
      icon: Award,
      title: "Industry Expertise",
      description: "10+ years delivering excellence in web development and IT solutions",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Always available when you need us with dedicated support team",
    },
    {
      icon: Zap,
      title: "Custom Solutions",
      description: "Tailored strategies built specifically for your business needs",
    },
    {
      icon: TrendingUp,
      title: "Proven Results",
      description: "Documented success with measurable ROI for every project",
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "Clear, upfront costs with no hidden fees or surprises",
    },
    {
      icon: Users,
      title: "Dedicated Team",
      description: "Your own account manager ensuring seamless communication",
    },
  ];

  return (
    <section
      className="container-padding-x section-padding-y bg-background"
      aria-labelledby="benefits-heading"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="section-title-gap-lg mb-12 flex flex-col items-center text-center">
          <h2
            id="benefits-heading"
            className="heading-lg text-foreground"
          >
            Why Choose Smart Web Care
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base">
            We combine cutting-edge technology with strategic thinking to deliver results that exceed expectations
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card
                key={index}
                className="border bg-card hover:shadow-md transition-shadow"
              >
                <CardContent className="flex flex-col gap-4 p-6">
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <IconComponent className="text-primary h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-foreground font-semibold">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
