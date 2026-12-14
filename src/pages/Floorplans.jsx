import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { floorplans } from '../data/floorplans';
import FloorplanCard from '../components/FloorplanCard';
import FilterBar from '../components/FilterBar';
import FloorplanModal from '../components/FloorplanModal';

const VALID_TYPES = ['all', '1', '1-den', '2', '2-den'];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const Floorplans = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramType = searchParams.get('type');
  const activeType = VALID_TYPES.includes(paramType) ? paramType : 'all';

  const [sort, setSort] = useState('featured');
  const [selectedFloorplan, setSelectedFloorplan] = useState(null);

  const filters = useMemo(() => ({ type: activeType, sort }), [activeType, sort]);

  const handleFilterChange = (name, value) => {
    if (name === 'sort') {
      setSort(value);
      return;
    }
    if (name === 'type') {
      const nextParams = new URLSearchParams(searchParams);
      if (value === 'all') {
        nextParams.delete('type');
      } else {
        nextParams.set('type', value);
      }
      setSearchParams(nextParams, { replace: true });
    }
  };

  const filteredFloorplans = useMemo(() => {
    let result = [...floorplans];

    if (filters.type === '1') {
      result = result.filter((plan) => plan.type === '1 Bedroom');
    } else if (filters.type === '1-den') {
      result = result.filter((plan) => plan.type === '1 Bedroom + Den');
    } else if (filters.type === '2') {
      result = result.filter((plan) => plan.type === '2 Bedroom');
    } else if (filters.type === '2-den') {
      result = result.filter((plan) => plan.type === '2 Bedroom + Den');
    }

    if (filters.sort === 'price-asc') {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (filters.sort === 'price-desc') {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (filters.sort === 'sqft-asc') {
      result.sort((a, b) => a.sqft - b.sqft);
    } else if (filters.sort === 'sqft-desc') {
      result.sort((a, b) => b.sqft - a.sqft);
    }

    return result;
  }, [filters]);

  return (
    <div className="w-full relative overflow-x-hidden bg-white min-h-screen">
      {/* 1. Header Section */}
      <section className="relative w-full h-[60vh] min-h-[440px] md:h-[68vh] flex flex-col justify-end bg-charcoal overflow-hidden pt-24">
        <img
          src="/assets/apartment/bedroom.webp"
          alt="Sunlit primary bedroom at The Trail Leesburg"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/65 to-charcoal z-0" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-20">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
            <motion.span
              variants={fadeUpVariant}
              className="block font-sans uppercase tracking-[0.25em] text-[#d7c4ac] text-xs font-semibold mb-4"
            >
              Residences
            </motion.span>
            <motion.h1
              variants={fadeUpVariant}
              className="font-serif text-5xl md:text-7xl text-linen leading-tight mb-6"
            >
              Refined living, <br />
              <span className="italic text-linen/80">tailored to you.</span>
            </motion.h1>
            <motion.p
              variants={fadeUpVariant}
              className="font-sans text-linen/80 text-base md:text-lg leading-relaxed"
            >
              One- and two-bedroom floorplans, with select den layouts.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 2. Filter Bar */}
      <section className="px-6 relative z-20 -mt-10 mb-14">
        <div className="max-w-7xl mx-auto">
          <FilterBar filters={filters} onFilterChange={handleFilterChange} />
        </div>
      </section>

      {/* 3. Grid Section */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 border-b border-charcoal/10 pb-4 flex items-center justify-between">
            <span className="font-sans text-charcoal/60 text-sm font-medium tracking-wide">
              Showing <span className="text-charcoal font-semibold">{filteredFloorplans.length}</span>{' '}
              {filteredFloorplans.length === 1 ? 'Residence' : 'Residences'}
            </span>
            {filters.type !== 'all' && (
              <button
                type="button"
                onClick={() => handleFilterChange('type', 'all')}
                className="font-sans text-xs uppercase tracking-widest text-bronze hover:text-charcoal font-semibold cursor-pointer"
              >
                Show All Plans
              </button>
            )}
          </div>

          {filteredFloorplans.length > 0 ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <AnimatePresence mode="popLayout">
                {filteredFloorplans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    layout
                    variants={fadeUpVariant}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35 }}
                  >
                    <FloorplanCard plan={plan} onClick={setSelectedFloorplan} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              className="py-24 flex flex-col items-center justify-center text-center bg-linen/40 rounded-3xl border border-charcoal/5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="font-serif text-3xl text-charcoal mb-4">No exact matches found.</h3>
              <p className="font-sans text-charcoal/65 mb-8 max-w-md">
                Try clearing your filters to browse all 17 available floorplans.
              </p>
              <button
                type="button"
                className="uppercase font-sans font-semibold tracking-widest text-xs border border-charcoal text-charcoal px-8 py-3 rounded-full hover:bg-charcoal hover:text-linen transition-all cursor-pointer"
                onClick={() => {
                  handleFilterChange('type', 'all');
                  handleFilterChange('sort', 'featured');
                }}
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <FloorplanModal plan={selectedFloorplan} onClose={() => setSelectedFloorplan(null)} />
    </div>
  );
};

export default Floorplans;
