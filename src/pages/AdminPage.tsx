import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CropCatalogItem, FertilizerInfo, Recommendation, UserRole } from '../types';
import { useUser } from '../context/UserContext';
import { ReviewStatusBadge } from '../components/common/ReviewStatusBadge';
import { 
  Sliders, 
  Users, 
  Sprout, 
  FlaskConical, 
  Sparkles, 
  AlertTriangle, 
  TrendingUp, 
  Plus, 
  Check, 
  Trash2,
  ShieldCheck,
  Cpu,
  RefreshCw
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { user, setUserRole } = useUser();
  const [activeTab, setActiveTab] = useState<'analytics' | 'crops' | 'fertilizers' | 'models' | 'users'>('analytics');
  const [stats, setStats] = useState({
    totalUsers: 1420,
    totalFarms: 2840,
    totalRecommendations: 5120,
    activeCrops: 12,
    fertilizerProducts: 8,
    lowConfidencePredictions: 14,
    modelAccuracy: '94.8%'
  });

  const [crops, setCrops] = useState<CropCatalogItem[]>([]);
  const [fertilizers, setFertilizers] = useState<FertilizerInfo[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    async function load() {
      const [s, c, f, r] = await Promise.all([
        api.getAdminStats(),
        api.getCrops(),
        api.getFertilizers(),
        api.getRecommendations()
      ]);
      setStats(s);
      setCrops(c);
      setFertilizers(f);
      setRecommendations(r);
    }
    load();
  }, []);

  const lowConfidenceRecs = recommendations.filter(r => r.confidenceScore < 80);

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>Platform Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              AgriAI Admin & Calibration Console
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Agronomic knowledge base management, model drift monitoring, and user role controls.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 p-2.5 rounded-2xl border border-stone-200">
            <span className="text-xs font-semibold text-stone-500">Current Role:</span>
            <span className="text-xs font-bold text-stone-900">{user.role}</span>
            {user.role !== 'Admin' && (
              <button
                onClick={() => setUserRole('Admin')}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl"
              >
                Set Admin Role
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-2">
          {[
            { id: 'analytics', label: 'System Analytics', icon: TrendingUp },
            { id: 'crops', label: 'Crop Baselines', icon: Sprout },
            { id: 'fertilizers', label: 'Fertilizer Products', icon: FlaskConical },
            { id: 'models', label: 'Model Quality & Drift', icon: Cpu },
            { id: 'users', label: 'User Roles & Access', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200/80'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: SYSTEM ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
                <span className="text-xs text-stone-500 font-semibold block">Total Platform Users</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif] mt-1">
                  {stats.totalUsers.toLocaleString()}
                </p>
                <span className="text-[11px] text-emerald-700 font-semibold">+18% this month</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
                <span className="text-xs text-stone-500 font-semibold block">Managed Farm Parcels</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif] mt-1">
                  {stats.totalFarms.toLocaleString()}
                </p>
                <span className="text-[11px] text-stone-500">Across 6 climatic zones</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
                <span className="text-xs text-stone-500 font-semibold block">AI Recommendations</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif] mt-1">
                  {stats.totalRecommendations.toLocaleString()}
                </p>
                <span className="text-[11px] text-emerald-700 font-semibold">98.2% completion rate</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
                <span className="text-xs text-stone-500 font-semibold block">Model Calibration Benchmark</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-['Outfit',sans-serif] mt-1">
                  {stats.modelAccuracy}
                </p>
                <span className="text-[11px] text-stone-500">ICAR Standard Match</span>
              </div>
            </div>

            {/* Quality Summary Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-stone-900">Agronomic Engine Telemetry</h3>
              <p className="text-xs text-stone-600">
                The recommendation engine combines Google Gemini Generative Multimodal models with rule-based agronomic constraints. Real-time soil parsing handles Soil Health Cards (SHC), PDF lab sheets, and manual entry with 0-shot validation.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: CROPS BASELINES */}
        {activeTab === 'crops' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">
                  Crop Agronomic Standards ({crops.length})
                </h3>
                <p className="text-xs text-stone-500">Benchmark nutrient uptake targets and optimal soil pH ranges</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4 rounded-l-xl">Crop</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Standard NPK Target</th>
                    <th className="py-3 px-4">Optimum pH Range</th>
                    <th className="py-3 px-4 rounded-r-xl">Season</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700 font-medium">
                  {crops.map((c) => (
                    <tr key={c.id} className="hover:bg-stone-50/70">
                      <td className="py-3.5 px-4 font-bold text-stone-900">
                        {c.iconEmoji} {c.name}
                      </td>
                      <td className="py-3.5 px-4">{c.category}</td>
                      <td className="py-3.5 px-4 font-mono text-emerald-800 font-semibold">{c.standardNPKRatio}</td>
                      <td className="py-3.5 px-4">{c.recommendedPhRange[0]} - {c.recommendedPhRange[1]}</td>
                      <td className="py-3.5 px-4 text-stone-500">{c.typicalSeason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: FERTILIZERS CATALOG */}
        {activeTab === 'fertilizers' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">
                  Active Fertilizer Formulations ({fertilizers.length})
                </h3>
                <p className="text-xs text-stone-500">Commercial products mapped to elemental nutrient equivalents</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4 rounded-l-xl">Product Name</th>
                    <th className="py-3 px-4">NPK Grade</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4 rounded-r-xl">Application Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700 font-medium">
                  {fertilizers.map((f) => (
                    <tr key={f.id} className="hover:bg-stone-50/70">
                      <td className="py-3.5 px-4 font-bold text-stone-900">{f.name}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">{f.npkComposition}</td>
                      <td className="py-3.5 px-4">{f.category}</td>
                      <td className="py-3.5 px-4 text-stone-500">{f.applicationMethod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: MODEL QUALITY & LOW CONFIDENCE AUDIT */}
        {activeTab === 'models' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
            <div className="pb-3 border-b border-stone-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">
                  Low Confidence & Anomaly Audit ({lowConfidenceRecs.length})
                </h3>
                <p className="text-xs text-stone-500">
                  Recommendations flagged with confidence &lt; 80% or extreme soil test anomalies
                </p>
              </div>
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>Requires Verification</span>
              </span>
            </div>

            {lowConfidenceRecs.length > 0 ? (
              <div className="space-y-4">
                {lowConfidenceRecs.map((rec) => (
                  <div key={rec.id} className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-950">
                        Log #{rec.id.slice(-6)} • 🌾 {rec.crop} ({rec.farmName})
                      </span>
                      <span className="font-black text-amber-800 bg-white px-2 py-0.5 rounded-lg border border-amber-300">
                        Score: {rec.confidenceScore}%
                      </span>
                    </div>
                    <p className="text-amber-900 leading-relaxed">
                      <strong>Flagged Reason:</strong> {rec.lowConfidenceWarning || rec.confidenceReasoning}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-stone-500 py-4">No low confidence anomalies currently detected.</p>
            )}
          </div>
        )}

        {/* TAB 5: USERS & ROLES */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div>
                <h3 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">
                  Role Permissions Management
                </h3>
                <p className="text-xs text-stone-500">Simulate and configure access permissions across Farmer, Agronomist, and Admin roles</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {[
                { role: 'Farmer' as UserRole, desc: 'Generate recommendations, manage parcels, view application schedules, and save history.' },
                { role: 'Expert' as UserRole, desc: 'Review, modify, or approve AI recommendations; write agronomist guidance notes.' },
                { role: 'Admin' as UserRole, desc: 'Full administrative access: crop benchmarks, product catalog, model drift telemetry.' },
              ].map((r) => (
                <div
                  key={r.role}
                  className={`p-5 rounded-2xl border transition-all ${
                    user.role === r.role
                      ? 'bg-emerald-50/70 border-emerald-500'
                      : 'bg-stone-50 border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-stone-900 text-sm">{r.role}</span>
                    {user.role === r.role && (
                      <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">{r.desc}</p>
                  <button
                    onClick={() => setUserRole(r.role)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                      user.role === r.role
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
                    }`}
                  >
                    {user.role === r.role ? 'Current Role' : `Switch to ${r.role}`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
