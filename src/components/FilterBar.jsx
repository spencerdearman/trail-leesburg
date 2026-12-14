import React from 'react';
import CustomDropdown from './CustomDropdown';

const TYPE_OPTIONS = [
  { value: 'all', label: 'All Plans' },
  { value: '1', label: '1 Bed' },
  { value: '1-den', label: '1 Bed + Den' },
  { value: '2', label: '2 Bed' },
  { value: '2-den', label: '2 Bed + Den' },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured Order' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'sqft-asc', label: 'Sq. Ft.: Small to Large' },
  { value: 'sqft-desc', label: 'Sq. Ft.: Large to Small' },
];

const FilterBar = ({ filters, onFilterChange }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full bg-linen p-5 md:p-6 rounded-[28px] md:rounded-[32px] border border-charcoal/8 shadow-lg">
      {/* Segmented Residence Type Pills */}
      <div className="flex flex-col gap-2.5">
        <span className="font-sans uppercase tracking-[0.2em] text-[0.65rem] text-charcoal/55 font-semibold">
          Residence Type
        </span>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by residence type">
          {TYPE_OPTIONS.map((opt) => {
            const isSelected = filters.type === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange('type', opt.value)}
                className={`px-4 py-2 rounded-full font-sans text-xs uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-charcoal text-linen shadow-xs'
                    : 'bg-white text-charcoal/75 border border-charcoal/10 hover:border-charcoal/35 hover:text-charcoal'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Sort Control */}
      <div className="lg:border-l lg:border-charcoal/10 lg:pl-8">
        <CustomDropdown
          label="Sort By"
          options={SORT_OPTIONS}
          value={filters.sort}
          placeholder="Featured Order"
          onChange={(val) => onFilterChange('sort', val)}
        />
      </div>
    </div>
  );
};

export default FilterBar;
