"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Tagline } from "@/components/pro-blocks/landing-page/tagline";

export function FaqSection2() {
  return (
    <section
      className="bg-background section-padding-y border-b"
      aria-labelledby="faq-heading"
      id="faq"
    >
      <div className="container-padding-x container mx-auto">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Left Column */}
          <div className="section-title-gap-lg flex flex-1 flex-col">
            {/* Category Tag */}
            <Tagline>FAQ</Tagline>
            {/* Main Title */}
            <h1 id="faq-heading" className="heading-lg text-foreground">
              Common Questions About Our Services
            </h1>
            {/* Section Description */}
            <p className="text-muted-foreground">
              Have questions about our web development, IT solutions, or digital services? We&apos;ve compiled answers to help you understand what we offer. Can&apos;t find your answer?{" "}
              <Link href="#" className="text-primary underline">
                Get in touch.
              </Link>
            </p>
          </div>

          {/* Right Column */}
          <div className="flex flex-1 flex-col gap-8">
            {/* General FAQ Section */}
            <div className="flex flex-col gap-2">
              {/* Section Title */}
              <h2 className="text-foreground text-lg font-semibold md:text-xl">
                General
              </h2>
              {/* FAQ Accordion */}
              <Accordion
                type="single"
                collapsible
                aria-label="General FAQ items"
              >
                {/* FAQ Item 1 */}
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left">
                    What types of websites do you build?
                  </AccordionTrigger>
                  <AccordionContent>
                    We design and develop custom websites for businesses of all
                    sizes, including e-commerce platforms, content sites, web
                    applications, and corporate portals. Each site is tailored
                    to your specific needs with responsive design, fast
                    performance, and SEO optimization built in.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 2 */}
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left">
                    How long does a typical web project take?
                  </AccordionTrigger>
                  <AccordionContent>
                    Project timelines vary based on complexity and scope. A
                    standard business website typically takes 4-8 weeks, while
                    custom web applications may take 2-6 months. We provide
                    detailed project timelines during the initial consultation
                    and keep you updated throughout the development process.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 3 */}
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left">
                    Do you offer ongoing website maintenance?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes, absolutely. We offer flexible monthly maintenance plans
                    that include security updates, performance monitoring,
                    content updates, and technical support. Our maintenance
                    services keep your website running smoothly and protect
                    against security vulnerabilities.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 4 */}
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-left">
                    What technologies do you work with?
                  </AccordionTrigger>
                  <AccordionContent>
                    We work with modern, industry-standard technologies including
                    React, Next.js, Node.js, Python, cloud platforms (AWS, Azure,
                    Google Cloud), and various databases. We choose the right
                    tech stack based on your project requirements to ensure
                    scalability, performance, and maintainability.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* IT & Support FAQ Section */}
            <div className="flex flex-col gap-2">
              {/* Section Title */}
              <h2 className="text-foreground text-lg font-semibold md:text-xl">
                IT Solutions & Support
              </h2>
              {/* FAQ Accordion */}
              <Accordion
                type="single"
                collapsible
                aria-label="IT Services FAQ items"
              >
                {/* FAQ Item 1 */}
                <AccordionItem value="billing-1">
                  <AccordionTrigger className="text-left">
                    What IT services are included in the Professional plan?
                  </AccordionTrigger>
                  <AccordionContent>
                    Our Professional plan includes infrastructure setup, network
                    security configuration, cloud solution implementation, data
                    backup and disaster recovery planning, and unlimited technical
                    support. We tailor the services to your specific business
                    requirements and IT environment.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 2 */}
                <AccordionItem value="billing-2">
                  <AccordionTrigger className="text-left">
                    Do you provide 24/7 support?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes, Professional plan customers receive 24/7 priority
                    support with guaranteed response times. We monitor systems
                    round-the-clock and have an on-call team for critical issues.
                    For Starter customers, we offer business hours support with
                    emergency escalation available.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 3 */}
                <AccordionItem value="billing-3">
                  <AccordionTrigger className="text-left">
                    Are your solutions scalable for growing businesses?
                  </AccordionTrigger>
                  <AccordionContent>
                    Absolutely. We design all solutions with growth in mind using
                    cloud-native architecture and scalable databases. As your
                    business grows, your systems can expand without major
                    overhauls. We conduct quarterly reviews to optimize performance
                    and identify growth opportunities.
                  </AccordionContent>
                </AccordionItem>

                {/* FAQ Item 4 */}
                <AccordionItem value="billing-4">
                  <AccordionTrigger className="text-left">
                    How do you ensure data security?
                  </AccordionTrigger>
                  <AccordionContent>
                    We implement enterprise-grade security practices including
                    encryption, regular security audits, compliance with GDPR and
                    industry standards, regular backups, and disaster recovery
                    planning. Our infrastructure uses leading cloud providers with
                    their security certifications.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
