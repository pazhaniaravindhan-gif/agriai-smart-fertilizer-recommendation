import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Recommendation } from '../types';
import { api } from '../services/api';
import { ReviewStatusBadge } from '../components/common/ReviewStatusBadge';
import { 
  History, 
  Search, 
  Trash2, 
  Printer, 
  Eye, 
  Filter, 
  Calendar, 
  Sparkles, 
  ArrowRight,
  X,
  CheckCircle2,
  FileDown
} from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('All');
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null);

  const loadData = async () => {
    const list = await api.getRecommendations();
    setRecommendations(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this recommendation log?')) {
      await api.deleteRecommendation(id);
      setRecommendations(prev => prev.filter(r => r.id !== id));
    }
  };

  const filteredRecs = recommendations.filter(r => {
    const matchesSearch = 
      r.farmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.recommendedFertilizer.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = filterCrop === 'All' || r.crop.toLowerCase() === filterCrop.toLowerCase();
    return matchesSearch && matchesCrop;
  });

  const crops = ['All', ...Array.from(new Set(recommendations.map(r => r.crop)))];

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
              <History className="w-3.5 h-3.5" />
              <span>Agronomic Archive</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              Recommendation History ({recommendations.length})
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Review saved fertilizer prescriptions, nutrient audits, and agronomist approvals.
            </p>
          </div>

          <Link
            to="/recommendation"
            className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate New</span>
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search farm, crop, or fertilizer..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Crop Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs text-stone-400 font-semibold mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {crops.map((c) => (
              <button
                key={c}
                onClick={() => setFilterCrop(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  filterCrop === c
                    ? 'bg-emerald-600 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredRecs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecs.map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        <span>{rec.createdAt}</span>
                      </div>
                      <h3 className="text-base font-bold text-stone-900 leading-tight">
                        🌾 {rec.crop} ({rec.cropVariety || 'Standard'})
                      </h3>
                      <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                        {rec.farmName} ({rec.farmArea} {rec.areaUnit})
                      </p>
                    </div>

                    <ReviewStatusBadge status={rec.expertReviewStatus} size="sm" />
                  </div>

                  {/* Highlighted Fertilizer Box */}
                  <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-100 my-3">
                    <span className="text-[10px] text-stone-400 font-bold uppercase block">Recommended Fertilizer</span>
                    <p className="text-sm font-extrabold text-stone-900 mt-0.5">{rec.recommendedFertilizer.name}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200/60 text-xs">
                      <span className="text-stone-600">Total Quantity:</span>
                      <span className="font-extrabold text-emerald-700">
                        {rec.recommendedFertilizer.totalQuantity} {rec.recommendedFertilizer.totalUnit}
                      </span>
                    </div>
                  </div>

                  {/* Soil Chemistry Summary Pills */}
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] text-stone-600 mb-3">
                    <div className="bg-stone-50 p-1.5 rounded-lg border border-stone-100">
                      <span className="text-stone-400 block">pH</span>
                      <span className="font-bold text-stone-800">{rec.soilData.ph}</span>
                    </div>
                    <div className="bg-stone-50 p-1.5 rounded-lg border border-stone-100">
                      <span className="text-stone-400 block">N Status</span>
                      <span className="font-bold text-stone-800">{rec.nutrientAnalysis.nitrogen.status}</span>
                    </div>
                    <div className="bg-stone-50 p-1.5 rounded-lg border border-stone-100">
                      <span className="text-stone-400 block">Confidence</span>
                      <span className="font-bold text-emerald-700">{rec.confidenceScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedRec(rec)}
                    className="flex-1 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Report</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedRec(rec);
                      setTimeout(() => window.print(), 200);
                    }}
                    className="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors"
                    title="Print / Save PDF"
                  >
                    <Printer className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(rec.id)}
                    className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200/80 text-stone-500 space-y-3">
            <p className="text-sm">No recommendation records matching your filters.</p>
            <Link
              to="/recommendation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create New Recommendation</span>
            </Link>
          </div>
        )}

        {/* MODAL FULL VIEW REPORT */}
        {selectedRec && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-stone-200 my-8 animate-in fade-in-50 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Log #{selectedRec.id.slice(-6)}
                    </span>
                    <ReviewStatusBadge status={selectedRec.expertReviewStatus} size="sm" />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">
                    {selectedRec.farmName} — 🌾 {selectedRec.crop}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedRec(null)}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Recommended Product Box */}
              <div className="bg-emerald-900 text-white rounded-2xl p-5 space-y-2">
                <span className="text-xs text-emerald-300 font-bold uppercase">Prescribed Fertilizer Formulation</span>
                <p className="text-2xl font-black">{selectedRec.recommendedFertilizer.name}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-xs text-stone-200 border-t border-white/10">
                  <div>
                    <span className="text-stone-400 block text-[11px]">Total Dose</span>
                    <span className="font-bold text-white">{selectedRec.recommendedFertilizer.totalQuantity} {selectedRec.recommendedFertilizer.totalUnit}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px]">Rate</span>
                    <span className="font-bold text-white">{selectedRec.recommendedFertilizer.recommendedQuantityPerUnit} {selectedRec.recommendedFertilizer.unit}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[11px]">Method</span>
                    <span className="font-bold text-white">{selectedRec.recommendedFertilizer.applicationMethod}</span>
                  </div>
                </div>
              </div>

              {/* Explainable Why */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">Agronomic Justification</h4>
                <ul className="space-y-1.5 text-xs text-stone-700">
                  {selectedRec.whyRecommended.map((w, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Timeline Preview */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">Split Application Schedule</h4>
                <div className="space-y-2">
                  {selectedRec.applicationSchedule.map((s, idx) => (
                    <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-stone-900">{s.title} ({s.timing})</span>
                        <p className="text-[11px] text-stone-500 mt-0.5">{s.instructions}</p>
                      </div>
                      <span className="font-bold text-emerald-700 text-right shrink-0 ml-2">{s.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-stone-100">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Agronomic Report</span>
                </button>

                <button
                  onClick={() => setSelectedRec(null)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
