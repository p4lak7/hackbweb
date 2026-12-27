import React from 'react';
import { Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#1e2421] bg-[#101412] text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141715]">
                <Compass className="h-4 w-4" strokeWidth={2.2} />
              </span>
              himpath
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Himachal-born travel collective crafting seamless mountain holidays, spiritual yatras, and boutique stays across Himachal Pradesh and Uttarakhand.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#destinations" className="hover:text-white">Destinations</a></li>
              <li><a href="#packages" className="hover:text-white">Packages</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">
              Circuits
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><a href="#packages" className="hover:text-white">Manali & Sissu</a></li>
              <li><a href="#packages" className="hover:text-white">Spiti Valley</a></li>
              <li><a href="#packages" className="hover:text-white">Rishikesh & Mussoorie</a></li>
              <li><a href="#packages" className="hover:text-white">Kedarnath Yatra</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/50">
              Connect
            </h4>
            <p className="text-sm text-white/80">Old Manali, Himachal Pradesh</p>
            <p className="mt-2 text-sm text-white/80">+91 98160 44210</p>
            <p className="mt-1 text-sm text-white/80">hello@himpath.in</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Himpath Travels Pvt. Ltd. All rights reserved.</p>
          <p>Sample showcase data · Himachal Pradesh & Uttarakhand</p>
        </div>
      </div>
    </footer>
  );
}
