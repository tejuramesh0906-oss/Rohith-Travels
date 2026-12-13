import { Hero } from "@/components/home/Hero";
import { FeaturedTrips } from "@/components/home/FeaturedTrips";
import { Highlights } from "@/components/home/Highlights";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_SETTINGS, getSettingsObject, type Settings } from "@/types/settings";

export default async function HomePage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .in("key", ["agency_name", "tagline", "hero_video_url", "hero_video_file_url", "hero_video_start_time", "hero_video_end_time"])
    .returns<Settings[]>();
  const settings = error ? DEFAULT_SETTINGS : getSettingsObject(data || []);

  return (
    <>
      <Hero settings={settings} />
      <FeaturedTrips />
      <Highlights />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
