"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema, type SettingsFormData } from "@/lib/validations";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_SETTINGS } from "@/types/settings";
import { cn } from "@/lib/utils";
import type { Database } from "@/types/database";
import { toast } from "@/components/ui/Toast";

type SettingsInsert = Database["public"]["Tables"]["settings"]["Insert"];

export function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema) as any,
    defaultValues: DEFAULT_SETTINGS,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    const supabase = createClient();
    // @ts-ignore - Supabase type inference issue
    const { data } = await supabase.from("settings").select("*");
    if (data) {
      const settingsObj: Partial<SettingsFormData> = {};
      (data as any[]).forEach((s) => {
        // @ts-ignore - Supabase type inference issue
        settingsObj[s.key as keyof SettingsFormData] = s.value as SettingsFormData[keyof SettingsFormData];
      });
      reset({ ...DEFAULT_SETTINGS, ...settingsObj });
    }
    setLoading(false);
  };

  const onSubmit = async (data: SettingsFormData) => {
    setSaving(true);
    try {
      const supabase = createClient();
      const updates = Object.entries(data).map(([key, value]) =>
        // @ts-ignore - Supabase type inference issue
        supabase.from("settings").upsert({ key, value, updated_at: new Date().toISOString() })
      );
      const results = await Promise.all(updates);
      const failed = results.find((result) => result.error);
      if (failed?.error) throw new Error(failed.error.message);
      toast({ title: "Settings saved", message: "Your site details have been updated.", type: "success" });
    } catch (error) {
      toast({ title: "Could not save settings", message: error instanceof Error ? error.message : "Please try again.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-neutral-100 rounded-xl h-12" />
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl" noValidate>
      <section className="space-y-6">
        <header className="pb-4 border-b border-neutral-100">
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Agency Information</h3>
          <p className="text-body text-neutral-500 mt-1">Basic details shown across the site</p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="Agency Name"
            placeholder="Rohith Holidays"
            error={errors.agency_name?.message}
            {...register("agency_name")}
            required
          />

          <Input
            label="Tagline"
            placeholder="Unforgettable journeys, crafted for you"
            error={errors.tagline?.message}
            {...register("tagline")}
          />
        </div>

        <Textarea
          label="Address"
          placeholder="Full address for footer and contact page"
          error={errors.address?.message}
          {...register("address")}
          rows={3}
        />
      </section>

      <section className="space-y-6">
        <header className="pb-4 border-b border-neutral-100">
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Contact Details</h3>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="Contact Email"
            type="email"
            placeholder="info@rohithholidays.com"
            error={errors.contact_email?.message}
            {...register("contact_email")}
          />

          <Input
            label="Contact Phone"
            placeholder="+91 99458 88552"
            error={errors.contact_phone?.message}
            {...register("contact_phone")}
          />
        </div>

        <Input
          label="WhatsApp Number (with country code)"
          placeholder="+919945888552"
          error={errors.whatsapp_number?.message}
          {...register("whatsapp_number")}
          required
          helperText="Used for booking enquiries. Format: +919945888552"
        />
      </section>

      <section className="space-y-6">
        <header className="pb-4 border-b border-neutral-100">
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900">WhatsApp Message Template</h3>
          <p className="text-body text-neutral-500 mt-1">
            Placeholders: {"{name}"}, {"{phone}"}, {"{seats}"}, {"{trip_title}"}, {"{dates}"}, {"{price}"}, {"{inclusions}"}, {"{exclusions}"}, {"{pack_list}"}, {"{meeting_point}"}, {"{trip_url}"}
          </p>
        </header>

        <Textarea
          label="Template"
          placeholder="Hi {name}! Thanks for your interest in {trip_title}..."
          error={errors.whatsapp_template?.message}
          {...register("whatsapp_template")}
          required
          rows={5}
        />
      </section>

      <section className="space-y-6">
        <header className="pb-4 border-b border-neutral-100">
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Social Media</h3>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="Instagram URL"
            placeholder="https://instagram.com/yourhandle"
            error={errors.instagram_url?.message}
            {...register("instagram_url")}
          />

          <Input
            label="Facebook URL (optional)"
            placeholder="https://facebook.com/yourpage"
            error={errors.facebook_url?.message}
            {...register("facebook_url")}
          />

          <Input
            label="YouTube URL (optional)"
            placeholder="https://youtube.com/@yourchannel"
            error={errors.youtube_url?.message}
            {...register("youtube_url")}
          />
        </div>
      </section>

      <section className="space-y-6">
        <header className="pb-4 border-b border-neutral-100">
          <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Currency & Pricing</h3>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          <Input
            label="Currency Code"
            placeholder="INR"
            error={errors.currency?.message}
            {...register("currency")}
            required
          />

          <Input
            label="Currency Symbol"
            placeholder="₹"
            error={errors.currency_symbol?.message}
            {...register("currency_symbol")}
            required
          />
        </div>
      </section>

      <div className="flex justify-end gap-4 pt-6 border-t border-neutral-100">
        <Button type="submit" variant="primary" loading={isSubmitting || saving} size="lg">
          Save Settings
        </Button>
      </div>
    </form>
  );
}
