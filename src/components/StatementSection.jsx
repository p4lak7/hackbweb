import React from 'react';

export default function StatementSection() {
  return (
    <section className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-8">
        <h2 className="font-display text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1.28] tracking-[-0.03em] text-[#141715]">
          Take the step and explore{' '}
          <span
            className="mx-1 inline-block h-[0.78em] w-[2.3em] overflow-hidden rounded-full align-middle shadow-sm ring-1 ring-black/5 sm:mx-2"
            aria-hidden="true"
          >
            <img
              src="/images/dest-spiti.jpg"
              alt=""
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-110"
            />
          </span>{' '}
          the
          <br className="hidden sm:inline" /> valleys{' '}
          <span
            className="mx-1 inline-block h-[0.78em] w-[2.3em] overflow-hidden rounded-full align-middle shadow-sm ring-1 ring-black/5 sm:mx-2"
            aria-hidden="true"
          >
            <img
              src="/images/dest-rishikesh.jpg"
              alt=""
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-110"
            />
          </span>{' '}
          waiting for you.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm text-[#6b7270] sm:text-base">
          Traveling changes you. You meet warm mountain hosts, breathe crisp cedar air, and discover a calmer version of yourself across Himachal and Uttarakhand.
        </p>
      </div>
    </section>
  );
}
