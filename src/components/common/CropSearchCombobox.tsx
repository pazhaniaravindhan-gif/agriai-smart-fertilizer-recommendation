import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, Check, X, Sprout, Filter, Sparkles } from 'lucide-react';
import { CropCatalogItem } from '../../types';

interface CropSearchComboboxProps {
  crops: CropCatalogItem[];
  selectedCrop: string;
  onSelectCrop: (cropName: string) => void;
  label?: string;
  required?: boolean;
}

export const CropSearchCombobox: React.FC<CropSearchComboboxProps> = ({
  crops,
  selectedCrop,
  onSelectCrop,
  label = 'Crop Selection',
  required = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    crops.forEach(c => {
      if (c.category) set.add(c.category);
    });
    return ['All', ...Array.from(set)];
  }, [crops]);

  // Find currently selected crop object
  const currentCropObj = useMemo(() => {
    return crops.find(c => c.name.toLowerCase() === selectedCrop.toLowerCase());
  }, [crops, selectedCrop]);

  // Filter crops based on search query and category
  const filteredCrops = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return crops.filter(crop => {
      const matchesCategory = selectedCategory === 'All' || crop.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const nameMatch = crop.name.toLowerCase().includes(q);
      const sciMatch = crop.scientificName?.toLowerCase().includes(q);
      const catMatch = crop.category.toLowerCase().includes(q);
      const varietyMatch = crop.popularVarieties?.some(v => v.toLowerCase().includes(q));

      return nameMatch || sciMatch || catMatch || varietyMatch;
    });
  }, [crops, searchQuery, selectedCategory]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleSelect = (cropName: string) => {
    onSelectCrop(cropName);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectCrop('');
    setSearchQuery('');
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-bold text-stone-700">
            {label} {required && <span className="text-rose-500">*</span>}
          </label>
          <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100/80">
            {crops.length} Crops Available
          </span>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between transition-all bg-white shadow-2xs ${
          isOpen
            ? 'border-emerald-500 ring-2 ring-emerald-500/20'
            : 'border-stone-200 hover:border-stone-300'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {currentCropObj ? (
            <>
              <span className="text-lg leading-none shrink-0">{currentCropObj.iconEmoji || '🌱'}</span>
              <div className="min-w-0 flex-1 flex items-center gap-2">
                <span className="text-sm font-bold text-stone-900 truncate">{currentCropObj.name}</span>
                <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 shrink-0">
                  {currentCropObj.category}
                </span>
              </div>
            </>
          ) : selectedCrop ? (
            <>
              <span className="text-lg leading-none shrink-0">🌱</span>
              <span className="text-sm font-bold text-stone-900 truncate">{selectedCrop}</span>
            </>
          ) : (
            <span className="text-sm text-stone-400 font-normal flex items-center gap-1.5">
              <Search className="w-4 h-4 text-stone-400" />
              <span>Search & choose a crop...</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 ml-2 shrink-0">
          {selectedCrop && (
            <span
              onClick={handleClear}
              className="p-1 rounded-md text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
              title="Clear selection"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <ChevronDown className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald-600' : ''}`} />
        </div>
      </button>

      {/* Searchable Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-stone-200 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          
          {/* Search Box Header */}
          <div className="p-3 border-b border-stone-100 bg-stone-50/70">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by crop name, variety, category, or scientific name..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 mt-2 overflow-x-auto pb-1 scrollbar-none text-[10px]">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                const count = cat === 'All' ? crops.length : crops.filter(c => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all whitespace-nowrap shrink-0 flex items-center gap-1 ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-2xs'
                        : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200/80'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`text-[9px] px-1 py-0.2 rounded-full ${isActive ? 'bg-emerald-700 text-white' : 'bg-stone-100 text-stone-500'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crops List */}
          <div className="max-h-64 sm:max-h-72 overflow-y-auto divide-y divide-stone-100">
            {filteredCrops.length > 0 ? (
              filteredCrops.map((crop) => {
                const isSelected = selectedCrop.toLowerCase() === crop.name.toLowerCase();
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => handleSelect(crop.name)}
                    className={`w-full text-left p-3 hover:bg-emerald-50/50 transition-colors flex items-start justify-between gap-3 ${
                      isSelected ? 'bg-emerald-50/90 font-medium' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span className="text-xl shrink-0 mt-0.5">{crop.iconEmoji || '🌱'}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-stone-900">{crop.name}</span>
                          <span className="text-[9px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200/60">
                            {crop.category}
                          </span>
                          {crop.scientificName && (
                            <span className="text-[10px] text-stone-400 italic truncate max-w-[160px]">
                              {crop.scientificName}
                            </span>
                          )}
                        </div>

                        {/* Variety tags preview */}
                        {crop.popularVarieties && crop.popularVarieties.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 mt-1">
                            <span className="text-[9px] text-stone-400">Varieties:</span>
                            {crop.popularVarieties.slice(0, 4).map((v) => (
                              <span key={v} className="text-[9px] bg-stone-100 text-stone-600 px-1.5 py-0.2 rounded">
                                {v}
                              </span>
                            ))}
                            {crop.popularVarieties.length > 4 && (
                              <span className="text-[9px] text-stone-400 font-medium">
                                +{crop.popularVarieties.length - 4} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-1">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-6 text-center space-y-2">
                <p className="text-xs text-stone-500 font-medium">
                  No crops matching "{searchQuery}"
                </p>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => handleSelect(searchQuery.trim())}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-2xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Use custom crop "{searchQuery.trim()}"</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="p-2.5 bg-stone-50 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-500">
            <span>Showing {filteredCrops.length} of {crops.length} crops</span>
            <span className="font-semibold text-emerald-700">Select any crop to view varieties</span>
          </div>
        </div>
      )}
    </div>
  );
};
