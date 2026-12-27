import React from 'react';
import { STATS } from '../data/travelData';

export default function AboutStatsSection() {
  return (
    <section id="about" className="bg-white pb-20 sm:pb-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Scenic Lake Photo */}
        <div className="lg:col-span-6">
          <div className="group relative aspect-[4/4.3] overflow-hidden rounded-[28px] bg-[#eef0ed] shadow-[0_18px_50px_rgba(20,23,21,0.08)]">
            <img
              src="/images/about-lake.jpg"
              alt="Serene alpine lake in the Himachal Himalayas"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Right Copy + Stacked Stats */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#141715]">
            Traveling brings you closer to new places, people, and memories
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6b7270] sm:text-[15px]">
            Based right in Manali, our local planners design safe, transparent road trips and mountain stays across every valley of Himachal Pradesh and Uttarakhand.
          </p>

          <div className="mt-10 divide-y divide-[#e6e8e6] border-t border-b border-[#e6e8e6]">
            {STATS.map((stat) => (
              <div
                key={stat.labelBottom}
                className="flex items-center justify-between py-6 sm:py-7"
              >
                <span className="font-display text-[clamp(2.4rem,4.2vw,3.4rem)] font-medium leading-none tracking-[-0.03em] text-[#141715]">
                  {stat.value}
                </span>
                <span className="text-right text-xs font-medium leading-snug text-[#6b7270] sm:text-sm">
                  {stat.labelTop}
                  <br />
                  {stat.labelBottom}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
