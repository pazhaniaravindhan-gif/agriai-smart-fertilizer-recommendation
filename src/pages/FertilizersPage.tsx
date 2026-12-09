import React, { useState, useEffect } from 'react';
import { FertilizerInfo } from '../types';
import { api } from '../services/api';
import { 
  FlaskConical, 
  Search, 
  Filter, 
  Info, 
  ShieldAlert, 
  Sprout, 
  Check, 
  X,
  ExternalLink,
  Tag
} from 'lucide-react';

export const FertilizersPage: React.FC = () => {
  const [fertilizers, setFertilizers] = useState<FertilizerInfo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFertilizer, setSelectedFertilizer] = useState<FertilizerInfo | null>(null);

  useEffect(() => {
    async function load() {
      const list = await api.getFertilizers();
      setFertilizers(list);
    }
    load();
  }, []);

  const categories = [
    'All',
    'Nitrogenous',
    'Phosphatic',
    'Potassic',
    'Complex NPK',
    'Micronutrient',
    'Organic / Biofertilizer'
  ];

  const filteredFertilizers = fertilizers.filter(f => {
    const npk = f.npkRatio || f.npkComposition || '';
    const matchesSearch = 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      npk.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.suitableCrops.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || f.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="pb-6 border-b border-stone-200/80">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Agronomic Catalog</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
            Fertilizer Reference Library ({fertilizers.length})
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Explore chemical compositions, nutrient ratios, compatible crops, and safety precautions.
          </p>
        </div>

        {/* Live Fertilizer Market Price Index Banner */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-emerald-950 text-white rounded-3xl p-5 sm:p-6 border border-stone-800 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Current Market Price Index</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Govt Subsidized & Open Market
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-['Outfit',sans-serif]">
                Benchmark Fertilizer Rates (Per 50kg / 45kg Standard Sacks)
              </h2>
              <p className="text-xs text-stone-300 mt-0.5">
                Statutory subsidized rates applicable at registered farmer cooperative centers.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
              <div className="bg-white/10 rounded-2xl p-2.5 text-center border border-white/10">
                <span className="text-[10px] text-stone-300 font-bold block">Urea 46% N</span>
                <span className="text-sm font-black text-emerald-300 font-['Outfit',sans-serif]">$5.90</span>
                <span className="text-[9px] text-stone-400 block">/ 45kg bag</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center border border-white/10">
                <span className="text-[10px] text-stone-300 font-bold block">DAP 18-46-0</span>
                <span className="text-sm font-black text-emerald-300 font-['Outfit',sans-serif]">$16.50</span>
                <span className="text-[9px] text-stone-400 block">/ 50kg bag</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center border border-white/10">
                <span className="text-[10px] text-stone-300 font-bold block">MOP 0-0-60</span>
                <span className="text-sm font-black text-emerald-300 font-['Outfit',sans-serif]">$21.00</span>
                <span className="text-[9px] text-stone-400 block">/ 50kg bag</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-2.5 text-center border border-white/10">
                <span className="text-[10px] text-stone-300 font-bold block">NPK 20-20-20</span>
                <span className="text-sm font-black text-emerald-300 font-['Outfit',sans-serif]">$22.50</span>
                <span className="text-[9px] text-stone-400 block">/ 50kg bag</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search fertilizer name, NPK, crop..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs text-stone-400 font-semibold mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Fertilizer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFertilizers.map((fert) => {
            const low = fert.name.toLowerCase();
            let bagPrice = '$22.50 / 50kg';
            let kgPrice = '$0.45/kg';
            let isSubsidized = true;

            if (low.includes('urea')) {
              bagPrice = '$5.90 / 45kg';
              kgPrice = '$0.13/kg';
            } else if (low.includes('dap')) {
              bagPrice = '$16.50 / 50kg';
              kgPrice = '$0.33/kg';
            } else if (low.includes('mop')) {
              bagPrice = '$21.00 / 50kg';
              kgPrice = '$0.42/kg';
            } else if (low.includes('ssp')) {
              bagPrice = '$7.50 / 50kg';
              kgPrice = '$0.15/kg';
            } else if (low.includes('zinc')) {
              bagPrice = '$12.00 / 10kg';
              kgPrice = '$1.20/kg';
            } else if (low.includes('vermicompost') || low.includes('organic')) {
              bagPrice = '$4.50 / 50kg';
              kgPrice = '$0.09/kg';
            }

            return (
              <div
                key={fert.id}
                className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Fertilizer Image Preview */}
                  {fert.imageUrl && (
                    <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-4 bg-stone-100 border border-stone-200/60">
                      <img
                        src={fert.imageUrl}
                        alt={fert.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/fertilizers/urea.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold bg-black/70 text-emerald-300 px-2 py-0.5 rounded-lg border border-white/10 backdrop-blur-xs">
                        {fert.npkRatio || fert.npkComposition}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 text-[10px] font-bold bg-emerald-600/90 text-white px-2 py-0.5 rounded-lg border border-white/10">
                        {bagPrice}
                      </span>
                      <span className="absolute top-2.5 right-2.5 text-lg">
                        {fert.iconEmoji || '🌱'}
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 uppercase">
                          {fert.category}
                        </span>
                        {isSubsidized && (
                          <span className="text-[9px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-200">
                            Subsidized MRP
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-stone-900 mt-1">{fert.name}</h3>
                    </div>

                    {!fert.imageUrl && (
                      <div className="bg-stone-900 text-white px-2.5 py-1 rounded-xl text-center shrink-0">
                        <span className="text-[8px] uppercase font-bold text-stone-400 block">NPK</span>
                        <span className="text-xs font-bold text-emerald-400">{fert.npkComposition || fert.npkRatio}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed mb-3 line-clamp-2">
                    {fert.description}
                  </p>

                  {/* Market Rate & Dosage Snippet */}
                  <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100/80 mb-3 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-900 block">Current Market Rate</span>
                      <span className="text-sm font-black text-emerald-800 font-['Outfit',sans-serif]">{bagPrice}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-stone-500 font-medium block">Rate per kg</span>
                      <span className="text-xs font-bold text-stone-700">{kgPrice}</span>
                    </div>
                  </div>

                  {/* Crop compatibility tags */}
                  <div className="mb-3">
                    <span className="text-[10px] font-semibold text-stone-500 block mb-1">Suitable Crops:</span>
                    <div className="flex flex-wrap gap-1">
                      {fert.suitableCrops.slice(0, 4).map((crop) => (
                        <span
                          key={crop}
                          className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-medium"
                        >
                          {crop}
                        </span>
                      ))}
                      {fert.suitableCrops.length > 4 && (
                        <span className="text-[10px] text-stone-400 font-semibold">
                          +{fert.suitableCrops.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 text-[11px] text-stone-600 space-y-0.5">
                    <p className="line-clamp-2"><strong className="text-stone-700">Method:</strong> {fert.applicationMethod}</p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-stone-100">
                  <button
                    onClick={() => setSelectedFertilizer(fert)}
                    className="w-full py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>View Specifications & Pricing</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FERTILIZER DETAILS MODAL */}
        {selectedFertilizer && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl overflow-hidden max-w-xl w-full shadow-2xl border border-stone-200 my-8 animate-in fade-in-50">
              {selectedFertilizer.imageUrl && (
                <div className="relative w-full h-48 bg-stone-900 overflow-hidden">
                  <img
                    src={selectedFertilizer.imageUrl}
                    alt={selectedFertilizer.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
                  <button
                    onClick={() => setSelectedFertilizer(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                      {selectedFertilizer.category}
                    </span>
                    <h3 className="text-xl font-bold font-['Outfit',sans-serif]">
                      {selectedFertilizer.name}
                    </h3>
                  </div>
                </div>
              )}

              <div className="p-6 space-y-5">
                {!selectedFertilizer.imageUrl && (
                  <div className="flex items-start justify-between pb-4 border-b border-stone-100">
                    <div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 uppercase">
                        {selectedFertilizer.category}
                      </span>
                      <h2 className="text-2xl font-black text-stone-900 mt-2 font-['Outfit',sans-serif]">
                        {selectedFertilizer.name}
                      </h2>
                      <p className="text-xs text-stone-500 font-mono mt-0.5">NPK Ratio: {selectedFertilizer.npkComposition || selectedFertilizer.npkRatio}</p>
                    </div>
                    <button
                      onClick={() => setSelectedFertilizer(null)}
                      className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <div className="space-y-4 text-xs text-stone-700">
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm mb-1">Agronomic Description</h4>
                    <p className="leading-relaxed text-stone-600">{selectedFertilizer.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-stone-50 p-3.5 rounded-2xl border border-stone-100">
                    <div>
                      <span className="text-stone-400 block text-[11px] font-semibold">Typical Application Method</span>
                      <span className="font-bold text-stone-800">{selectedFertilizer.applicationMethod}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[11px] font-semibold">Nutrient Release Profile</span>
                      <span className="font-bold text-emerald-700">Standard Water Soluble</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Compatible Crops</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedFertilizer.suitableCrops.map(crop => (
                        <span key={crop} className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-semibold text-xs border border-emerald-100">
                          🌾 {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedFertilizer.precautions && (
                    <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 text-amber-950 space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs">
                        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Handling, Weather & Storage Precautions</span>
                      </div>
                      <p className="text-xs leading-relaxed text-amber-900">{selectedFertilizer.precautions}</p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={() => setSelectedFertilizer(null)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
                  >
                    Close Specification
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
