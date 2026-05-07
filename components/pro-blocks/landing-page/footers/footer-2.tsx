"use client";

import { Logo } from "@/components/pro-blocks/logo";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer2() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: "Web Development", href: "#" },
      { label: "IT Infrastructure", href: "#" },
      { label: "Cloud Solutions", href: "#" },
      { label: "Cybersecurity", href: "#" },
      { label: "Digital Strategy", href: "#" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "Our Team", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
    ],
    support: [
      { label: "Help Center", href: "#" },
      { label: "Contact Support", href: "#" },
      { label: "Documentation", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Status Page", href: "#" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Security", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@smartwebcare.com",
      href: "mailto:hello@smartwebcare.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Tech Street, San Francisco, CA 94105",
      href: "#",
    },
  ];

  return (
    <footer
      className="bg-slate-900 text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="container-padding-x section-padding-y">
        <div className="container mx-auto">
          {/* Top Section */}
          <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
            {/* Logo & Contact Section */}
            <div className="flex flex-col gap-8 lg:col-span-2">
              <Link href="/" aria-label="Go to homepage">
                <Logo className="brightness-0 invert" />
              </Link>

              {/* Contact Info */}
              <div className="flex flex-col gap-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Link
                      key={index}
                      href={info.href}
                      className="flex items-start gap-3 text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      <IconComponent className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs uppercase text-gray-400">
                          {info.label}
                        </span>
                        <span className="font-medium">{info.value}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Services Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-white">Services</h3>
              <nav className="flex flex-col gap-2">
                {footerLinks.services.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Company Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-white">Company</h3>
              <nav className="flex flex-col gap-2">
                {footerLinks.company.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Support Links */}
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-white">Support</h3>
              <nav className="flex flex-col gap-2">
                {footerLinks.support.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Divider */}
          <Separator className="bg-slate-700 mb-12" role="presentation" />

          {/* Bottom Section */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © {currentYear} Smart Web Care. All rights reserved.
            </p>

            {/* Legal Links */}
            <nav
              className="flex flex-col gap-4 sm:flex-row sm:gap-8"
              aria-label="Legal links"
            >
              {footerLinks.legal.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={`Follow us on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-gray-300 hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <IconComponent className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
