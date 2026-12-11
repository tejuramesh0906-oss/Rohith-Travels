import { Hero } from "@/components/home/Hero";
import { FeaturedTrips } from "@/components/home/FeaturedTrips";
import { Highlights } from "@/components/home/Highlights";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedTrips />
      <Highlights />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}