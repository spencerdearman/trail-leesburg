import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/design', label: 'Design' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/floorplans', label: 'Residences' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/neighborhood', label: 'Neighborhood' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((window.scrollY || document.documentElement.scrollTop) > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Pages with full-bleed dark photography heroes (Gallery & Neighborhood use clean light headers)
  const isDarkHeroPage = ['/', '/design', '/amenities', '/floorplans', '/contact'].includes(location.pathname);

  // Sync <meta name="theme-color"> with scroll + menu state too
  useEffect(() => {
    const topColor = isMenuOpen
      ? '#2f3435'
      : isScrolled
        ? '#ffffff'
        : isDarkHeroPage
          ? '#2f3435'
          : '#f4f1eb';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', topColor);
  }, [isMenuOpen, isScrolled, isDarkHeroPage]);

  const topEdgeTint = isMenuOpen
    ? 'bg-charcoal'
    : isScrolled
      ? 'bg-white'
      : isDarkHeroPage
        ? 'bg-charcoal'
        : 'bg-linen';

  const navBg = isMenuOpen
    ? 'bg-transparent border-transparent shadow-none'
    : isScrolled
      ? 'bg-white border-b border-charcoal/10 shadow-sm'
      : 'bg-transparent border-transparent';

  const textColor = isMenuOpen
    ? 'text-linen'
    : isScrolled
      ? 'text-charcoal'
      : isDarkHeroPage
        ? 'text-linen'
        : 'text-charcoal';

  const ctaClasses = isMenuOpen
    ? 'border-linen/40 text-linen hover:bg-linen hover:text-charcoal'
    : isScrolled || !isDarkHeroPage
      ? 'bg-charcoal text-linen border-charcoal hover:bg-bronze hover:border-bronze'
      : 'bg-linen/95 text-charcoal border-linen/95 hover:bg-white shadow-md';

  return (
    <>
      {/* Solid top safe-area tint strip so iOS Safari samples the exact matching header color (never defaulting to white on dark heroes) */}
      <div
        aria-hidden="true"
        className={`fixed top-0 inset-x-0 z-[60] pointer-events-none transition-colors duration-300 ${topEdgeTint}`}
        style={{ height: 'max(2px, env(safe-area-inset-top))' }}
      />

      <nav className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ease-in-out ${navBg}`}>
        <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between px-4 md:px-8 xl:px-12 h-20 md:h-24 transition-all duration-500">
          <Link
            to="/"
            className={`flex items-baseline z-50 ${textColor} group ${!isScrolled && !isMenuOpen && isDarkHeroPage ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]' : ''}`}
            onClick={closeMenu}
          >
            <span className="font-serif text-[1.7rem] md:text-3xl font-medium tracking-tight transition-opacity group-hover:opacity-80">
              The Trail
            </span>
            <span className="font-sans text-[0.6rem] md:text-[0.68rem] tracking-[0.38em] font-semibold ml-3 opacity-75">
              LEESBURG
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div
            className={`hidden lg:flex items-center space-x-8 font-sans text-xs uppercase tracking-[0.18em] font-semibold ${textColor} ${!isScrolled && !isMenuOpen && isDarkHeroPage ? 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]' : ''}`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-current rounded-full" />
                  )}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={closeMenu}
              className={`px-5 py-2.5 rounded-full border text-[0.7rem] tracking-[0.18em] transition-all duration-300 ${ctaClasses}`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile / Tablet Header Button */}
          <div className="lg:hidden flex items-center space-x-3 z-50">
            <button
              type="button"
              className={`p-2 transition-colors cursor-pointer ${textColor}`}
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Unmounted when closed so iOS Safari never samples an invisible fixed dark overlay at the bottom edge */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-charcoal/97 backdrop-blur-2xl flex flex-col pt-28 px-8 pb-12 overflow-y-auto min-h-screen">
          <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col md:flex-row md:justify-between items-start md:items-center">
            <div className="flex flex-col space-y-5 md:space-y-6 mt-8 md:mt-0 font-serif text-4xl md:text-6xl text-linen">
              {[
                { to: '/', label: 'Home' },
                ...NAV_LINKS,
                { to: '/contact', label: 'Contact' },
              ].map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`hover:text-[#c7b39b] transition-colors flex items-center space-x-4 group ${
                      isActive ? 'italic text-[#d5c3ad]' : ''
                    }`}
                    onClick={closeMenu}
                  >
                    <span className="w-0 group-hover:w-8 h-px bg-[#c7b39b] transition-all duration-300 ease-out hidden md:block" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-14 md:mt-0 font-sans text-linen/65 text-sm md:text-base tracking-wide flex flex-col items-start md:items-end md:text-right border-t border-linen/10 md:border-none pt-8 md:pt-0 w-full md:w-auto">
              <h4 className="text-linen font-medium uppercase tracking-widest text-xs mb-4">Location</h4>
              <p>23 Sycolin Rd SE</p>
              <p>Leesburg, VA 20175</p>
              <span className="mt-8 uppercase tracking-[0.2em] text-xs font-semibold text-[#d7c4ac]">
                Leasing Coming Soon
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
