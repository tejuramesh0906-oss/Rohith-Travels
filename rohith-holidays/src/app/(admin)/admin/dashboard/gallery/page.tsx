"use client";

import { useState } from "react";
import { useGallery } from "@/hooks/useGallery";
import { AdminTableSkeleton } from "@/components/ui/Skeleton";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { Trash2, Image as ImageIcon, Film } from "lucide-react";
import { toast } from "@/components/ui/Toast";
import { PhotoUploader } from "@/components/admin/PhotoUploader";
import { VideoLinkManager } from "@/components/admin/VideoLinkManager";
import { STORAGE_BUCKETS } from "@/lib/constants";

export default function AdminGalleryPage() {
  const { items, trips, loading, refetch } = useGallery();
  const [selectedTrip, setSelectedTrip] = useState("all");
  const [mediaTripId, setMediaTripId] = useState("");

  const filteredItems = selectedTrip === "all" ? items : items.filter((i) => i.trip_slug === selectedTrip);

  const deleteItem = async (id: string, type: "photo" | "video", url: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    const supabase = createClient();
    const table = type === "photo" ? "trip_photos" : "trip_videos";
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) toast({ title: "Error", message: error.message, type: "error" });
    else {
      let storageCleanupFailed = false;
      if (type === "photo") {
        const storagePrefix = `/storage/v1/object/public/${STORAGE_BUCKETS.TRIP_PHOTOS}/`;
        const objectPath = url.split(storagePrefix)[1]?.split("?")[0];
        if (objectPath) {
          const { error: storageError } = await supabase.storage
            .from(STORAGE_BUCKETS.TRIP_PHOTOS)
            .remove([decodeURIComponent(objectPath)]);
          storageCleanupFailed = Boolean(storageError);
        }
      }
      toast({ title: "Media removed", message: "The gallery item has been deleted.", type: "success" });
      if (storageCleanupFailed) {
        toast({ title: "Storage cleanup pending", message: "The image is removed from the gallery, but its stored file could not be deleted.", type: "error" });
      }
      await refetch();
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading font-bold text-display-sm text-neutral-900">Gallery</h1>
            <p className="text-body text-neutral-500 mt-1">Manage photos and videos from completed trips</p>
          </div>
        </div>
        <AdminTableSkeleton rows={5} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-display-sm text-neutral-900">Gallery</h1>
          <p className="text-body text-neutral-500 mt-1">Manage photos and videos from completed trips</p>
        </div>
      </div>

      <section className="bg-white rounded-2xl shadow-card p-4 sm:p-6 space-y-6" aria-labelledby="add-gallery-media-heading">
        <div>
          <h2 id="add-gallery-media-heading" className="font-heading font-semibold text-heading-md text-neutral-900">Add Gallery Media</h2>
          <p className="text-body-sm text-neutral-500 mt-1">Choose a completed trip, then upload photos or add video links.</p>
        </div>
        <div className="max-w-xl">
          <label htmlFor="gallery-media-trip" className="block text-body-sm font-medium text-neutral-700 mb-1.5">Trip</label>
          <select
            id="gallery-media-trip"
            value={mediaTripId}
            onChange={(event) => setMediaTripId(event.target.value)}
            className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-body focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select a completed trip</option>
            {trips.map((trip) => <option key={trip.id} value={trip.id}>{trip.title}</option>)}
          </select>
        </div>
        {mediaTripId ? (
          <div className="space-y-10 border-t border-neutral-100 pt-6">
            <PhotoUploader key={`gallery-photos-${mediaTripId}`} tripId={mediaTripId} isEditing onMediaChange={refetch} />
            <VideoLinkManager key={`gallery-videos-${mediaTripId}`} tripId={mediaTripId} isEditing onMediaChange={refetch} />
          </div>
        ) : (
          <p className="text-body-sm text-neutral-500">Select a completed trip to manage its gallery photos and videos.</p>
        )}
      </section>

      <div className="bg-white rounded-2xl shadow-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <select
              value={selectedTrip}
              onChange={(e) => setSelectedTrip(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-xl text-body focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22><path stroke=%22%236b7280%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22M6 8l4 4 4-4%22/>></svg>')] bg-[right_0.75rem_center] bg-no-repeat"
            >
              <option value="all">All Trips</option>
              {trips.map((t) => <option key={t.id} value={t.slug}>{t.title}</option>)}
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-neutral-100 flex items-center justify-center">
              <ImageIcon className="w-8 h-8 text-neutral-400" />
            </div>
            <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-1">No media found</h3>
            <p className="text-body text-neutral-500">Choose a trip above to add photos and videos.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <div key={item.id} className="relative group rounded-xl overflow-hidden bg-white border border-neutral-200">
                {item.type === "photo" ? (
                  <img src={item.url} alt={item.alt || ""} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                ) : (
                  <div className="aspect-[4/3] bg-neutral-100 flex items-center justify-center">
                    <Film className="w-12 h-12 text-neutral-300" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => deleteItem(item.id, item.type, item.url)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/95 text-red-600 shadow hover:bg-white transition-colors"
                  aria-label={`Delete ${item.type} from ${item.trip_title}`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                  <span className={cn(
                    "px-2 py-1 text-caption font-medium rounded-full",
                    item.type === "photo" ? "bg-white/90 text-neutral-900" : "bg-pink-500 text-white"
                  )}>
                    {item.type === "photo" ? <ImageIcon className="w-3 h-3 inline mr-1" /> : <Film className="w-3 h-3 inline mr-1" />}
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                  <span className="px-2 py-1 text-caption font-medium bg-white/90 text-neutral-900 rounded-full truncate max-w-[100px]">
                    {item.trip_title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
