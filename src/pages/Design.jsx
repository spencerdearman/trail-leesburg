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

const INTERIOR_STUDIES = [
  {
    title: 'Resident Pantry',
    description: 'Olive cabinetry, marble counters, Zellige tile, and brass fixtures.',
    image: '/assets/amenities/pantry-elevation.webp',
    alt: 'Olive pantry cabinetry, marble counters, and brass lighting',
  },
  {
    title: 'Common Lounges',
    description: 'European oak floors, wrapped wood ceiling beams, and deep accent paint.',
    image: '/assets/amenities/pantry-lounge-view.webp',
    alt: 'View across wood island into the beamed fireplace lounge',
  },
];

const Design = () => {
  const teamMembers = [
    { id: 'dcs', name: 'DCS Design', role: 'Architect', logoSrc: '/assets/logos/dcs.png' },
    { id: 'clay', name: 'CLAY CONSTRUCTION', role: 'Pre-Construction Consultants', logoSrc: '/assets/logos/clay.png' },
    { id: 'urban', name: 'urban', role: 'Civil Engineer / Landscape', logoSrc: '/assets/logos/urban.png' },
    { id: 'cates', name: 'CATES ENGINEERING', role: 'Structural Engineer', logoSrc: '/assets/logos/cates.png' },
    { id: 'mep', name: 'MEP Designs', role: 'MEP Engineer', logoSrc: '/assets/logos/mep.png' },
    { id: 'wldwst', name: 'wldwst', role: 'Interior Design', logoSrc: '/assets/logos/wldwst.png' },
  ];

  return (
    <div className="w-full relative overflow-x-hidden bg-linen min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[58vh] min-h-[420px] md:h-[66vh] flex flex-col justify-end bg-charcoal overflow-hidden pt-24">
        <img
          src="/assets/courtyard/courtyard-entry.webp"
          alt="Brick and limestone facade framing the central courtyard"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-16">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeUp}
              className="block font-sans uppercase tracking-[0.25em] text-[#d7c4ac] text-xs font-semibold mb-4"
            >
              Aesthetic Vision
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-serif text-5xl md:text-7xl text-linen leading-tight"
            >
              Sophisticated <br />
              <span className="italic text-linen/80">Textures.</span>
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* 2. ARCHITECTURE & LANDSCAPE */}
      <section className="py-20 md:py-28 px-6 bg-white border-b border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="lg:col-span-5">
              <span className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3">
                Architecture &amp; Landscape
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal leading-snug mb-5">
                Designed around the courtyard.
              </h2>
              <p className="font-sans text-charcoal/70 text-base leading-relaxed">
                Brick facades, limestone detailing, and landscaped planting beds wrap an open-air courtyard with outdoor seating, a central lawn, and a stone water feature.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden h-[280px] sm:h-[340px] group">
                <img
                  src="/assets/courtyard/courtyard-plan.webp"
                  alt="Courtyard landscape plan"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl overflow-hidden h-[280px] sm:h-[340px] group">
                <img
                  src="/assets/courtyard/water-feature.webp"
                  alt="Stone water feature and courtyard brickwork"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. INTERIOR PALETTE */}
      <section className="py-24 md:py-32 px-6 bg-linen">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="max-w-2xl mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3"
            >
              Interiors by wldwst
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-3xl md:text-4xl text-charcoal leading-snug"
            >
              Natural wood tones and linen furnishings balanced against rich heritage palettes.
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {INTERIOR_STUDIES.map((study, idx) => (
              <motion.article
                key={study.title}
                className="bg-white rounded-2xl border border-charcoal/6 overflow-hidden flex flex-col group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
              >
                <div className="aspect-[16/10] overflow-hidden bg-charcoal/10">
                  <img
                    src={study.image}
                    alt={study.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-2xl text-charcoal mb-2">{study.title}</h3>
                  <p className="font-sans text-charcoal/70 text-sm leading-relaxed">{study.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Residence Finishes (concentric radii: 32px outer = 16px inner + 16px padding) */}
          <motion.div
            className="bg-white p-4 rounded-[32px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-charcoal/6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="lg:col-span-5 px-4 py-3 md:px-6">
              <h3 className="font-serif text-3xl text-charcoal mb-4">Refined Finishes &amp; Fixtures</h3>
              <p className="font-sans text-charcoal/70 text-base leading-relaxed">
                Off-white and mushroom-tone shaker cabinetry, cool-toned quartz, Zellige-inspired tile, aged brass accents, and polished nickel fixtures throughout.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="rounded-[16px] overflow-hidden h-[240px] sm:h-[300px] group">
                <img
                  src="/assets/apartment/kitchen.png"
                  alt="Residence kitchen finishes"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="rounded-[16px] overflow-hidden h-[240px] sm:h-[300px] group">
                <img
                  src="/assets/apartment/bathroom.png"
                  alt="Residence bathroom finishes"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-24 px-6 bg-white border-t border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <span className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3">
                Developer
              </span>
              <h2 className="font-serif text-4xl text-charcoal">Big T Properties</h2>
            </div>
            <div className="flex items-center">
              <p className="font-sans text-charcoal/70 text-base leading-relaxed">
                Dedicated to creating exceptional living spaces that blend modern luxury with community heritage.
              </p>
            </div>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <span className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-12">
              Design Team
            </span>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
              {teamMembers.map((member) => (
                <motion.div key={member.id} variants={fadeUp} className="flex flex-col">
                  <div className="h-20 w-full flex items-center justify-start mb-4">
                    <img
                      src={member.logoSrc}
                      alt={`${member.name} logo`}
                      loading="lazy"
                      className="max-h-full max-w-[155px] object-contain opacity-80 mix-blend-multiply grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <h4 className="font-sans text-charcoal font-semibold text-base mb-0.5">{member.name}</h4>
                  <p className="font-sans text-charcoal/55 text-xs uppercase tracking-widest">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Design;
