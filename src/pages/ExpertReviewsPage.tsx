import React, { useState, useEffect } from 'react';
import { Recommendation, ReviewStatus } from '../types';
import { api } from '../services/api';
import { useUser } from '../context/UserContext';
import { ReviewStatusBadge } from '../components/common/ReviewStatusBadge';
import { ConfidenceMeter } from '../components/common/ConfidenceMeter';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Check, 
  Edit3, 
  X, 
  AlertTriangle, 
  Sparkles, 
  FileText, 
  MessageSquare,
  UserCheck,
  Send,
  Calendar,
  FlaskConical
} from 'lucide-react';

export const ExpertReviewsPage: React.FC = () => {
  const { user, setUserRole } = useUser();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // Review form states
  const [reviewMode, setReviewMode] = useState<'Approve' | 'Modify' | 'Reject' | null>(null);
  const [expertNotes, setExpertNotes] = useState<string>('');
  const [modifiedFertilizerName, setModifiedFertilizerName] = useState<string>('');
  const [modifiedQuantity, setModifiedQuantity] = useState<number>(0);

  const loadData = async () => {
    const list = await api.getRecommendations();
    setRecommendations(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const statuses = ['All', 'AI Generated', 'Under Review', 'Expert Approved', 'Expert Modified', 'Rejected'];

  const filtered = recommendations.filter(r => {
    if (filterStatus === 'All') return true;
    return r.expertReviewStatus === filterStatus;
  });

  const handleOpenReview = (rec: Recommendation, mode: 'Approve' | 'Modify' | 'Reject') => {
    setSelectedRec(rec);
    setReviewMode(mode);
    setExpertNotes(rec.expertNotes || '');
    setModifiedFertilizerName(rec.recommendedFertilizer.name);
    setModifiedQuantity(rec.recommendedFertilizer.totalQuantity);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRec || !reviewMode) return;

    let targetStatus: ReviewStatus = 'Expert Approved';
    if (reviewMode === 'Modify') targetStatus = 'Expert Modified';
    if (reviewMode === 'Reject') targetStatus = 'Rejected';

    await api.submitExpertReview(selectedRec.id, {
      status: targetStatus,
      expertNotes: expertNotes || `Reviewed and ${reviewMode.toLowerCase()}ed by Agronomy Specialist.`,
      expertReviewerName: user.name || 'Senior Agronomist',
      modifiedFertilizer: reviewMode === 'Modify' ? modifiedFertilizerName : undefined,
      modifiedQuantity: reviewMode === 'Modify' ? modifiedQuantity : undefined
    });

    // Update locally
    setRecommendations(prev => prev.map(r => {
      if (r.id === selectedRec.id) {
        return {
          ...r,
          expertReviewStatus: targetStatus,
          expertNotes: expertNotes,
          expertReviewerName: user.name,
          recommendedFertilizer: reviewMode === 'Modify' ? {
            ...r.recommendedFertilizer,
            name: modifiedFertilizerName,
            totalQuantity: modifiedQuantity
          } : r.recommendedFertilizer
        };
      }
      return r;
    }));

    setSelectedRec(null);
    setReviewMode(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header & Role Switcher Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Agronomic Verification Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              Expert Review & Calibration Queue
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Validate AI-generated fertilizer formulas, inspect soil ratios, and modify field dosages.
            </p>
          </div>

          {/* Role Status Tag */}
          <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-200 shrink-0">
            <UserCheck className="w-5 h-5 text-emerald-600" />
            <div>
              <span className="text-[10px] uppercase font-bold text-stone-400 block">Logged In As</span>
              <span className="text-xs font-bold text-stone-900">{user.name} ({user.role})</span>
            </div>
            {user.role !== 'Expert' && (
              <button
                onClick={() => setUserRole('Expert')}
                className="ml-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl"
              >
                Switch to Expert Role
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs flex items-center gap-2 overflow-x-auto">
          <span className="text-xs text-stone-400 font-semibold mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Status:
          </span>
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                filterStatus === st
                  ? 'bg-emerald-600 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-stone-500 font-mono">#{rec.id.slice(-6)}</span>
                    <ReviewStatusBadge status={rec.expertReviewStatus} size="sm" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-900">
                    🌾 {rec.crop} • {rec.farmName} ({rec.farmArea} {rec.areaUnit})
                  </h3>
                  <p className="text-xs text-stone-500">
                    Location: {rec.location} • Stage: {rec.growthStage}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-stone-400 uppercase font-bold block">AI Confidence</span>
                  <span className="text-sm font-black text-emerald-700">{rec.confidenceScore}%</span>
                </div>
              </div>

              {/* Formulation Overview */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-500">Prescribed:</span>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                    NPK {rec.recommendedFertilizer.npkComposition}
                  </span>
                </div>
                <h4 className="text-base font-extrabold text-stone-900 mt-1">
                  {rec.recommendedFertilizer.name}
                </h4>
                <div className="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-stone-200 text-[11px] text-stone-600">
                  <div>
                    <span className="text-stone-400 block">Total Dose:</span>
                    <span className="font-bold">{rec.recommendedFertilizer.totalQuantity} {rec.recommendedFertilizer.totalUnit}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">pH Level:</span>
                    <span className="font-bold">{rec.soilData.ph}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Soil Type:</span>
                    <span className="font-bold truncate block">{rec.soilType}</span>
                  </div>
                </div>
              </div>

              {/* Expert Notes (if present) */}
              {rec.expertNotes && (
                <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-200/80 text-xs text-blue-900">
                  <span className="font-bold block mb-0.5">Agronomist Reviewer: {rec.expertReviewerName || 'Extension Officer'}</span>
                  <p>{rec.expertNotes}</p>
                </div>
              )}

              {/* Action Bar */}
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => handleOpenReview(rec, 'Approve')}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Approve</span>
                </button>

                <button
                  onClick={() => handleOpenReview(rec, 'Modify')}
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Modify Dose</span>
                </button>

                <button
                  onClick={() => handleOpenReview(rec, 'Reject')}
                  className="px-3 py-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* REVIEW ACTION MODAL */}
        {selectedRec && reviewMode && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-stone-200 animate-in fade-in-50 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase">
                    Action: {reviewMode} Recommendation
                  </span>
                  <h3 className="text-lg font-bold text-stone-900 mt-1">
                    {selectedRec.farmName} — 🌾 {selectedRec.crop}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setSelectedRec(null);
                    setReviewMode(null);
                  }}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveReview} className="space-y-4">
                {reviewMode === 'Modify' && (
                  <div className="space-y-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">Modified Agronomic Parameters</h4>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Fertilizer Product</label>
                      <input
                        type="text"
                        value={modifiedFertilizerName}
                        onChange={(e) => setModifiedFertilizerName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">Total Quantity ({selectedRec.recommendedFertilizer.totalUnit})</label>
                      <input
                        type="number"
                        value={modifiedQuantity}
                        onChange={(e) => setModifiedQuantity(parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-bold"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5">
                    Agronomist Reviewer Comments & Guidance Notes *
                  </label>
                  <textarea
                    rows={4}
                    value={expertNotes}
                    onChange={(e) => setExpertNotes(e.target.value)}
                    placeholder="Enter scientific justification, split application timing instructions, or soil management tips..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRec(null);
                      setReviewMode(null);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-bold hover:bg-stone-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit {reviewMode} Decision</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
