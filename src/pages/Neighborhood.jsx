import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
};

const PROXIMITY = [
  { time: 'Direct Access', place: 'W&OD Trail' },
  { time: '5 Min Walk', place: 'Downtown Leesburg' },
  { time: '10 Min Drive', place: 'Loudoun Wine Country' },
  { time: '15 Min Drive', place: 'Silver Line Metro' },
];

const Neighborhood = () => {
  return (
    <div className="w-full relative overflow-x-hidden bg-linen min-h-screen pt-24">
      {/* 1. HERO HEADER */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">
            <motion.span
              variants={fadeUp}
              className="block font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold mb-5"
            >
              Location &amp; Lifestyle
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl text-charcoal leading-tight"
            >
              Historic Charm.
              <br />
              <span className="italic text-charcoal/80">Modern Living.</span>
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* 2. EDITORIAL IMAGE BREAK */}
      <section className="px-6 pb-16 md:pb-24">
        <motion.div
          className="max-w-7xl mx-auto w-full h-[46vh] md:h-[62vh] relative overflow-hidden rounded-2xl group"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
        >
          <img
            src="/assets/neighborhood/leesburg.jpg"
            alt="Historic Downtown Leesburg"
            fetchPriority="high"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[1800ms] ease-out"
          />
        </motion.div>
      </section>

      {/* 3. MINIMAL PROXIMITY HAIRLINE STRIP */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-y border-charcoal/12 divide-y lg:divide-y-0 lg:divide-x divide-charcoal/12">
          {PROXIMITY.map((item) => (
            <div key={item.place} className="py-6 lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <span className="block font-sans uppercase tracking-[0.2em] text-[0.65rem] text-bronze font-semibold mb-1.5">
                {item.time}
              </span>
              <span className="font-serif text-xl md:text-2xl text-charcoal">{item.place}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. STORY & HIGHLIGHTS */}
      <section className="pb-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14">
          <motion.div
            className="lg:col-span-7 flex flex-col space-y-7"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.p variants={fadeUp} className="font-sans text-charcoal/80 text-lg md:text-xl leading-relaxed">
              Positioned at 23 Sycolin Rd SE, The Trail pairs brand-new residential craft with the walkability of historic Downtown Leesburg—where independent dining, coffee roasters, and galleries sit minutes from Loudoun’s vineyards and rolling countryside.
            </motion.p>

            <motion.p variants={fadeUp} className="font-sans text-charcoal/75 text-base md:text-lg leading-relaxed">
              Directly connected to the 45-mile Washington &amp; Old Dominion Trail, your morning run, evening stroll, and weekend ride begin the moment you step outside.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-4 p-8 bg-charcoal text-linen rounded-2xl">
              <p className="font-serif text-2xl md:text-3xl leading-snug">
                Walkable historic character, direct trail access, and elevated design—all at your doorstep.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 flex flex-col space-y-9 lg:pl-10 lg:border-l border-charcoal/10"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            <motion.div variants={fadeUp}>
              <h3 className="font-serif text-2xl text-charcoal mb-2.5">W&amp;OD Trail Access</h3>
              <p className="font-sans text-charcoal/70 text-sm md:text-base leading-relaxed">
                Immediate access to miles of paved greenway for cycling, running, and peaceful walks.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="font-serif text-2xl text-charcoal mb-2.5">Historic Downtown</h3>
              <p className="font-sans text-charcoal/70 text-sm md:text-base leading-relaxed">
                A short walk to King and Market Streets for boutique shopping, artisan coffee, and acclaimed dining.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 className="font-serif text-2xl text-charcoal mb-2.5">Regional Connectivity</h3>
              <p className="font-sans text-charcoal/70 text-sm md:text-base leading-relaxed">
                Minutes from Route 7, Dulles Airport, and the Ashburn Silver Line Metro station.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Neighborhood;
