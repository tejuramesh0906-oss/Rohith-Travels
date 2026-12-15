"use client";

import { useState, type SVGProps } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Send, CheckCircle, Camera, Video, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Input";
import { usePublicSettings } from "@/hooks/useSettings";
import { toast } from "@/components/ui/Toast";
import { contactSchema } from "@/lib/validations";
import { createWhatsAppUrl } from "@/lib/whatsapp";

type ContactFormData = z.infer<typeof contactSchema>;

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const getSocialIcon = (label: string) => {
  switch (label) {
    case "Instagram": return InstagramIcon;
    case "Facebook": return Globe;
    case "YouTube": return Video;
    default: return Globe;
  }
};

export default function ContactPage() {
  const { settings } = usePublicSettings();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    const message = [
      "Hi Rohith Holidays, I have a contact enquiry:",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Subject: ${data.subject}`,
      "",
      `Message: ${data.message}`,
    ].join("\n");

    window.open(createWhatsAppUrl(settings.whatsapp_number, message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    reset();
    toast({ title: "WhatsApp opened", message: "Review your message and tap Send in WhatsApp to deliver it.", type: "success" });
  };

  if (submitted) {
    return (
      <div className="pt-8 pb-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </motion.div>
            <h1 className="font-heading font-bold text-heading-lg text-neutral-900 mb-3">Continue in WhatsApp</h1>
            <p className="text-body-lg text-neutral-500 mb-8">Your message is ready in WhatsApp. Tap Send there to deliver it to our team.</p>
            <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
          </div>
        </div>
      </div>
    );
  }

  const socialLinks = [
    { href: settings.instagram_url, label: "Instagram" },
    { href: settings.facebook_url, label: "Facebook" },
    { href: settings.youtube_url, label: "YouTube" },
  ].filter((link) => link.href);

  return (
    <div className="pt-8 pb-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading font-bold text-display-md text-neutral-900">Get in Touch</h1>
          <p className="text-body-lg text-neutral-500 mt-4">
            Have questions about a trip? Want to plan a custom adventure? We'd love to hear from you.
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <h2 className="font-heading font-semibold text-heading-md text-neutral-900 mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900">Visit Us</h3>
                    <p className="text-body text-neutral-600 mt-1">{settings.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900">Call Us</h3>
                    <a href={`tel:${settings.contact_phone.replace(/\s/g, "")}`} className="text-body text-primary-600 hover:underline mt-1 block">{settings.contact_phone}</a>
                    <p className="text-body-sm text-neutral-500 mt-1">Mon-Sat, 9AM-6PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900">Email Us</h3>
                    <a href={`mailto:${settings.contact_email}`} className="text-body text-primary-600 hover:underline mt-1 block">{settings.contact_email}</a>
                    <p className="text-body-sm text-neutral-500 mt-1">We reply within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {socialLinks.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-card">
                <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = getSocialIcon(social.label);
                    return (
                      <a key={social.label} href={social.href!} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl bg-neutral-100 text-neutral-600 flex items-center justify-center hover:bg-primary-100 hover:text-primary-700 transition-colors" aria-label={social.label}>
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-card">
            <h2 className="font-heading font-semibold text-heading-md text-neutral-900 mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Name" placeholder="John Doe" error={errors.name?.message} {...register("name")} required />
                <Input label="Email" type="email" placeholder="john@example.com" error={errors.email?.message} {...register("email")} required />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Phone" type="tel" placeholder="+91 98765 43210" error={errors.phone?.message} {...register("phone")} required />
                <Input label="Subject" placeholder="Trip enquiry / Custom trip / Other" error={errors.subject?.message} {...register("subject")} required />
              </div>
              <Textarea label="Message" placeholder="Tell us about your travel plans, dates, group size, and any special requirements..." error={errors.message?.message} {...register("message")} required rows={5} />
              <Button type="submit" variant="primary" loading={isSubmitting} className="w-full" size="lg">
                <Send className="w-5 h-5" /> Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
