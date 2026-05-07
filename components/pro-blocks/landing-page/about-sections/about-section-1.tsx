"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Target,
  Heart,
} from "lucide-react";

export function AboutSection1() {
  const highlights = [
    {
      icon: CheckCircle2,
      title: "Quality First",
      description: "We never compromise on quality, delivering excellence in every project",
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Our strategies are focused on delivering measurable business outcomes",
    },
    {
      icon: Heart,
      title: "Client Partnership",
      description: "We treat your success as our own, building long-term relationships",
    },
  ];

  return (
    <section
      className="container-padding-x section-padding-y bg-background"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col gap-4">
              <p className="text-primary font-semibold uppercase tracking-wide text-sm">
                About Smart Web Care
              </p>
              <h2 id="about-heading" className="heading-lg text-foreground">
                Building Digital Success Stories
              </h2>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-base leading-relaxed">
              Smart Web Care was founded with a simple mission: to transform businesses through technology. With over a decade of experience in web development and IT solutions, we&apos;ve helped hundreds of companies achieve their digital goals.
            </p>

            <p className="text-muted-foreground text-base leading-relaxed">
              We believe in partnership, not just transactions. Your success is our success, and we&apos;re committed to providing exceptional service, transparent communication, and innovative solutions that drive real business value.
            </p>

            {/* CTA Button */}
            <div className="flex items-center gap-4 pt-2">
              <Button size="lg">
                Learn More
              </Button>
              <a
                href="#"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                View our case studies →
              </a>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="flex flex-col gap-4">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <Card
                  key={index}
                  className="border bg-card hover:shadow-md transition-shadow"
                >
                  <CardContent className="flex gap-4 p-5">
                    {/* Icon */}
                    <div className="shrink-0">
                      <IconComponent className="text-primary h-6 w-6" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-foreground font-semibold">
                        {highlight.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {highlight.description}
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
