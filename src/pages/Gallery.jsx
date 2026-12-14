import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Curated, non-redundant chapters — explicit matched heights per row so every tile lines up to the pixel
const GALLERY_CHAPTERS = [
  {
    id: 'residences',
    num: '01',
    label: 'Residences',
    items: [
      {
        id: 'living-room',
        src: '/assets/apartment/living-room.webp',
        title: 'Living & Dining',
        span: 'md:col-span-8 h-[280px] md:h-[440px]',
      },
      {
        id: 'bedroom',
        src: '/assets/apartment/bedroom.webp',
        title: 'Primary Bedroom',
        span: 'md:col-span-4 h-[280px] md:h-[440px]',
      },
      {
        id: 'entry-kitchen',
        src: '/assets/apartment/entry-kitchen.webp',
        title: 'Kitchen & Movable Island',
        span: 'md:col-span-5 h-[280px] md:h-[340px]',
      },
      {
        id: 'kitchen-detail',
        src: '/assets/apartment/kitchen.png',
        title: 'Shaker Cabinetry & Zellige Tile',
        span: 'md:col-span-3 h-[280px] md:h-[340px]',
      },
      {
        id: 'bathroom',
        src: '/assets/apartment/bathroom.png',
        title: 'Spa Bathroom',
        span: 'md:col-span-4 h-[280px] md:h-[340px]',
      },
    ],
  },
  {
    id: 'amenities',
    num: '02',
    label: 'Amenity Spaces',
    items: [
      {
        id: 'lounge-fireplace',
        src: '/assets/amenities/lounge-fireplace.webp',
        title: 'Fireplace Lounge',
        span: 'md:col-span-7 h-[280px] md:h-[430px]',
      },
      {
        id: 'pantry-island',
        src: '/assets/amenities/pantry-island.webp',
        title: 'Resident Pantry',
        span: 'md:col-span-5 h-[280px] md:h-[430px]',
      },
      {
        id: 'coworking-lounge',
        src: '/assets/amenities/coworking-lounge.webp',
        title: 'Coworking Lounge',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
      {
        id: 'private-office',
        src: '/assets/amenities/private-office.webp',
        title: 'Private Office Suite',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
      {
        id: 'meeting-room',
        src: '/assets/amenities/meeting-room.webp',
        title: 'Meeting Room',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
      {
        id: 'mail-room',
        src: '/assets/amenities/mail-room.webp',
        title: 'Mail & Package Room',
        span: 'md:col-span-5 h-[280px] md:h-[420px]',
      },
      {
        id: 'wellness-studio',
        src: '/assets/amenities/wellness-main.webp',
        title: 'Wellness Center',
        span: 'md:col-span-7 h-[280px] md:h-[420px]',
      },
      {
        id: 'rooftop',
        src: '/assets/amenities/rooftop.png',
        title: 'Rooftop Terrace',
        span: 'md:col-span-7 h-[280px] md:h-[420px]',
      },
      {
        id: 'dogwash',
        src: '/assets/amenities/dogwash.png',
        title: 'Pet Spa',
        span: 'md:col-span-5 h-[280px] md:h-[420px]',
      },
    ],
  },
  {
    id: 'courtyard',
    num: '03',
    label: 'Architecture & Courtyard',
    items: [
      {
        id: 'street-view',
        src: '/assets/exterior/street-view.webp?v=2',
        title: 'Sycolin Road Facade',
        span: 'md:col-span-8 h-[280px] md:h-[440px]',
      },
      {
        id: 'water-feature',
        src: '/assets/courtyard/water-feature.webp',
        title: 'Stone Water Feature',
        span: 'md:col-span-4 h-[280px] md:h-[440px]',
      },
      {
        id: 'courtyard-entry',
        src: '/assets/courtyard/courtyard-entry.webp',
        title: 'Courtyard Entryway',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
      {
        id: 'cafe-plaza',
        src: '/assets/courtyard/cafe-plaza.webp',
        title: 'Cafe Terrace & Lawn',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
      {
        id: 'courtyard-aerial',
        src: '/assets/courtyard/courtyard-aerial.webp',
        title: 'Courtyard Aerial',
        span: 'md:col-span-4 h-[280px] md:h-[320px]',
      },
    ],
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'residences', label: 'Residences' },
  { id: 'amenities', label: 'Amenity Spaces' },
  { id: 'courtyard', label: 'Architecture & Courtyard' },
];

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);

  const visibleChapters = useMemo(() => {
    if (activeTab === 'all') return GALLERY_CHAPTERS;
    return GALLERY_CHAPTERS.filter((ch) => ch.id === activeTab);
  }, [activeTab]);

  // Flat list of currently visible photos for seamless lightbox prev/next
  const flatItems = useMemo(
    () =>
      visibleChapters.flatMap((ch) =>
        ch.items.map((item) => ({ ...item, chapterLabel: ch.label }))
      ),
    [visibleChapters]
  );

  const activeItem = lightboxIndex !== null ? flatItems[lightboxIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % flatItems.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + flatItems.length) % flatItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, flatItems.length]);

  const handleClose = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setLightboxIndex(null);
  };

  let runningIndex = 0;

  return (
    <div className="w-full relative overflow-x-hidden bg-linen min-h-screen pt-24">
      {/* 1. CLEAN LIGHT EDITORIAL HEADER (distinct from dark-hero pages) */}
      <section className="pt-14 pb-10 md:pt-20 md:pb-14 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-charcoal/12"
          >
            <div>
              <span className="block font-sans uppercase tracking-[0.25em] text-bronze text-xs font-semibold mb-4">
                Gallery
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-charcoal leading-tight">
                A Closer <span className="italic text-charcoal/75">Look.</span>
              </h1>
            </div>

            {/* Clean Underline Category Tabs */}
            <div className="flex flex-wrap gap-6" role="tablist" aria-label="Gallery chapters">
              {FILTER_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`pb-1.5 font-sans uppercase tracking-[0.18em] text-xs font-semibold transition-all cursor-pointer border-b-2 ${
                      isSelected
                        ? 'text-charcoal border-charcoal'
                        : 'text-charcoal/45 border-transparent hover:text-charcoal'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CURATED EDITORIAL CHAPTERS */}
      <section className="pb-28 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {visibleChapters.map((chapter, chIdx) => (
            <div key={chapter.id}>
              <div className="flex items-baseline space-x-4 mb-8">
                <span className="font-sans text-xs tracking-[0.25em] text-bronze font-semibold">
                  {chapter.num}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-charcoal">{chapter.label}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {chapter.items.map((item, itemIdx) => {
                  const flatIdx = runningIndex++;
                  const isFirstHero = chIdx === 0 && itemIdx === 0;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxIndex(flatIdx)}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.3 }}
                      className={`group relative rounded-xl overflow-hidden bg-charcoal/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${item.span}`}
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        fetchPriority={isFirstHero ? 'high' : undefined}
                        loading={isFirstHero ? undefined : 'lazy'}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="font-serif text-xl text-white">{item.title}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NATIVE <dialog> LIGHTBOX */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onClose={() => setLightboxIndex(null)}
        className="m-auto w-[94vw] max-w-6xl bg-transparent p-0 border-0 overflow-visible"
      >
        {activeItem && (
          <div className="bg-charcoal rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div className="flex items-baseline gap-3">
                <h1 id="lightbox-title" className="font-serif text-xl text-linen">
                  {activeItem.title}
                </h1>
                <span className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-linen/50">
                  {activeItem.chapterLabel} · {lightboxIndex + 1} / {flatItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                autoFocus
                aria-label="Close photo viewer"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-linen transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative bg-black/50 flex items-center justify-center max-h-[78vh] min-h-[300px]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
              {flatItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/80 hover:bg-charcoal text-linen border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % flatItems.length)}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/80 hover:bg-charcoal text-linen border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default Gallery;
