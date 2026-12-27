import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Star, Send, Loader2, AlertCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function TestimonialsContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    destination: 'Manali & Solang',
    travelers: '2',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('inquiries').insert({
          full_name: form.name.trim(),
          phone: form.phone.trim(),
          preferred_destination: form.destination,
          travelers: Math.max(1, Number(form.travelers) || 1),
          message: form.message.trim() || null,
          status: 'New',
        });

        if (error) {
          throw error;
        }
      }

      setSubmitted(true);
      setForm({
        name: '',
        phone: '',
        destination: 'Manali & Solang',
        travelers: '2',
        message: '',
      });
    } catch (err) {
      setSubmitError(
        err?.message || 'Could not send your inquiry right now. Please check your phone number and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Testimonials */}
      <section className="border-t border-[#eceeed] bg-[#fafbfa] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-medium tracking-[-0.025em] text-[#141715]">
                Stories from the mountains
              </h2>
              <p className="mt-2 text-sm text-[#6b7270] sm:text-base">
                Trusted by families, couples, and road-trippers from across India.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#e3e6e4] bg-white px-4 py-2 text-xs font-semibold text-[#141715]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              4.9 average from 1,800+ travelers
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-[24px] border border-[#e6e8e6] bg-white p-6"
              >
                <div>
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-relaxed text-[#2c312e]">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#f0f2f0] pt-4">
                  <p className="font-display text-sm font-semibold text-[#141715]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6b7270]">
                    {item.city} · {item.trip}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Custom Trip Planning */}
      <section id="contact" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#141715]">
              Plan a custom Himalayan trip
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6b7270] sm:text-[15px]">
              Tell us your travel dates and wishlist across Himachal or Uttarakhand. Our Manali-based team will share a personalized itinerary and exact quote within 2 hours.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f5f3] text-[#141715]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#6b7270]">Call / WhatsApp</p>
                  <p className="text-sm font-semibold text-[#141715]">+91 98160 44210</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f5f3] text-[#141715]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#6b7270]">Email</p>
                  <p className="text-sm font-semibold text-[#141715]">hello@himpath.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f5f3] text-[#141715]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#6b7270]">Himachal Office</p>
                  <p className="text-sm font-semibold text-[#141715]">
                    Circuit House Road, Old Manali, HP 175131
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#e6e8e6] bg-[#fafbfa] p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#141715]">
                    Request received!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-[#6b7270]">
                    Our Manali trip specialist will call or WhatsApp you shortly with your custom Himachal & Uttarakhand plan.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer rounded-full bg-[#141715] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#232b26]"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Aarav Verma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-full border border-[#dfe2df] bg-white px-4 py-3 text-sm text-[#141715] focus:border-[#141715] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-full border border-[#dfe2df] bg-white px-4 py-3 text-sm text-[#141715] focus:border-[#141715] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                      Preferred Region / Circuit
                    </label>
                    <select
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      className="w-full cursor-pointer rounded-full border border-[#dfe2df] bg-white px-4 py-3 text-sm text-[#141715] focus:border-[#141715] focus:outline-none"
                    >
                      <option>Manali & Solang</option>
                      <option>Spiti Valley Circuit</option>
                      <option>Shimla & Kasol</option>
                      <option>Rishikesh & Mussoorie</option>
                      <option>Nainital & Bhimtal</option>
                      <option>Kedarnath & Garhwal</option>
                      <option>Combined Himachal + Uttarakhand</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                      Travelers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="40"
                      value={form.travelers}
                      onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                      className="w-full rounded-full border border-[#dfe2df] bg-white px-4 py-3 text-sm text-[#141715] focus:border-[#141715] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#141715]">
                      Dates or Special Notes
                    </label>
                    <textarea
                      rows="3"
                      placeholder="E.g. Traveling in October from Delhi with parents, prefer private Innova and balcony rooms..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full resize-none rounded-2xl border border-[#dfe2df] bg-white px-4 py-3 text-sm text-[#141715] focus:border-[#141715] focus:outline-none"
                    />
                  </div>
                  {submitError && (
                    <div className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 sm:col-span-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141715] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#232b26] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Request Free Itinerary
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
