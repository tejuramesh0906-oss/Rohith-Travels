"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tripSchema, type TripFormData } from "@/lib/validations";
import { type ItineraryDay } from "@/types/trip";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { PhotoUploader } from "./PhotoUploader";
import { VideoLinkManager } from "./VideoLinkManager";
import { cn } from "@/lib/utils";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TripFormProps {
  initialData?: Partial<TripFormData> & { id?: string };
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
  isEditing?: boolean;
}

const ITINERARY_DEFAULTS: ItineraryDay[] = [
  { day: 1, title: "Arrival & Welcome", description: "", activities: [] },
  { day: 2, title: "Explore", description: "", activities: [] },
];

export function TripForm({ initialData, onSubmit, loading = false, isEditing = false }: TripFormProps) {
  const [itinerary, setItinerary] = useState<ItineraryDay[]>(
    initialData?.itinerary?.length ? initialData.itinerary : ITINERARY_DEFAULTS
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
  } = useForm<TripFormData>({
    resolver: zodResolver(tripSchema) as any,
    defaultValues: {
      title: "",
      slug: "",
      destination: "",
      start_date: "",
      end_date: "",
      price: 1,
      seats_total: 1,
      seats_left: 1,
      description: "",
      itinerary: [],
      inclusions: "",
      exclusions: "",
      pack_list: "",
      meeting_point: "",
      status: "upcoming",
      ...initialData,
    },
  });

  useEffect(() => {
    if (initialData?.itinerary) {
      setItinerary(initialData.itinerary);
    }
  }, [initialData?.itinerary]);

  const watchedItinerary = watch("itinerary");
  useEffect(() => {
    setValue("itinerary", itinerary);
  }, [itinerary, setValue]);

  const addDay = () => {
    const nextDay = itinerary.length > 0 ? itinerary[itinerary.length - 1].day + 1 : 1;
    setItinerary([...itinerary, { day: nextDay, title: "", description: "", activities: [] }]);
  };

  const removeDay = (index: number) => {
    if (itinerary.length <= 1) return;
    setItinerary(itinerary.filter((_, i) => i !== index));
  };

  const updateDay = (index: number, field: keyof ItineraryDay, value: string | number | string[]) => {
    setItinerary(
      itinerary.map((day, i) => (i === index ? { ...day, [field]: value } : day))
    );
  };

  const addActivity = (dayIndex: number) => {
    setItinerary(
      itinerary.map((day, i) =>
        i === dayIndex ? { ...day, activities: [...(day.activities || []), ""] } : day
      )
    );
  };

  const removeActivity = (dayIndex: number, activityIndex: number) => {
    setItinerary(
      itinerary.map((day, i) =>
        i === dayIndex
          ? { ...day, activities: day.activities?.filter((_, ai) => ai !== activityIndex) || [] }
          : day
      )
    );
  };

  const updateActivity = (dayIndex: number, activityIndex: number, value: string) => {
    setItinerary(
      itinerary.map((day, i) =>
        i === dayIndex
          ? {
              ...day,
              activities: day.activities?.map((act, ai) => (ai === activityIndex ? value : act)) || [],
            }
          : day
      )
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <div className="grid gap-6 lg:grid-cols-2">
        <Input
          label="Trip Title"
          placeholder="e.g., Kashmir Great Lakes Trek"
          error={errors.title?.message}
          {...register("title")}
          required
        />

        <Input
          label="Slug (URL-friendly)"
          placeholder="kashmir-great-lakes-trek"
          error={errors.slug?.message}
          {...register("slug")}
          required
          helperText="Lowercase letters, numbers, and hyphens only"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Input
          label="Destination"
          placeholder="e.g., Kashmir, Ladakh"
          error={errors.destination?.message}
          {...register("destination")}
          required
        />

        <Input
          label="Start Date"
          type="date"
          error={errors.start_date?.message}
          {...register("start_date")}
          required
        />

        <Input
          label="End Date"
          type="date"
          error={errors.end_date?.message}
          {...register("end_date")}
          required
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Input
          label="Price (₹)"
          type="number"
          min="1"
          placeholder="5000"
          error={errors.price?.message}
          {...register("price", { valueAsNumber: true })}
          required
        />

        <Input
          label="Total Seats"
          type="number"
          min="1"
          placeholder="12"
          error={errors.seats_total?.message}
          {...register("seats_total", { valueAsNumber: true })}
          required
        />

        <Input
          label="Seats Left"
          type="number"
          min="0"
          placeholder="12"
          error={errors.seats_left?.message}
          {...register("seats_left", { valueAsNumber: true })}
          required
        />

        <Select
          label="Status"
          error={errors.status?.message}
          {...register("status")}
          options={[
            { value: "upcoming", label: "Upcoming" },
            { value: "completed", label: "Completed" },
          ]}
        />
      </div>

      <Textarea
        label="Description"
        placeholder="Brief overview of the trip..."
        error={errors.description?.message}
        {...register("description")}
        rows={3}
      />

      <section className="space-y-4">
        <h3 className="font-heading font-semibold text-heading-md text-neutral-900">Day-by-Day Itinerary</h3>

        <AnimatePresence>
          {itinerary.map((day, dayIndex) => (
            <motion.div
              key={dayIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-neutral-50 rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-neutral-900">Day {day.day}</h4>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => addActivity(dayIndex)}
                    className="h-8 px-3"
                  >
                    <Plus className="w-4 h-4" /> Add Activity
                  </Button>
                  {itinerary.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeDay(dayIndex)}
                      className="h-8 px-3 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <Input
                  label="Day Title"
                  placeholder="e.g., Arrival & Acclimatization"
                  value={day.title}
                  onChange={(e) => updateDay(dayIndex, "title", e.target.value)}
                  error={errors.itinerary?.[dayIndex]?.title?.message}
                />

                <Input
                  label="Day Number"
                  type="number"
                  min="1"
                  value={day.day}
                  onChange={(e) => updateDay(dayIndex, "day", parseInt(e.target.value) || day.day)}
                />
              </div>

              <Textarea
                label="Description"
                placeholder="What happens on this day..."
                value={day.description}
                onChange={(e) => updateDay(dayIndex, "description", e.target.value)}
                rows={2}
              />

              {day.activities && day.activities.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-body-sm font-medium text-neutral-700">Activities</label>
                  <AnimatePresence>
                    {day.activities.map((activity, activityIndex) => (
                      <motion.div
                        key={activityIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="flex items-center gap-2"
                      >
                        <GripVertical className="w-5 h-5 text-neutral-400 cursor-grab" aria-hidden="true" />
                        <input
                          type="text"
                          value={activity}
                          onChange={(e) => updateActivity(dayIndex, activityIndex, e.target.value)}
                          className="flex-1 px-3 py-2 border border-neutral-200 rounded-xl text-body focus:outline-none focus:ring-2 focus:ring-primary-500"
                          placeholder="e.g., Morning trek to lake"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeActivity(dayIndex, activityIndex)}
                          className="h-10 p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {itinerary.length < 10 && (
          <Button type="button" variant="outline" onClick={addDay} className="w-full">
            <Plus className="w-4 h-4" /> Add Day
          </Button>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Textarea
          label="Inclusions (comma or newline separated)"
          placeholder="Accommodation, Meals, Transport, Guide, Permits, Activities"
          error={errors.inclusions?.message}
          {...register("inclusions")}
          rows={3}
        />

        <Textarea
          label="Exclusions (comma or newline separated)"
          placeholder="Flights, Visa, Insurance, Personal expenses, Tips"
          error={errors.exclusions?.message}
          {...register("exclusions")}
          rows={3}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Textarea
          label="Pack List (comma or newline separated)"
          placeholder="Warm layers, Rain jacket, Trekking shoes, Water bottle, Sunscreen"
          error={errors.pack_list?.message}
          {...register("pack_list")}
          rows={3}
        />

        <Textarea
          label="Meeting Point"
          placeholder="e.g., Srinagar Airport, 8:00 AM"
          error={errors.meeting_point?.message}
          {...register("meeting_point")}
          rows={3}
        />
      </div>

      <PhotoUploader tripId={initialData?.id || ""} isEditing={isEditing} />
      <VideoLinkManager tripId={initialData?.id || ""} isEditing={isEditing} />

      <div className="flex justify-end gap-4 pt-6 border-t border-neutral-100">
        <Button type="button" variant="ghost" onClick={() => window.history.back()}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading} size="lg">
          {isEditing ? "Update Trip" : "Create Trip"}
        </Button>
      </div>
    </form>
  );
}