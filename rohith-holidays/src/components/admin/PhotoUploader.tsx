"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Check, Trash2, Image as ImageIcon, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";
import { IMAGE_MAX_WIDTH, IMAGE_QUALITY, IMAGE_FORMAT, STORAGE_BUCKETS } from "@/lib/constants";
import type { Database } from "@/types/database";

type TripPhotoInsert = Database["public"]["Tables"]["trip_photos"]["Insert"];

interface PhotoUploaderProps {
  tripId: string;
  isEditing?: boolean;
  onMediaChange?: () => void | Promise<void>;
}

interface PendingPhoto {
  id: string;
  file: File;
  preview: string;
  alt: string;
  isCover: boolean;
  uploading: boolean;
  progress: number;
  error?: string;
}

export function PhotoUploader({ tripId, isEditing = false, onMediaChange }: PhotoUploaderProps) {
  const [photos, setPhotos] = useState<PendingPhoto[]>([]);
  const [existingPhotos, setExistingPhotos] = useState<{
    id: string;
    url: string;
    alt: string | null;
    sort_order: number;
    is_cover: boolean;
  }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadExistingPhotos = useCallback(async () => {
    if (!tripId || !isEditing) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("trip_photos")
      .select("*")
      .eq("trip_id", tripId)
      .order("sort_order");
    if (data) setExistingPhotos(data);
  }, [tripId, isEditing]);

  useEffect(() => {
    void loadExistingPhotos();
  }, [loadExistingPhotos]);

  const compressImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d")!;
      const url = URL.createObjectURL(file);

      img.onload = () => {
        let { width, height } = img;
        if (width > IMAGE_MAX_WIDTH) {
          height = (height * IMAGE_MAX_WIDTH) / width;
          width = IMAGE_MAX_WIDTH;
        }
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);
            if (blob) resolve(blob);
            else reject(new Error("Compression failed"));
          },
          `image/${IMAGE_FORMAT}`,
          IMAGE_QUALITY / 100
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Failed to load image"));
      };
      img.src = url;
    });
  };

  const uploadPhoto = async (photo: PendingPhoto): Promise<string | null> => {
    if (!tripId) return null;

    setPhotos((prev) =>
      prev.map((p) => (p.id === photo.id ? { ...p, uploading: true, progress: 0 } : p))
    );

    try {
      const compressed = await compressImage(photo.file);
      const fileName = `${tripId}/${Date.now()}-${photo.file.name.replace(/\.[^/.]+$/, "")}.${IMAGE_FORMAT}`;

      const supabase = createClient();
      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKETS.TRIP_PHOTOS)
        .upload(fileName, compressed, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from(STORAGE_BUCKETS.TRIP_PHOTOS)
        .getPublicUrl(fileName);

      // @ts-ignore - Supabase type inference issue
      const { error: dbError } = await supabase.from("trip_photos").insert({
        trip_id: tripId,
        url: publicUrlData.publicUrl,
        alt: photo.alt,
        sort_order: photos.length + existingPhotos.length,
        is_cover: photo.isCover,
      } as any);

      if (dbError) throw dbError;

      setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
      await loadExistingPhotos();
      await onMediaChange?.();
      return publicUrlData.publicUrl;
    } catch (error) {
      setPhotos((prev) =>
        prev.map((p) =>
          p.id === photo.id
            ? { ...p, uploading: false, error: error instanceof Error ? error.message : "Upload failed" }
            : p
        )
      );
      return null;
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const preview = URL.createObjectURL(file);
        setPhotos((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            file,
            preview,
            alt: file.name.replace(/\.[^/.]+$/, ""),
            isCover: prev.length === 0 && existingPhotos.length === 0,
            uploading: false,
            progress: 0,
          },
        ]);
      });
    },
    [existingPhotos.length]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 20,
    disabled: !tripId,
    noClick: false,
    noKeyboard: false,
  });

  const setCover = (id: string) => {
    setPhotos((prev) => prev.map((p) => ({ ...p, isCover: p.id === id })));
    if (isEditing && existingPhotos.length) {
      const supabase = createClient();
      void supabase.from("trip_photos").update({ is_cover: false }).eq("trip_id", tripId)
        .then(({ error }) => {
          if (error) toast({ title: "Could not update cover", message: error.message, type: "error" });
        });
    }
  };

  const setExistingCover = async (id: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("trip_photos").update({ is_cover: false }).eq("trip_id", tripId);
    if (!error) {
      const result = await supabase.from("trip_photos").update({ is_cover: true }).eq("id", id);
      if (result.error) {
        toast({ title: "Could not update cover", message: result.error.message, type: "error" });
        return;
      }
      setExistingPhotos((prev) => prev.map((photo) => ({ ...photo, is_cover: photo.id === id })));
      setPhotos((prev) => prev.map((photo) => ({ ...photo, isCover: false })));
    } else {
      toast({ title: "Could not update cover", message: error.message, type: "error" });
    }
  };

  const updateAltText = async (id: string, alt: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("trip_photos").update({ alt }).eq("id", id);
    if (error) toast({ title: "Could not save alt text", message: error.message, type: "error" });
  };

  const reorderExisting = async (index: number, offset: number) => {
    const next = [...existingPhotos];
    const target = index + offset;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setExistingPhotos(next);
    const supabase = createClient();
    const results = await Promise.all(next.map((photo, sort_order) =>
      supabase.from("trip_photos").update({ sort_order }).eq("id", photo.id)
    ));
    const failed = results.find((result) => result.error);
    if (failed?.error) toast({ title: "Could not reorder photos", message: failed.error.message, type: "error" });
  };

  const reorderPending = (index: number, offset: number) => {
    setPhotos((prev) => {
      const next = [...prev];
      const target = index + offset;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const removeExistingPhoto = async (id: string) => {
    const supabase = createClient();
    const photo = existingPhotos.find((item) => item.id === id);
    const { error } = await supabase.from("trip_photos").delete().eq("id", id);
    if (error) {
      toast({ title: "Could not remove image", message: error.message, type: "error" });
      return;
    }
    if (photo) {
      const storagePrefix = `/storage/v1/object/public/${STORAGE_BUCKETS.TRIP_PHOTOS}/`;
      const objectPath = photo.url.split(storagePrefix)[1]?.split("?")[0];
      if (objectPath) {
        const { error: storageError } = await supabase.storage
          .from(STORAGE_BUCKETS.TRIP_PHOTOS)
          .remove([decodeURIComponent(objectPath)]);
        if (storageError) {
          toast({ title: "Image removed from trip", message: `Stored file cleanup failed: ${storageError.message}`, type: "error" });
        }
      }
    }
    await loadExistingPhotos();
    await onMediaChange?.();
  };

  const handleUploadAll = async () => {
    for (const photo of photos) {
      if (!photo.uploading && !photo.error) {
        await uploadPhoto(photo);
      }
    }
  };

  return (
    <section className="space-y-6">
      <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Trip Photos</h3>

      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 rounded-2xl p-6 transition-all duration-200",
          "bg-white",
          isDragActive
            ? "border-primary-500 bg-primary-50"
            : "border-neutral-200 hover:border-neutral-300"
        )}
        role="button"
        tabIndex={0}
        aria-label="Dropzone for trip photos"
      >
        <input {...getInputProps()} ref={fileInputRef} />
        <div className="text-center">
          <div className={cn("mx-auto mb-4 w-16 h-16 rounded-2xl flex items-center justify-center transition-colors",
            isDragActive ? "bg-primary-100 text-primary-700" : "bg-neutral-100 text-neutral-400"
          )}>
            <Upload className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="text-body text-neutral-600 mb-1">
            {!tripId ? "Create the trip first, then upload photos from its edit page." : isDragActive ? "Drop images here..." : "Drag & drop photos here, or click to browse"}
          </p>
          <p className="text-body-sm text-neutral-400">
            Max 1600px width • WebP • Auto-compressed • Max 20 photos
          </p>
        </div>
      </div>

      {(photos.length > 0 || existingPhotos.length > 0) && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-neutral-900">
              {photos.length + existingPhotos.length} photo{photos.length + existingPhotos.length !== 1 ? "s" : ""}
              {photos.some((p) => p.uploading) && <span className="ml-2 text-body-sm text-primary-600">(uploading...)</span>}
            </h4>
            {photos.some((p) => !p.uploading && !p.error) && (
              <Button variant="secondary" size="sm" onClick={handleUploadAll} loading={photos.some((p) => p.uploading)}>
                Upload All
              </Button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence>
              {existingPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative group rounded-xl overflow-hidden bg-white border border-neutral-200"
                >
                  <img src={photo.url} alt={photo.alt || ""} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" onClick={() => removeExistingPhoto(photo.id)} className="text-white hover:bg-white/20">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  {photo.is_cover && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-primary-600 text-white text-caption font-medium rounded-full">
                      Cover
                    </div>
                  )}
                    <div className="absolute bottom-2 left-2 right-2 px-2">
                    <input
                      type="text"
                      value={photo.alt || ""}
                        onChange={(e) => setExistingPhotos((prev) => prev.map((item) => item.id === photo.id ? { ...item, alt: e.target.value } : item))}
                        onBlur={(e) => void updateAltText(photo.id, e.target.value)}
                      className="w-full px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-body-sm text-neutral-900 placeholder:text-neutral-400"
                      placeholder="Alt text"
                    />
                  </div>
                    {!photo.is_cover && (
                      <button type="button" onClick={() => void setExistingCover(photo.id)} className="absolute top-2 right-2 rounded-full bg-white px-3 py-1 text-caption font-medium text-neutral-800 shadow">
                        Set as cover
                      </button>
                    )}
                    <div className="absolute top-2 left-2 flex gap-1">
                      <button type="button" disabled={index === 0} onClick={() => void reorderExisting(index, -1)} className="rounded-full bg-white p-2 text-neutral-700 shadow disabled:opacity-40" aria-label="Move photo earlier"><ArrowUp className="h-4 w-4" /></button>
                      <button type="button" disabled={index === existingPhotos.length - 1} onClick={() => void reorderExisting(index, 1)} className="rounded-full bg-white p-2 text-neutral-700 shadow disabled:opacity-40" aria-label="Move photo later"><ArrowDown className="h-4 w-4" /></button>
                    </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {photos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative group rounded-xl overflow-hidden bg-white border border-neutral-200"
                >
                  <div className="aspect-[4/3] relative overflow-hidden bg-neutral-100">
                    <img src={photo.preview} alt={photo.alt} className="w-full h-full object-cover" />
                    {photo.uploading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                          <p className="text-body-sm">{photo.progress}%</p>
                        </div>
                      </div>
                    )}
                    {photo.error && (
                      <div className="absolute inset-0 bg-red-500/80 flex items-center justify-center p-4 text-center text-white">
                        <p className="text-body-sm">{photo.error}</p>
                      </div>
                    )}
                  </div>

                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name={`cover-${tripId}`}
                          checked={photo.isCover}
                          onChange={() => setCover(photo.id)}
                          className="w-4 h-4 text-primary-600 border-neutral-300 focus:ring-primary-500"
                        />
                        <span className="text-body-sm font-medium text-neutral-700">Cover</span>
                      </label>
                      <button
                        onClick={() => removePhoto(photo.id)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        aria-label="Remove photo"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button type="button" disabled={index === 0 || photo.uploading} onClick={() => reorderPending(index, -1)} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 disabled:opacity-40" aria-label="Move photo earlier"><ArrowUp className="h-4 w-4" /></button>
                      <button type="button" disabled={index === photos.length - 1 || photo.uploading} onClick={() => reorderPending(index, 1)} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 disabled:opacity-40" aria-label="Move photo later"><ArrowDown className="h-4 w-4" /></button>
                    </div>
                    <input
                      type="text"
                      value={photo.alt}
                      onChange={(e) => setPhotos((prev) => prev.map((p) => (p.id === photo.id ? { ...p, alt: e.target.value } : p)))}
                      className="w-full px-3 py-2 border border-neutral-200 rounded-xl text-body text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Alt text (for accessibility)"
                    />
                    {photo.isCover && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-700 text-caption font-medium rounded-full">
                        <Check className="w-3 h-3" />
                        Cover Photo
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  );
}
