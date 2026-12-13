"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Settings, SettingsKeys } from "@/types/settings";
import { getSettingsObject, DEFAULT_SETTINGS } from "@/types/settings";

export function useSettings() {
  const [settings, setSettings] = useState<SettingsKeys>(DEFAULT_SETTINGS);
  const [rawSettings, setRawSettings] = useState<Settings[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase.from("settings").select("*");

      if (error) throw error;

      setRawSettings(data || []);
      setSettings(getSettingsObject(data || []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch settings");
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSetting = useCallback(async (key: string, value: SettingsKeys[keyof SettingsKeys]) => {
    const supabase = createClient();

    // @ts-ignore - Supabase type inference issue
    const { error } = await supabase
      .from("settings")
      .upsert({ key, value, updated_at: new Date().toISOString() } as any);

    if (error) throw error;

    setRawSettings((prev) => {
      const existing = prev.find((s) => s.key === key);
      if (existing) {
        return prev.map((s) => (s.key === key ? { ...s, value, updated_at: new Date().toISOString() } : s));
      }
      return [...prev, { key, value, updated_at: new Date().toISOString() }];
    });

    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  return { settings, rawSettings, loading, error, refetch: fetchSettings, updateSetting };
}

export function usePublicSettings() {
  const [settings, setSettings] = useState<SettingsKeys>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from("settings")
        .select("*")
        .in("key", [
          "agency_name",
          "tagline",
          "whatsapp_number",
          "whatsapp_template",
          "contact_email",
          "contact_phone",
          "address",
          "instagram_url",
          "facebook_url",
          "youtube_url",
          "hero_image",
          "hero_video_url",
          "hero_video_file_url",
          "hero_video_start_time",
          "hero_video_end_time",
          "currency",
          "currency_symbol",
        ]);

      if (error) throw error;

      setSettings(getSettingsObject(data || []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch settings");
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return { settings, loading, error, refetch: fetchSettings };
}
