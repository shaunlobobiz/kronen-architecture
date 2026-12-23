import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLOSING_VIDEO } from '../data/architectureData';
import { ReelVideo } from './ReelVideo';

interface ContactSectionProps {
  preselectedScope?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  scope: string;
  message: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedScope = '' }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    location: '',
    scope: preselectedScope || 'Architecture & Design-Build',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (!preselectedScope) return;
    if (preselectedScope.startsWith('Similar to ')) {
      setForm((prev) => ({
        ...prev,
        scope: 'Architecture & Design-Build',
        message: `Interested in commissioning a project ${preselectedScope.toLowerCase()}.`,
      }));
    } else {
      setForm((prev) => ({ ...prev, scope: preselectedScope }));
    }
  }, [preselectedScope]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) nextErrors.location = 'Please specify the project site or city.';
    if (!form.message.trim() || form.message.trim().length < 12) {
      nextErrors.message = 'Please share a brief overview of your project goals (min 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden border-t border-[#F4F1EC]/15 bg-[#09090B]"
    >
      {/* Background Closing Architectural Reel */}
      <div className="absolute inset-0">
        <ReelVideo
          asset={CLOSING_VIDEO}
          showFrameTicks
          reelLabel="08 // COMMISSION"
          className="h-full w-full opacity-45"
          overlayClassName="bg-gradient-to-b from-[#09090B] via-[#09090B]/75 to-[#09090B]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 pb-14 pt-24 sm:px-8 sm:pt-32 md:px-12 md:pt-36">
        {/* Huge Conversion Headline */}
        <div className="mb-14 border-b border-[#F4F1EC]/15 pb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono-tech text-[11px] tracking-[0.26em] text-[#B89F80] uppercase">
              08 / 08 — INITIATE A COMMISSION
            </span>
            <span className="h-[1px] w-12 bg-[#B89F80]/50" />
          </div>
          <h2 className="font-display max-w-6xl text-[clamp(1.6rem,8.2vw,2.25rem)] font-extrabold leading-[0.93] tracking-[-0.03em] text-[#F4F1EC] uppercase sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            LET&apos;S BUILD SOMETHING{' '}
            <span className="font-serif-editorial font-normal italic text-[#B89F80]">
              EXTRAORDINARY.
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#F4F1EC]/80 sm:text-base">
            Whether commissioning a private coastal residence, commercial landmark, or structural engineering mandate, our senior principals review every inquiry personally.
          </p>

          {/* Direct Action CTAs */}
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#consultation-form"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('consultation-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              data-cursor="START"
              className="inline-flex items-center gap-2.5 bg-[#B89F80] px-6 py-4 text-xs font-semibold tracking-[0.18em] text-[#09090B] uppercase transition-colors hover:bg-[#F4F1EC]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/15550192834?text=Hello%20KRONEN%2C%20I%20would%20like%20to%20request%20an%20architectural%20%26%20construction%20consultation."
              target="_blank"
              rel="noreferrer"
              data-cursor="WHATSAPP"
              className="inline-flex items-center gap-2.5 border border-[#F4F1EC]/30 bg-[#09090B]/70 px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#F4F1EC] uppercase backdrop-blur-sm transition-colors hover:border-[#B89F80] hover:text-[#B89F80]"
            >
              <MessageCircle className="h-4 w-4 text-[#B89F80]" />
              WhatsApp Consultation
            </a>
            <a
              href="mailto:commissions@kronen-studio.com?subject=Project%20Consultation%20Request"
              data-cursor="EMAIL"
              className="inline-flex items-center gap-2.5 border border-[#F4F1EC]/30 bg-[#09090B]/70 px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#F4F1EC] uppercase backdrop-blur-sm transition-colors hover:border-[#B89F80] hover:text-[#B89F80]"
            >
              <Mail className="h-4 w-4 text-[#B89F80]" />
              Email Principals
            </a>
          </div>
        </div>

        {/* Form + Direct Studio Contact Grid */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Consultation Form */}
          <div
            id="consultation-form"
            className="border border-[#F4F1EC]/15 bg-[#121214]/90 p-6 backdrop-blur-md sm:p-10 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#F4F1EC]/10 pb-4">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#B89F80] uppercase">
                  PRIVATE CONSULTATION BRIEF
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold text-[#F4F1EC] uppercase">
                  Request a Consultation
                </h3>
              </div>
              <span className="font-mono-tech hidden text-[10px] tracking-[0.2em] text-[#8C8881] uppercase sm:block">
                RESPONSE WITHIN 24H
              </span>
            </div>

            {submitted ? (
              <div className="space-y-5 py-8">
                <div className="inline-flex h-12 w-12 items-center justify-center border border-[#B89F80] text-[#B89F80]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-display text-2xl font-bold text-[#F4F1EC] uppercase sm:text-3xl">
                  Brief Received, {form.name}.
                </h4>
                <p className="max-w-lg text-sm leading-relaxed text-[#8C8881] sm:text-base">
                  Your consultation request for <span className="text-[#F4F1EC]">{form.scope}</span> in{' '}
                  <span className="text-[#F4F1EC]">{form.location}</span> has been logged for principal review. For immediate dialogue, connect directly via WhatsApp or email below.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      location: '',
                      scope: 'Architecture & Design-Build',
                      message: '',
                    });
                  }}
                  className="inline-flex min-h-[44px] items-center border border-[#F4F1EC]/25 px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#F4F1EC] uppercase transition-colors hover:border-[#B89F80] hover:text-[#B89F80]"
                >
                  Submit Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alexander Vance"
                      className="w-full border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] placeholder-[#8C8881]/50 focus:border-[#B89F80] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#E2857B]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] placeholder-[#8C8881]/50 focus:border-[#B89F80] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#E2857B]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] placeholder-[#8C8881]/50 focus:border-[#B89F80] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                    >
                      Project Site / City *
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Zurich / Malibu / London"
                      className="w-full border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] placeholder-[#8C8881]/50 focus:border-[#B89F80] focus:outline-none"
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-[#E2857B]">{errors.location}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                  >
                    Primary Discipline
                  </label>
                  <select
                    id="contact-scope"
                    value={form.scope}
                    onChange={(e) => setForm({ ...form, scope: e.target.value })}
                    className="w-full border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] focus:border-[#B89F80] focus:outline-none"
                  >
                    <option value="Architecture & Design-Build">Architecture &amp; Turnkey Design-Build</option>
                    <option value="Architecture & Design">Architecture &amp; Design</option>
                    <option value="Residential Construction">Luxury Residential Construction</option>
                    <option value="Commercial Construction">Commercial Construction</option>
                    <option value="Structural Engineering">Structural Engineering</option>
                    <option value="Project Development">Project Development</option>
                    <option value="Interior Design">Architectural Interior Design</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech mb-2 block text-[10px] tracking-[0.2em] text-[#8C8881] uppercase"
                  >
                    Project Vision &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share site status, approximate scale, and target schedule..."
                    className="w-full resize-none border border-[#F4F1EC]/15 bg-[#09090B] px-4 py-3.5 text-sm text-[#F4F1EC] placeholder-[#8C8881]/50 focus:border-[#B89F80] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#E2857B]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[#F4F1EC] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#09090B] uppercase transition-colors hover:bg-[#B89F80]"
                >
                  Submit Project Inquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Studio Contacts & Offices */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6 border border-[#F4F1EC]/15 bg-[#121214]/75 p-6 backdrop-blur-md sm:p-8">
              <p className="font-mono-tech text-[10px] tracking-[0.24em] text-[#B89F80] uppercase">
                DIRECT CHANNELS
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:commissions@kronen-studio.com"
                  className="group flex items-center justify-between border-b border-[#F4F1EC]/10 pb-4 transition-colors hover:border-[#B89F80]"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#B89F80]" />
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                        New Commissions
                      </p>
                      <p className="text-sm font-medium text-[#F4F1EC] group-hover:text-[#B89F80]">
                        commissions@kronen-studio.com
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8C8881] group-hover:text-[#B89F80]" />
                </a>

                <a
                  href="https://wa.me/15550192834"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-[#F4F1EC]/10 pb-4 transition-colors hover:border-[#B89F80]"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[#B89F80]" />
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                        WhatsApp Desk
                      </p>
                      <p className="text-sm font-medium text-[#F4F1EC] group-hover:text-[#B89F80]">
                        +1 (555) 019-2834
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8C8881] group-hover:text-[#B89F80]" />
                </a>

                <a
                  href="tel:+41445802910"
                  className="group flex items-center justify-between pb-1 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#B89F80]" />
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
                        Zurich Studio Line
                      </p>
                      <p className="text-sm font-medium text-[#F4F1EC] group-hover:text-[#B89F80]">
                        +41 44 580 29 10
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8C8881] group-hover:text-[#B89F80]" />
                </a>
              </div>
            </div>

            {/* Studio Offices */}
            <div className="grid gap-4 border border-[#F4F1EC]/15 bg-[#121214]/75 p-6 backdrop-blur-md sm:grid-cols-2 sm:p-8">
              <div>
                <p className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Zurich HQ
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#8C8881]">
                  Talstrasse 82, 8001 Zürich
                  <br />
                  Switzerland
                </p>
              </div>
              <div>
                <p className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#B89F80] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Los Angeles
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#8C8881]">
                  8687 Melrose Ave, Suite 410
                  <br />
                  West Hollywood, CA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Footer */}
        <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-[#F4F1EC]/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold tracking-[0.24em] text-[#F4F1EC] uppercase">
              KRONEN
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8C8881] uppercase">
              © {new Date().getFullYear()} KRONEN ARCHITECTURE &amp; CONSTRUCTION
            </span>
          </div>
          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#8C8881] uppercase">
            ARCHITECTURAL &amp; CONSTRUCTION FOOTAGE COURTESY OF PEXELS CREATORS
          </p>
        </footer>
      </div>
    </section>
  );
};
