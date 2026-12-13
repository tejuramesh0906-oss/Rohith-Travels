"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Plus, Trash2, ExternalLink, Video, Camera } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";
import { toast } from "@/components/ui/Toast";

type TripVideoInsert = Database["public"]["Tables"]["trip_videos"]["Insert"];

interface VideoLink {
  id: string;
  url: string;
  platform: "youtube" | "instagram";
  title: string | null;
  sort_order: number;
}

interface VideoLinkManagerProps {
  tripId: string;
  isEditing?: boolean;
  onMediaChange?: () => void | Promise<void>;
}

export function VideoLinkManager({ tripId, isEditing = false, onMediaChange }: VideoLinkManagerProps) {
  const [videos, setVideos] = useState<VideoLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<{ videos: VideoLink[] }>({
    defaultValues: { videos: [] },
  });

  const loadVideos = useCallback(async () => {
    if (!tripId || !isEditing) return;
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("trip_videos")
      .select("*")
      .eq("trip_id", tripId)
      .order("sort_order");
    if (data) setVideos(data);
    setLoading(false);
  }, [tripId, isEditing]);

  useEffect(() => {
    loadVideos();
  }, [loadVideos]);

  const detectPlatform = (url: string): "youtube" | "instagram" | null => {
    if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
    if (url.includes("instagram.com")) return "instagram";
    return null;
  };

  const addVideo = () => {
    setVideos((prev) => [
      ...prev,
      { id: `new-${Date.now()}`, url: "", platform: "youtube", title: "", sort_order: prev.length },
    ]);
  };

  const removeVideo = (index: number) => {
    const video = videos[index];
    if (video.id.startsWith("new-")) {
      setVideos((prev) => prev.filter((_, i) => i !== index));
    } else {
      deleteVideo(video.id);
    }
  };

  const deleteVideo = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("trip_videos").delete().eq("id", id);
    if (error) {
      toast({ title: "Could not remove video", message: error.message, type: "error" });
      return;
    }
    await loadVideos();
    await onMediaChange?.();
  };

  const updateVideo = (index: number, field: keyof VideoLink, value: string) => {
    setVideos((prev) =>
      prev.map((v, i) => {
        if (i !== index) return v;
        const newVideo = { ...v, [field]: value };
        if (field === "url") {
          newVideo.platform = detectPlatform(value) || "youtube";
        }
        return newVideo;
      })
    );
  };

  const saveVideos = async () => {
    if (!tripId) return;
    const supabase = createClient();
    setSaving(true);
    try {
      for (const video of videos) {
        if (video.id.startsWith("new-") && video.url) {
          const { error } = await supabase.from("trip_videos").insert({
            trip_id: tripId,
            url: video.url,
            platform: video.platform,
            title: video.title,
            sort_order: video.sort_order,
          });
          if (error) throw error;
        } else if (!video.id.startsWith("new-")) {
          const { error } = await supabase
            .from("trip_videos")
            .update({ url: video.url, platform: video.platform, title: video.title, sort_order: video.sort_order })
            .eq("id", video.id);
          if (error) throw error;
        }
      }
      toast({ title: "Videos saved", message: "The trip video links have been updated.", type: "success" });
      await loadVideos();
      await onMediaChange?.();
    } catch (error) {
      toast({ title: "Could not save videos", message: error instanceof Error ? error.message : "Please try again.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Video Links</h3>
        <Button type="button" variant="outline" size="sm" onClick={addVideo} disabled={!tripId}>
          <Plus className="w-4 h-4" /> Add Video
        </Button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[0, 1].map((i) => (
            <div key={i} className="animate-pulse bg-neutral-100 rounded-xl h-32" />
          ))}
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className="bg-white border border-neutral-200 rounded-xl p-4 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <Input
                      label="Video URL"
                      placeholder="https://youtube.com/watch?v=..."
                      value={video.url}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateVideo(index, "url", e.target.value)}
                      error={errors.videos?.[index]?.url?.message}
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Select
                        label="Platform"
                        value={video.platform}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => updateVideo(index, "platform", e.target.value as "youtube" | "instagram")}
                        options={[
                          { value: "youtube", label: "YouTube" },
                          ...(video.id.startsWith("new-")
                            ? []
                            : [{ value: "instagram", label: "Instagram" }]),
                        ]}
                      />

                      <Input
                        label="Title (optional)"
                        placeholder="e.g., Trip highlights"
                        value={video.title ?? ""}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateVideo(index, "title", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    {video.url && (
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-body-sm font-medium text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                      >
                        {video.platform === "youtube" ? <Video className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeVideo(index)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!tripId && <p className="text-body-sm text-neutral-500">Create the trip first, then add its video links from the edit page.</p>}

          {videos.length === 0 && tripId && (
            <div className="text-center py-8 bg-neutral-50 rounded-xl border border-neutral-200">
              <p className="text-body text-neutral-500">No videos added yet. Click "Add Video" to get started.</p>
            </div>
          )}

          <div className="flex justify-end">
            <Button type="button" variant="primary" onClick={saveVideos} disabled={!tripId || videos.length === 0} loading={saving}>
              Save Videos
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
