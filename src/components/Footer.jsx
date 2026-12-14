import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-linen/80 py-20 px-6 border-t border-linen/10 pb-[max(5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        {/* Brand Area */}
        <div className="col-span-1">
          <Link to="/" className="inline-flex flex-col text-linen hover:opacity-80 transition-opacity">
            <span className="font-serif text-3xl font-medium tracking-tight">The Trail</span>
            <span className="font-sans text-[0.65rem] tracking-[0.35em] font-semibold mt-0.5 ml-0.5 opacity-75">
              LEESBURG
            </span>
          </Link>
          <div className="mt-8 text-sm font-sans tracking-wide space-y-1 text-linen/70">
            <p>23 Sycolin Rd SE</p>
            <p>Leesburg, VA 20175</p>
          </div>
        </div>

        {/* Links Grid Area */}
        <div className="col-span-1 md:col-span-2 grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-linen uppercase text-xs font-semibold tracking-[0.2em] mb-6">Explore</h4>
            <div className="flex flex-col space-y-3.5 text-sm font-sans">
              <Link to="/" className="hover:text-linen transition-colors w-max">Home</Link>
              <Link to="/design" className="hover:text-linen transition-colors w-max">Design</Link>
              <Link to="/amenities" className="hover:text-linen transition-colors w-max">Amenities</Link>
              <Link to="/floorplans" className="hover:text-linen transition-colors w-max">Residences</Link>
            </div>
          </div>
          <div>
            <h4 className="text-linen uppercase text-xs font-semibold tracking-[0.2em] mb-6">Discover</h4>
            <div className="flex flex-col space-y-3.5 text-sm font-sans">
              <Link to="/gallery" className="hover:text-linen transition-colors w-max">Gallery</Link>
              <Link to="/neighborhood" className="hover:text-linen transition-colors w-max">Neighborhood</Link>
              <Link to="/contact" className="hover:text-linen transition-colors w-max">Contact</Link>
            </div>
          </div>
        </div>

        {/* Status Area */}
        <div className="col-span-1 flex flex-col items-start md:items-end md:text-right">
          <h4 className="text-linen uppercase text-xs font-semibold tracking-[0.2em] mb-4">Pre-Leasing</h4>
          <p className="font-serif text-2xl text-linen mb-2">Coming Soon</p>
          <p className="text-xs font-sans text-linen/60 leading-relaxed max-w-xs">
            Inquiries and tour scheduling will open soon. Developed by Big T Properties.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-linen/10 flex flex-col md:flex-row justify-between items-center text-xs font-sans text-linen/55 space-y-4 md:space-y-0">
        <p>© {new Date().getFullYear()} The Trail Leesburg. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <span>Equal Housing Opportunity</span>
          <Link to="/contact" className="hover:text-linen transition-colors">
            23 Sycolin Rd SE
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
