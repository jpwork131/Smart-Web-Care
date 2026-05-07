"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Code,
  Server,
  Cloud,
  Shield,
  Wrench,
  Compass,
} from "lucide-react";

export function ServicesSection1() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern technologies and best practices",
    },
    {
      icon: Server,
      title: "IT Infrastructure",
      description: "Robust systems and networks designed for reliability and performance",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Seamless migration and management of your operations to the cloud",
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Enterprise-grade security protecting your data and digital assets",
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      description: "Ongoing updates, monitoring, and technical support for peace of mind",
    },
    {
      icon: Compass,
      title: "Digital Strategy",
      description: "Strategic consulting to guide your digital transformation journey",
    },
  ];

  return (
    <section
      className="container-padding-x section-padding-y bg-background"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="section-title-gap-lg mb-12 flex flex-col items-center text-center">
          <h2
            id="services-heading"
            className="heading-lg text-foreground"
          >
            Let&apos;s Empower Your Digital Presence
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base">
            Comprehensive solutions across web development, IT infrastructure, and digital strategy
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card
                key={index}
                className="border bg-card hover:shadow-lg hover:border-primary/50 transition-all duration-300"
              >
                <CardContent className="flex flex-col gap-4 p-6">
                  {/* Icon Container */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <IconComponent className="text-primary h-7 w-7" />
                  </div>

                  {/* Title */}
                  <h3 className="text-foreground text-lg font-semibold">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <a
                    href="#"
                    className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
                  >
                    Learn more →
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
