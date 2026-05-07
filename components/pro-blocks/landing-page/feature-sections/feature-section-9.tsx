"use client";

import { Bot, Plug, BarChart3, TextSearch } from "lucide-react";
import { Tagline } from "@/components/pro-blocks/landing-page/tagline";

export function FeatureSection9() {
  return (
    <section
      className="bg-secondary section-padding-y border-b"
      id="how-it-works"
    >
      <div className="container-padding-x container mx-auto flex flex-col gap-10 md:gap-12">
        <div className="section-title-gap-lg mx-auto flex max-w-2xl flex-col items-center text-center">
          <Tagline>Our Tech Stack</Tagline>
          <h2 className="heading-lg text-foreground">
            Built with Cutting-Edge Technologies
          </h2>
          <p className="text-muted-foreground text-base">
            We use industry-leading technologies and frameworks to build scalable, secure, and performant solutions for your business.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="bg-background flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-[0px_0px_0px_4px_rgba(30,144,255,0.1)]">
              <Plug className="text-primary h-5 w-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground font-semibold">Frontend</h3>
              <p className="text-muted-foreground text-sm">
                React & Next.js for modern, responsive interfaces
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="bg-background flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-[0px_0px_0px_4px_rgba(30,144,255,0.1)]">
              <Bot className="text-primary h-5 w-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground font-semibold">Backend</h3>
              <p className="text-muted-foreground text-sm">
                Node.js & Python for robust server solutions
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="bg-background flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-[0px_0px_0px_4px_rgba(30,144,255,0.1)]">
              <BarChart3 className="text-primary h-5 w-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground font-semibold">Database</h3>
              <p className="text-muted-foreground text-sm">
                Supabase, Firebase & MongoDB for data management
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-5 text-center">
            <div className="bg-background flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-[0px_0px_0px_4px_rgba(30,144,255,0.1)]">
              <TextSearch className="text-primary h-5 w-5" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground font-semibold">Cloud & DevOps</h3>
              <p className="text-muted-foreground text-sm">
                AWS, Azure & GCP for secure infrastructure
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
