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
import { STORAGE_BUCKETS } from "@/lib/constants";
import { uploadHeroVideoResumable } from "@/lib/resumableUpload";

type SettingsInsert = Database["public"]["Tables"]["settings"]["Insert"];

export function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingHeroVideo, setUploadingHeroVideo] = useState(false);
  const [heroVideoUploadProgress, setHeroVideoUploadProgress] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema) as any,
    defaultValues: DEFAULT_SETTINGS,
  });
  const heroVideoFileUrl = watch("hero_video_file_url");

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
        supabase.from("settings").upsert({ key, value: value ?? "", updated_at: new Date().toISOString() })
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

  const uploadHeroVideo = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    const allowedTypes = ["video/mp4", "video/webm"];
    const maxFileSize = 1024 * 1024 * 1024;
    if (!allowedTypes.includes(file.type)) {
      toast({ title: "Unsupported video format", message: "Choose an MP4 or WebM video.", type: "error" });
      return;
    }
    if (file.size > maxFileSize) {
      toast({ title: "Video is too large", message: "Choose a video no larger than 1 GB.", type: "error" });
      return;
    }

    setUploadingHeroVideo(true);
    try {
      const supabase = createClient();
      const extension = file.type === "video/webm" ? "webm" : "mp4";
      const filePath = `homepage/${crypto.randomUUID()}.${extension}`;
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!session?.access_token) throw new Error("Your admin session has expired. Please sign in again.");
      await uploadHeroVideoResumable(file, filePath, session.access_token, setHeroVideoUploadProgress);
      const { data } = supabase.storage.from(STORAGE_BUCKETS.HERO_VIDEOS).getPublicUrl(filePath);
      setValue("hero_video_file_url", data.publicUrl, { shouldDirty: true, shouldValidate: true });
      toast({ title: "Video uploaded", message: "Save settings to use it as the homepage background.", type: "success" });
    } catch (error) {
      toast({ title: "Could not upload video", message: error instanceof Error ? error.message : "Please try again.", type: "error" });
    } finally {
      setUploadingHeroVideo(false);
      setHeroVideoUploadProgress(0);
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

        <div className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <Input
            label="Homepage hero YouTube video URL"
            type="url"
            placeholder="https://www.youtube.com/watch?v=..."
            error={errors.hero_video_url?.message}
            {...register("hero_video_url")}
            helperText="Paste a YouTube watch, youtu.be, Shorts, or embed link. If set, this plays instead of the uploaded file. YouTube branding may still appear."
          />
          <div>
            <label htmlFor="hero-video-upload" className="block text-body-sm font-medium text-neutral-700 mb-1.5">
              Upload homepage background video
            </label>
            <input
              id="hero-video-upload"
              type="file"
              accept="video/mp4,video/webm"
              onChange={uploadHeroVideo}
              disabled={uploadingHeroVideo}
              className="block w-full text-body-sm text-neutral-600 file:mr-4 file:rounded-lg file:border-0 file:bg-primary-100 file:px-4 file:py-2 file:font-medium file:text-primary-800 hover:file:bg-primary-200 disabled:opacity-60"
            />
            <p className="mt-1.5 text-body-sm text-neutral-500">Upload an MP4 or WebM up to 1 GB. Large videos upload in resumable chunks. Uploaded files play muted without YouTube overlays or controls.</p>
          </div>
          {uploadingHeroVideo && (
            <div className="space-y-1" role="status" aria-live="polite">
              <p className="text-body-sm text-primary-700">Uploading video... {heroVideoUploadProgress}%</p>
              <div className="h-2 overflow-hidden rounded-full bg-neutral-200">
                <div className="h-full rounded-full bg-primary-600 transition-all" style={{ width: `${heroVideoUploadProgress}%` }} />
              </div>
            </div>
          )}
          {heroVideoFileUrl && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-3">
              <span className="text-body-sm text-green-700">A background video is uploaded and ready.</span>
              <Button type="button" variant="ghost" size="sm" onClick={() => setValue("hero_video_file_url", "", { shouldDirty: true })}>
                Remove video
              </Button>
            </div>
          )}
          <input type="hidden" {...register("hero_video_file_url")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Video start time (optional)"
              placeholder="00:00:00"
              error={errors.hero_video_start_time?.message}
              {...register("hero_video_start_time")}
            />
            <Input
              label="Video end time (optional)"
              placeholder="00:00:20"
              error={errors.hero_video_end_time?.message}
              {...register("hero_video_end_time")}
            />
          </div>
          <p className="text-body-sm text-neutral-500">These times apply to the active hero video. Enter HH:MM:SS; leave both blank to loop the full video. The chosen segment will loop.</p>
        </div>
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
        <Button type="submit" variant="primary" loading={isSubmitting || saving} disabled={uploadingHeroVideo} size="lg">
          Save Settings
        </Button>
      </div>
    </form>
  );
}
