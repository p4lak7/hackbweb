import React from 'react';
import { Headphones, ShieldCheck, Compass } from 'lucide-react';

const PILLARS = [
  {
    icon: Compass,
    title: 'Ease of travel',
    description:
      'Pickup to drop-off stays, verified mountain cabs, and day-by-day plans handled smoothly by our Manali desk.',
  },
  {
    icon: Headphones,
    title: 'Local Staff Help',
    description:
      'Native Himachali and Garhwali trip captains on WhatsApp 24×7 to guide weather, permits, and hidden cafés.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe and reliable',
    description:
      'Experienced hill drivers, transparent ₹ INR pricing with zero hidden fees, and altitude-ready emergency support.',
  },
];

export default function TrustPillars() {
  return (
    <section className="border-y border-[#eceeed] bg-[#fafbfa] py-14 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#e3e6e4]">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center px-4 text-center md:px-10"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#e3e6e4] bg-white text-[#141715]">
                <Icon className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#141715]">
                {title}
              </h3>
              <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#6b7270] sm:text-[13px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
