import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
};

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=23+Sycolin+Rd+SE+Leesburg+VA+20175';

const Contact = () => {
  return (
    <div className="w-full relative overflow-x-hidden bg-white min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[54vh] min-h-[420px] flex flex-col justify-end bg-charcoal pt-24 overflow-hidden">
        <img
          src="/assets/exterior/street-angle.webp"
          alt="Street view of The Trail Leesburg at 23 Sycolin Rd SE"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-20">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeUp}
              className="block font-sans uppercase tracking-[0.25em] text-[#d7c4ac] text-xs font-semibold mb-4"
            >
              Pre-Leasing
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl text-linen leading-tight"
            >
              Coming <span className="italic text-linen/80">Soon.</span>
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* 2. COMING SOON & LOCATION CARD (concentric radii: 32px outer = 16px inner + 16px padding) */}
      <section className="p-4 bg-linen relative z-20 -mt-10 mx-4 md:mx-auto mb-24 rounded-[32px] max-w-5xl shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          {/* Left: Leasing Status (directly on linen, no inner white box) */}
          <motion.div
            className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div>
              <span className="block font-sans uppercase tracking-[0.22em] text-[0.65rem] text-bronze font-semibold mb-4">
                Leasing Updates
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-snug mb-4">
                Inquiries opening soon.
              </h2>
              <p className="font-sans text-charcoal/70 text-sm md:text-base leading-relaxed">
                The Trail Leesburg is currently in development. Leasing inquiries, pricing releases, and private tours will open closer to delivery.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-charcoal/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block font-sans uppercase tracking-[0.2em] text-[0.62rem] text-charcoal/50 font-semibold mb-1">
                  Developer
                </span>
                <span className="font-serif text-xl text-charcoal">Big T Properties</span>
              </div>
              <span className="font-sans uppercase tracking-[0.2em] text-[0.65rem] font-semibold text-olive bg-olive/10 px-3.5 py-1.5 rounded-full">
                In Development
              </span>
            </div>
          </motion.div>

          {/* Right: Location */}
          <motion.div
            className="md:col-span-5 bg-charcoal text-linen rounded-[16px] p-8 md:p-10 flex flex-col justify-between"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div>
              <span className="block font-sans uppercase tracking-[0.22em] text-[0.65rem] text-[#d7c4ac] font-semibold mb-4">
                Site Location
              </span>
              <div className="font-serif text-2xl md:text-3xl text-linen leading-snug mb-3">
                <p>23 Sycolin Rd SE</p>
                <p className="text-linen/80">Leesburg, VA 20175</p>
              </div>
              <p className="font-sans text-linen/65 text-sm leading-relaxed">
                Directly adjacent to the W&amp;OD Trail and minutes from Downtown Leesburg.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-linen/12">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 border-b border-linen/45 text-linen pb-1 hover:border-linen transition-colors font-sans uppercase tracking-[0.2em] text-xs font-semibold"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
