import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14 } },
};

const Home = () => {
  return (
    <div className="w-full relative overflow-x-hidden">
      {/* 1. HERO SECTION — Editorial white typography floating cleanly in the upper sky across both mobile and desktop */}
      <section className="relative w-full h-[calc(100dvh+110px)] min-h-[100lvh] md:h-screen md:min-h-[720px] flex items-start overflow-hidden bg-charcoal">
        <img
          src="/assets/exterior/street-view.webp?v=2"
          alt="The Trail Leesburg exterior architecture and central courtyard"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[50%_78%] md:object-[50%_85%]"
        />
        {/* Starts at exact #2f3435 at the top edge and dissolves smoothly into the sky so the building stays completely unobstructed */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, #2f3435 0%, rgba(47,52,53,0.72) 12%, rgba(47,52,53,0.36) 32%, rgba(47,52,53,0.1) 50%, rgba(47,52,53,0) 64%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pt-[calc(6rem+env(safe-area-inset-top))] md:pt-28">
          <motion.div
            className="max-w-xs sm:max-w-sm md:max-w-xl md:mx-auto md:text-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
          >
            <div className="flex items-center md:justify-center space-x-3 mb-3.5 md:mb-4">
              <span className="h-px w-8 md:w-10 bg-linen/80" />
              <span className="font-sans uppercase tracking-[0.24em] text-linen/90 text-[0.65rem] md:text-[0.68rem] font-semibold">
                The New Standard
              </span>
              <span className="hidden md:block h-px w-10 bg-linen/80" />
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-3.5 md:mb-4 leading-[1.04] drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
              Expect <br className="md:hidden" />
              <span className="italic text-white/95">More.</span>
            </h1>

            <p className="font-sans text-white/90 text-sm md:text-base leading-relaxed mb-6 md:max-w-md md:mx-auto drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
              Refined 1 &amp; 2 bedroom residences redefining upscale living in Leesburg.
            </p>

            <Link
              to="/floorplans"
              className="inline-flex items-center space-x-2 border-b border-white text-white pb-1 hover:opacity-80 transition-opacity uppercase tracking-[0.2em] text-xs font-semibold"
            >
              <span>View Residences</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. INTRO STATEMENT */}
      <section className="py-24 md:py-36 bg-linen px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.h2
            variants={fadeUp}
            className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-7"
          >
            Step inside and discover <br className="hidden md:block" />
            <span className="italic text-charcoal/80">more in every detail.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-sans text-charcoal/75 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Directly along the W&amp;OD Trail and steps from Downtown Leesburg, our new Class A residences bring modern finishes and walkable convenience home.
          </motion.p>
        </motion.div>
      </section>

      {/* 3. THE COURTYARD */}
      <section className="py-24 md:py-32 bg-white px-6 border-t border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="max-w-lg">
              <span className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3">
                Outdoor Living
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
                The Central <span className="italic text-charcoal/80">Courtyard</span>
              </h2>
              <p className="font-sans text-charcoal/70 text-sm md:text-base leading-relaxed">
                Shaded cafe seating, native perennial gardens, and a tranquil green lawn framed in brick and limestone.
              </p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <Link
                to="/gallery"
                className="inline-flex items-center space-x-2 border-b border-charcoal/30 text-charcoal pb-1 hover:text-bronze hover:border-bronze transition-colors uppercase tracking-widest text-xs font-semibold"
              >
                <span>View Gallery</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="md:col-span-7 rounded-2xl overflow-hidden h-[320px] md:h-[460px] group"
            >
              <img
                src="/assets/courtyard/courtyard-panorama.webp"
                alt="Central courtyard green lawn, boulders, and cafe seating"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="md:col-span-5 rounded-2xl overflow-hidden h-[320px] md:h-[460px] group"
            >
              <img
                src="/assets/courtyard/courtyard-canopy.webp"
                alt="Dappled sunlight beneath courtyard trees and limestone walkway"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000 ease-out"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. AMENITIES BENTO */}
      <section className="py-24 md:py-32 bg-linen px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <span className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3">
                Elevated Experiences
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
                Resort-Inspired <span className="italic text-charcoal/80">Amenities</span>
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-5 md:mt-0">
              <Link
                to="/amenities"
                className="inline-flex items-center space-x-2 border-b border-charcoal/30 text-charcoal pb-1 hover:text-bronze hover:border-bronze transition-colors uppercase tracking-widest text-xs font-semibold"
              >
                <span>Explore All Amenities</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[260px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {/* Resident Lounge (Large) */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 lg:col-span-2 row-span-2 relative rounded-2xl overflow-hidden group"
            >
              <img
                src="/assets/amenities/lounge-open.webp"
                alt="Open Resident Lounge and Pantry"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                <h3 className="font-serif text-3xl text-white mb-1.5">Resident Lounge</h3>
                <p className="font-sans text-white/85 text-sm">Beamed ceilings, built-ins, and resident pantry.</p>
              </div>
            </motion.div>

            {/* Coworking */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group"
            >
              <img
                src="/assets/amenities/coworking-offices.webp"
                alt="Executive Coworking and Private Offices"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-serif text-2xl text-white mb-1">Coworking Suite</h3>
                <p className="font-sans text-white/85 text-xs md:text-sm">Private offices, Zoom rooms, and lounge seating.</p>
              </div>
            </motion.div>

            {/* Wellness Center */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group"
            >
              <img
                src="/assets/amenities/wellness-main.webp"
                alt="Wellness Center with treadmills, free weights, lockers, and hydration bar"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-serif text-2xl text-white mb-1">Wellness Center</h3>
                <p className="font-sans text-white/85 text-xs md:text-sm">Cardio, free weights, lockers, and hydration bar.</p>
              </div>
            </motion.div>

            {/* Pet Spa */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group"
            >
              <img
                src="/assets/amenities/dogwash.png"
                alt="Luxury Pet Spa"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-serif text-2xl text-white mb-1">Luxury Pet Spa</h3>
                <p className="font-sans text-white/85 text-xs md:text-sm">Custom tiled wash stations steps from the trail.</p>
              </div>
            </motion.div>

            {/* Rooftop Terrace */}
            <motion.div
              variants={fadeUp}
              className="col-span-1 md:col-span-2 row-span-1 relative rounded-2xl overflow-hidden group"
            >
              <img
                src="/assets/amenities/rooftop.png"
                alt="Rooftop Terrace"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 p-8 md:p-10 flex flex-col md:flex-row md:items-end justify-between">
                <div>
                  <h3 className="font-serif text-3xl text-white mb-1.5">Rooftop Terrace</h3>
                  <p className="font-sans text-white/85 text-sm">Firepit lounge and covered outdoor dining kitchen.</p>
                </div>
                <Link
                  to="/amenities"
                  className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-semibold text-white border-b border-white/50 pb-1 hover:border-white transition-colors w-max"
                >
                  <span>All Amenities</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. RESIDENCES / FINISHES */}
      <section className="py-24 md:py-36 bg-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            className="lg:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={stagger}
          >
            <motion.span
              variants={fadeUp}
              className="font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold block mb-3"
            >
              The Residences
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-6"
            >
              Refined <span className="italic text-charcoal/80">Finishes.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-sans text-charcoal/70 text-base leading-relaxed mb-10 max-w-md"
            >
              Open floorplans wrapped in warm textures and timeless tones crafted by wldwst.
            </motion.p>

            <motion.div variants={stagger} className="space-y-6">
              <motion.div variants={fadeUp} className="border-l border-bronze/40 pl-5">
                <h4 className="font-serif text-xl text-charcoal mb-1">Shaker Cabinetry</h4>
                <p className="font-sans text-charcoal/65 text-sm">Off-white kitchen and mushroom-tone bath cabinets.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="border-l border-bronze/40 pl-5">
                <h4 className="font-serif text-xl text-charcoal mb-1">Zellige-Inspired Tile</h4>
                <p className="font-sans text-charcoal/65 text-sm">Artisanal glossy porcelain across backsplashes and bath surrounds.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="border-l border-bronze/40 pl-5">
                <h4 className="font-serif text-xl text-charcoal mb-1">Cool-Toned Quartz</h4>
                <p className="font-sans text-charcoal/65 text-sm">Paired with polished nickel hardware and light European oak plank.</p>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-11 flex items-center gap-7">
              <Link
                to="/floorplans"
                className="inline-flex items-center space-x-2.5 bg-charcoal text-linen px-7 py-3.5 rounded-full font-sans uppercase tracking-[0.18em] text-xs font-semibold hover:bg-bronze transition-colors"
              >
                <span>Explore Floorplans</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/design"
                className="inline-flex items-center space-x-2 border-b border-charcoal/35 text-charcoal pb-1 hover:text-bronze hover:border-bronze transition-colors uppercase tracking-widest text-xs font-semibold"
              >
                <span>Design Story</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Overlapping Residences Photography (sculptural opposing 80px diagonal corners + concentric 4px border) */}
          <div className="lg:w-1/2 w-full relative min-h-[460px] md:min-h-[580px]">
            <motion.div
              className="absolute top-0 right-0 w-[80%] h-[70%] rounded-2xl md:rounded-tl-[80px] overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <img
                src="/assets/apartment/kitchen-island.webp"
                alt="Gourmet kitchen with shaker cabinetry and movable quartz island"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              className="absolute bottom-0 left-0 w-[54%] h-[52%] rounded-[20px] md:rounded-br-[84px] overflow-hidden shadow-2xl z-10 border-4 border-white"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <img
                src="/assets/apartment/bath-suite.webp"
                alt="Spa bathroom with mushroom-tone shaker vanity and Zellige tile"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
