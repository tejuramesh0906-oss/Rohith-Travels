"use client";

import { usePublicSettings } from "@/hooks/useSettings";

export default function AboutPage() {
  const { settings } = usePublicSettings();

  const team = [
    { name: "Rohith", role: "Founder & Lead Guide", bio: "Born and raised in the mountains, Rohith has spent 15+ years exploring the hidden trails of India. His passion for authentic travel experiences led to founding Rohith Holidays.", avatar: "R" },
    { name: "Priya", role: "Operations Manager", bio: "With a background in hospitality and logistics, Priya ensures every trip runs seamlessly. She coordinates with local partners and handles all the details so travelers don't have to.", avatar: "P" },
    { name: "Arjun", role: "Senior Guide", bio: "A certified mountaineer and naturalist, Arjun knows the flora, fauna, and folklore of every region we visit. His stories bring the landscape to life.", avatar: "A" },
  ];

  const values = [
    { title: "Authenticity", description: "We don't do tourist traps. Every experience is genuine, local, and meaningful.", icon: "🎯" },
    { title: "Responsibility", description: "We minimize our footprint and maximize positive impact on local communities.", icon: "🌿" },
    { title: "Safety", description: "Your wellbeing is our top priority. Certified guides, quality equipment, and 24/7 support.", icon: "🛡️" },
    { title: "Flexibility", description: "Plans change. Weather shifts. We adapt in real-time to give you the best experience.", icon: "🔄" },
  ];

  return (
    <div className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-heading font-bold text-display-md text-neutral-900">
            About {settings.agency_name}
          </h1>
          <p className="text-body-lg text-neutral-500 mt-4">
            We believe travel should transform you. Not just take you places, but change how you see the world.
          </p>
        </header>

        <section className="mb-24">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-heading font-bold text-heading-lg text-neutral-900 mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-body text-neutral-600 leading-relaxed">
                <p>
                  {settings.agency_name} was born from a simple idea: the best travel experiences aren't found in guidebooks—they're found in the moments between destinations. A shared meal with a local family. A sunrise witnessed from a hidden ridge. A conversation with a shepherd that changes your perspective.
                </p>
                <p>
                  Founded in 2015, we started as a small group of friends exploring the Western Ghats. Today, we curate journeys across India's most breathtaking landscapes—from the peaks of Ladakh to the backwaters of Kerala, from the deserts of Rajasthan to the forests of the Northeast.
                </p>
                <p>
                  Our team lives in the regions we explore. We know the trails, the seasons, the people, and the stories. When you travel with us, you're not a tourist passing through—you're a guest welcomed into our world.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100">
                <svg className="w-24 h-24 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="font-heading font-bold text-heading-lg text-neutral-900 text-center mb-12">
            Our Values
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-heading font-semibold text-heading-sm text-neutral-900 mb-2">{value.title}</h3>
                <p className="text-body text-neutral-600">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-24">
          <h2 className="font-heading font-bold text-heading-lg text-neutral-900 text-center mb-12">
            Meet the Team
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl p-6 shadow-card text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-heading font-bold text-3xl">
                  {member.avatar}
                </div>
                <h3 className="font-heading font-semibold text-heading-sm text-neutral-900">{member.name}</h3>
                <p className="text-body-sm text-primary-700 font-medium mb-3">{member.role}</p>
                <p className="text-body text-neutral-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-neutral-50 rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="font-heading font-bold text-heading-lg text-neutral-900 mb-4">
            Ready to Explore?
          </h2>
          <p className="text-body-lg text-neutral-500 mb-6 max-w-xl mx-auto">
            Join us on an adventure that goes beyond the ordinary. Let's create memories that last a lifetime.
          </p>
          <a href="/trips" className="inline-flex items-center gap-2 px-8 py-4 text-body-lg font-medium text-white bg-primary-700 rounded-xl hover:bg-primary-800 transition-all duration-200 shadow-card">
            View Upcoming Trips
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </section>
      </div>
    </div>
  );
}