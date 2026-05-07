"use client";

import { Tagline } from "@/components/pro-blocks/landing-page/tagline";
import { Button } from "@/components/ui/button";
import { LinkedinIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FounderSection() {
  return (
    <section className="bg-secondary section-padding-y border-b">
      <div className="container-padding-x container mx-auto">
        {/* Section Title */}
        <div className="section-title-gap-lg mx-auto mb-12 flex max-w-xl flex-col items-center text-center">
          <Tagline>Leadership</Tagline>
          <h2 className="heading-lg text-foreground">
            Meet Our Founder
          </h2>
          <p className="text-muted-foreground text-base">
            Driven by passion for excellence and innovation in digital solutions
          </p>
        </div>

        {/* Founder Card */}
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col items-center gap-8 rounded-2xl bg-background p-8 md:p-12 shadow-lg border border-border">
            {/* Avatar */}
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <Image
                src="/founder.png"
                alt="Jatin Gupta - Founder & CEO"
                fill
                className="object-cover rounded-full border-4 border-primary/20"
                sizes="(max-width: 768px) 128px, 160px"
              />
            </div>

            {/* Founder Info */}
            <div className="flex flex-col gap-4 items-center text-center">
              <div>
                <h3 className="heading-md text-foreground">Jatin Gupta</h3>
                <p className="text-primary font-semibold mt-2">
                  Founder & CEO
                </p>
              </div>
              
              <p className="text-muted-foreground text-base max-w-md leading-relaxed">
                With over a decade of experience in web development and IT solutions, Jatin founded Smart Web Care to deliver exceptional digital transformation services. His vision is to empower businesses of all sizes with cutting-edge technology and strategic consulting.
              </p>

              {/* Key Highlights */}
              <div className="grid grid-cols-3 gap-4 w-full mt-4 py-6 border-y border-border">
                <div className="flex flex-col items-center gap-1">
                  <p className="heading-sm text-primary">10+</p>
                  <p className="text-xs text-muted-foreground">Years Experience</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <p className="heading-sm text-primary">350+</p>
                  <p className="text-xs text-muted-foreground">Projects Done</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <p className="heading-sm text-primary">100%</p>
                  <p className="text-xs text-muted-foreground">Dedication</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-4">
              <Link
                href="https://www.linkedin.com/in/jatinonline/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="gap-2">
                  <LinkedinIcon className="h-4 w-4" />
                  Connect on LinkedIn
                </Button>
              </Link>
              <Button variant="outline">
                Email Jatin
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
