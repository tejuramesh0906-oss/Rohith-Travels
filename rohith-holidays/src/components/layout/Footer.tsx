"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight, Globe, Video, Camera } from "lucide-react";
import Image from "next/image";
import { useSettings } from "@/hooks/useSettings";
import { cn } from "@/lib/utils";

export function Footer() {
  const { settings } = useSettings();

  const getSocialIcon = (label: string) => {
    switch (label) {
      case "Instagram": return Camera;
      case "Facebook": return Globe;
      case "YouTube": return Video;
      default: return Globe;
    }
  };

  const socialLinks = [
    { href: settings.instagram_url, label: "Instagram", show: !!settings.instagram_url },
    { href: settings.facebook_url, label: "Facebook", show: !!settings.facebook_url },
    { href: settings.youtube_url, label: "YouTube", show: !!settings.youtube_url },
  ].filter((link) => link.show);

  const footerLinks = {
    Explore: [
      { href: "/trips", label: "Upcoming Trips" },
      { href: "/gallery", label: "Gallery" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
    ],
    Support: [
      { href: "/contact", label: "Get Help" },
      { href: "/trips", label: "Booking Info" },
      { href: "/contact", label: "FAQs & Support" },
    ],
  };

  return (
    <footer className="bg-neutral-950 text-neutral-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2" aria-label={`${settings.agency_name} - Home`}>
              <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-neutral-800">
                <Image src="/logo.webp" alt="" fill unoptimized className="object-cover" sizes="40px" />
              </div>
              <span className="font-heading font-semibold text-heading-md text-white">
                {settings.agency_name}
              </span>
            </Link>
            <p className="text-body text-neutral-400 max-w-xs leading-relaxed">
              {settings.tagline || "Creating unforgettable travel memories through curated experiences and personal service."}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-3" role="list" aria-label="Social media links">
                {socialLinks.map((social) => {
                  const Icon = getSocialIcon(social.label);
                  return (
                    <a
                      key={social.label}
                      href={social.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-xl bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white transition-all duration-200"
                      aria-label={social.label}
                      role="listitem"
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h3 className="font-heading font-semibold text-heading-sm text-white mb-4">Quick Links</h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3">
                {footerLinks.Explore.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-body-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.label}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-heading-sm text-white mb-4">Contact Us</h3>
            <address className="not-italic space-y-4 text-body-sm text-neutral-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-neutral-500" aria-hidden="true" />
                <p>{settings.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-neutral-500" aria-hidden="true" />
                <a href={`tel:${settings.contact_phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors">
                  {settings.contact_phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-neutral-500" aria-hidden="true" />
                <a href={`mailto:${settings.contact_email}`} className="hover:text-white transition-colors">
                  {settings.contact_email}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-neutral-500">
              © {new Date().getFullYear()} {settings.agency_name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-neutral-500">
              <Link href="/contact" className="hover:text-white transition-colors">Contact & Support</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
