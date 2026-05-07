"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tagline } from "@/components/pro-blocks/landing-page/tagline";

export function StatsSection4() {
  return (
    <section className="bg-background section-padding-y border-b">
      <div className="container-padding-x container mx-auto">
        <div className="flex flex-col gap-10 md:gap-12">
        <div className="section-title-gap-lg mx-auto flex max-w-xl flex-col items-center text-center">
            <Tagline>Our Impact</Tagline>
            <h2 className="heading-lg text-foreground">Trusted by Hundreds of Businesses</h2>
            <p className="text-muted-foreground">
              We deliver measurable results with proven expertise in web development, IT solutions, and digital transformation.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row">
            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">
                  Successful Projects
                </h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  350+
                </span>

                <p className="text-muted-foreground text-base">
                  Delivered across diverse industries and business sizes
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">Happy Clients</h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  280+
                </span>
                <p className="text-muted-foreground text-base">
                  Long-term partnerships built on trust and results
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">Client Satisfaction</h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  98%
                </span>
                <p className="text-muted-foreground text-base">
                  Consistently exceeding expectations and industry standards
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row">
            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">
                  Meetings analyzed
                </h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  5M+
                </span>

                <p className="text-muted-foreground text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  interdum hendrerit ex vitae sodales.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">Hours saved</h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  500K+
                </span>
                <p className="text-muted-foreground text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  interdum hendrerit ex vitae sodales.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary rounded-xl border-none p-6 shadow-none">
              <CardContent className="flex flex-col gap-2 p-0 md:gap-3">
                <h3 className="text-primary font-semibold">Rating</h3>
                <span className="text-foreground text-3xl font-semibold md:text-4xl">
                  4.85/5
                </span>
                <p className="text-muted-foreground text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                  interdum hendrerit ex vitae sodales.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
