import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const PhotoCard = ({ src, alt, title, className = '' }) => (
  <motion.div
    variants={fadeUp}
    className={`group relative overflow-hidden rounded-2xl bg-charcoal/10 ${className}`}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
    />
    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
    <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
      <h3 className="font-serif text-2xl md:text-3xl text-white">{title}</h3>
    </div>
  </motion.div>
);

const Amenities = () => {
  return (
    <div className="w-full relative overflow-x-hidden bg-linen min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[58vh] min-h-[420px] md:h-[66vh] flex flex-col justify-end bg-charcoal overflow-hidden pt-24">
        <img
          src="/assets/courtyard/courtyard-aerial.webp"
          alt="Aerial view of The Trail Leesburg central courtyard"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-16">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-xl">
            <motion.span
              variants={fadeUp}
              className="block font-sans uppercase tracking-[0.25em] text-[#d7c4ac] text-xs font-semibold mb-4"
            >
              Curated Lifestyle
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl text-linen leading-tight"
            >
              Exceptional <br />
              <span className="italic text-linen/80">Spaces.</span>
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* 2. AMENITIES EDITORIAL GRID */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
          {/* Row 1: Outdoor Courtyard */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <PhotoCard
              src="/assets/courtyard/cafe-plaza.webp"
              alt="Central Courtyard and Cafe Plaza"
              title="Central Courtyard"
              className="md:col-span-8 h-[380px] md:h-[480px]"
            />
            <PhotoCard
              src="/assets/courtyard/courtyard-lounge.webp"
              alt="Courtyard Garden Lounge"
              title="Garden Lounge"
              className="md:col-span-4 h-[340px] md:h-[480px]"
            />
          </motion.div>

          {/* Row 2: Lounge & Pantry */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <PhotoCard
              src="/assets/amenities/lounge-fireplace.webp"
              alt="Fireplace Lounge"
              title="Fireplace Lounge"
              className="md:col-span-7 h-[380px] md:h-[470px]"
            />
            <PhotoCard
              src="/assets/amenities/pantry-island.webp"
              alt="Resident Pantry"
              title="Resident Pantry"
              className="md:col-span-5 h-[340px] md:h-[470px]"
            />
          </motion.div>

          {/* Row 3: Leasing & Mail Room */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <PhotoCard
              src="/assets/amenities/leasing-desk.webp"
              alt="Leasing Gallery"
              title="Leasing Gallery"
              className="md:col-span-6 h-[340px] md:h-[420px]"
            />
            <PhotoCard
              src="/assets/amenities/mail-room.webp"
              alt="Mail and Package Room"
              title="Mail & Package Room"
              className="md:col-span-6 h-[340px] md:h-[420px]"
            />
          </motion.div>

          {/* Row 4: Coworking Suite (concentric radii: 32px outer = 16px inner + 16px padding; exact matched tile heights) */}
          <motion.div
            className="bg-white rounded-[32px] p-4 border border-charcoal/6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <div className="px-3 pt-2 pb-4">
              <h2 className="font-serif text-3xl text-charcoal">Executive Coworking</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-6 rounded-[16px] overflow-hidden h-[260px] md:h-[340px] group">
                <img
                  src="/assets/amenities/coworking-lounge.webp"
                  alt="Coworking Lounge"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
              <div className="md:col-span-3 rounded-[16px] overflow-hidden h-[260px] md:h-[340px] group">
                <img
                  src="/assets/amenities/coworking-banquette.webp"
                  alt="Coworking Banquette"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
              <div className="md:col-span-3 rounded-[16px] overflow-hidden h-[260px] md:h-[340px] group">
                <img
                  src="/assets/amenities/private-office.webp"
                  alt="Private Office"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
            </div>
          </motion.div>

          {/* Row 5: Meeting Room & Wellness Center */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <PhotoCard
              src="/assets/amenities/meeting-room.webp"
              alt="Private Meeting Room"
              title="Meeting Room"
              className="md:col-span-5 h-[360px] md:h-[440px]"
            />
            <PhotoCard
              src="/assets/amenities/wellness-main.webp"
              alt="Wellness Center with treadmills, free weights, lockers, and hydration bar"
              title="Wellness Center"
              className="md:col-span-7 h-[360px] md:h-[440px]"
            />
          </motion.div>

          {/* Row 6: Rooftop & Pet Spa */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <PhotoCard
              src="/assets/amenities/rooftop.png"
              alt="Rooftop Terrace"
              title="Rooftop Terrace"
              className="md:col-span-7 h-[340px] md:h-[410px]"
            />
            <PhotoCard
              src="/assets/amenities/dogwash.png"
              alt="Luxury Pet Spa"
              title="Pet Spa"
              className="md:col-span-5 h-[340px] md:h-[410px]"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
