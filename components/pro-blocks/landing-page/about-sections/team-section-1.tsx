"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function TeamSection1() {
  const teamMembers = [
    {
      name: "David Park",
      role: "CEO & Web Development Lead",
      initials: "DP",
      image: "/DavidPark.png",
    },
    {
      name: "Monica Kurt",
      role: "CTO & IT Solutions Lead",
      initials: "MK",
      image: "/MonicaKurt.png",
    },
    {
      name: "Sarah Chen",
      role: "Head of Design",
      initials: "SC",
      image: "/Hero.png",
    },
    {
      name: "James Wilson",
      role: "Cloud Infrastructure Specialist",
      initials: "JW",
      image: "/universal-search.png",
    },
  ];

  return (
    <section
      className="container-padding-x section-padding-y bg-secondary/30"
      aria-labelledby="team-heading"
    >
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="section-title-gap-lg mb-16 flex flex-col items-center text-center">
          <h2
            id="team-heading"
            className="heading-lg text-foreground"
          >
            The Experts Behind Smart Web Care
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base">
            Meet the talented team dedicated to your digital success
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 place-items-center">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 text-center"
            >
              {/* Avatar */}
              <Avatar className="h-32 w-32 border-4 border-primary/20">
                <AvatarImage
                  src={member.image}
                  alt={member.name}
                  className="object-cover"
                />
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {member.initials}
                </AvatarFallback>
              </Avatar>

              {/* Name & Role */}
              <div className="flex flex-col gap-1">
                <h3 className="text-foreground text-lg font-semibold">
                  {member.name}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
