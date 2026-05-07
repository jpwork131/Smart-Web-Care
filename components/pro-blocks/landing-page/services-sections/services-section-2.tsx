"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

export function ServicesSection2() {
  const featuredServices = [
    {
      title: "Custom Web Development",
      subtitle: "Tailored digital solutions",
      description: "We build custom web applications designed specifically for your business needs, using modern frameworks and technologies.",
      features: [
        "Responsive design across all devices",
        "Fast performance optimization",
        "SEO-friendly architecture",
        "Secure and scalable solutions",
        "API integrations & third-party connections",
        "Ongoing support and maintenance",
      ],
    },
    {
      title: "IT Infrastructure Solutions",
      subtitle: "Enterprise-grade systems",
      description: "Complete IT infrastructure design and implementation to support your business operations with reliability and security.",
      features: [
        "Network design and setup",
        "Cloud infrastructure configuration",
        "Server management and optimization",
        "Data backup and disaster recovery",
        "Security protocols and firewalls",
        "24/7 monitoring and support",
      ],
    },
    {
      title: "Digital Transformation",
      subtitle: "Strategic technology planning",
      description: "Strategic consulting to modernize your operations and unlock growth through digital innovation and optimization.",
      features: [
        "Technology assessment & audit",
        "Strategic roadmap development",
        "Process automation implementation",
        "Cloud migration planning",
        "Team training and change management",
        "Performance tracking and optimization",
      ],
    },
  ];

  return (
    <section
      className="container-padding-x section-padding-y bg-secondary/30"
      aria-labelledby="featured-services-heading"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="section-title-gap-lg mb-12 flex flex-col items-center text-center">
          <h2
            id="featured-services-heading"
            className="heading-lg text-foreground"
          >
            Best Selling Services
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base">
            Discover what makes our top services the choice of successful businesses
          </p>
        </div>

        {/* Featured Services Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <Card key={index} className="border bg-card shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="flex flex-col gap-6 p-6">
                {/* Header */}
                <div className="flex flex-col gap-2">
                  <p className="text-primary text-sm font-semibold uppercase tracking-wide">
                    {service.subtitle}
                  </p>
                  <h3 className="text-foreground text-xl font-semibold">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="flex flex-col gap-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="text-primary mt-0.5 h-5 w-5 shrink-0" />
                      <span className="text-card-foreground text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <a
                  href="#"
                  className="text-primary hover:text-primary/80 font-medium transition-colors mt-2"
                >
                  Get started →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
