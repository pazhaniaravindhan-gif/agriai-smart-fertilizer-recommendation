import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { api } from '../services/api';
import { Farm, Recommendation, WeatherForecastDay } from '../types';
import { WeatherWidget } from '../components/common/WeatherWidget';
import { ReviewStatusBadge } from '../components/common/ReviewStatusBadge';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  Tractor, 
  Sprout, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  PlusCircle
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user } = useUser();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      const [f, r] = await Promise.all([api.getFarms(), api.getRecommendations()]);
      setFarms(f);
      setRecommendations(r);
      setLoading(false);
    }
    load();
  }, []);

  const latestRec = recommendations[0] || null;

  // Aggregate NPK data for chart
  const soilChartData = latestRec ? [
    { nutrient: 'Nitrogen (N)', current: latestRec.soilData.nitrogen, target: 350, fullMark: 500 },
    { nutrient: 'Phosphorus (P)', current: latestRec.soilData.phosphorus * 10, target: 200, fullMark: 350 },
    { nutrient: 'Potassium (K)', current: latestRec.soilData.potassium, target: 220, fullMark: 400 },
    { nutrient: 'pH (x40)', current: latestRec.soilData.ph * 40, target: 270, fullMark: 400 },
  ] : [
    { nutrient: 'Nitrogen (N)', current: 220, target: 350, fullMark: 500 },
    { nutrient: 'Phosphorus (P)', current: 180, target: 200, fullMark: 350 },
    { nutrient: 'Potassium (K)', current: 140, target: 220, fullMark: 400 },
    { nutrient: 'pH (x40)', current: 260, target: 270, fullMark: 400 },
  ];

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* WELCOME CARD */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
              <Sprout className="w-3.5 h-3.5" />
              <span>Active Agricultural Season</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              Welcome back, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">
              Monitor your farm parcels, check upcoming split fertilizer schedules, and review real-time soil nutrient balances.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/recommendation"
              className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>New Recommendation</span>
            </Link>

            <Link
              to="/farms"
              className="px-4 py-3 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <Tractor className="w-4 h-4" />
              <span>Manage Farms</span>
            </Link>
          </div>
        </div>

        {/* 4 SUMMARY METRICS CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">My Farms</span>
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                <Tractor className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif]">{farms.length}</p>
            <span className="text-[11px] text-stone-500">Registered Parcels</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">Active Crops</span>
              <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                <Sprout className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif]">
              {new Set(farms.map(f => f.currentCrop).filter(Boolean)).size || 2}
            </p>
            <span className="text-[11px] text-stone-500">Field Cultivations</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">AI Recommendations</span>
              <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif]">{recommendations.length}</p>
            <span className="text-[11px] text-stone-500">Formulations Saved</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-stone-500">Fertilizer Applications</span>
              <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
                <Activity className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-['Outfit',sans-serif]">3 Active</p>
            <span className="text-[11px] text-emerald-700 font-semibold">1 Due This Week</span>
          </div>
        </div>

        {/* LATEST RECOMMENDATION & UPCOMING APPLICATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Latest Recommendation Spotlight */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Latest Recommendation</h3>
              </div>
              {latestRec && <ReviewStatusBadge status={latestRec.expertReviewStatus} size="sm" />}
            </div>

            {latestRec ? (
              <div className="space-y-4">
                <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-emerald-700 block">
                      🌾 {latestRec.crop} ({latestRec.cropVariety || 'Standard'}) • {latestRec.farmName}
                    </span>
                    <h4 className="text-lg font-extrabold text-stone-900 mt-0.5">
                      {latestRec.recommendedFertilizer.name}
                    </h4>
                    <p className="text-xs text-stone-500">
                      Generated: {latestRec.createdAt} • Growth Stage: {latestRec.growthStage}
                    </p>
                  </div>

                  <div className="text-left sm:text-right bg-white p-3 rounded-xl border border-stone-200 shrink-0">
                    <span className="text-[10px] text-stone-500 uppercase font-bold block">Total Quantity</span>
                    <span className="text-xl font-extrabold text-emerald-700">
                      {latestRec.recommendedFertilizer.totalQuantity} {latestRec.recommendedFertilizer.totalUnit}
                    </span>
                    <span className="text-[10px] text-stone-400 block">({latestRec.recommendedFertilizer.recommendedQuantityPerUnit} {latestRec.recommendedFertilizer.unit})</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-stone-500 block text-[11px]">Nitrogen (N)</span>
                    <span className="font-bold text-stone-900">{latestRec.nutrientAnalysis.nitrogen.status} ({latestRec.soilData.nitrogen} kg/ha)</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-stone-500 block text-[11px]">Phosphorus (P)</span>
                    <span className="font-bold text-stone-900">{latestRec.nutrientAnalysis.phosphorus.status} ({latestRec.soilData.phosphorus} kg/ha)</span>
                  </div>
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-stone-500 block text-[11px]">Potassium (K)</span>
                    <span className="font-bold text-stone-900">{latestRec.nutrientAnalysis.potassium.status} ({latestRec.soilData.potassium} kg/ha)</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <Link
                    to={`/recommendation?farmId=${latestRec.farmId || ''}`}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                  >
                    <span>View Full Agronomic Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-stone-500">
                <p className="text-xs">No recommendations yet.</p>
                <Link to="/recommendation" className="mt-2 text-xs font-bold text-emerald-700 inline-block">
                  Generate your first recommendation →
                </Link>
              </div>
            )}
          </div>

          {/* Upcoming Application Timeline Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Upcoming Application</h3>
              </div>
              <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                Due in 2 Days
              </span>
            </div>

            <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900">1. Vegetative Side-Dressing</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  70 kg NPK
                </span>
              </div>
              <p className="text-xs text-stone-600">
                Sunrise Field Alpha • Apply via drip line during morning hours (6:00 AM - 9:00 AM) to minimize evaporation.
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-semibold pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Weather Window: Highly Suitable</span>
              </div>
            </div>

            <div className="p-3 bg-stone-50 rounded-xl border border-stone-100 text-xs text-stone-500 flex items-center justify-between">
              <span>Next split after this: Flowering Phase</span>
              <span className="font-semibold text-stone-700">~18 Days</span>
            </div>
          </div>
        </div>

        {/* SOIL HEALTH CHART & LIVE WEATHER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Soil Health NPK Visualizer */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <div>
                <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">Soil Health Profile</h3>
                <p className="text-xs text-stone-500">Current available levels vs. agronomically recommended benchmarks</p>
              </div>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={soilChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                  <XAxis dataKey="nutrient" tick={{ fontSize: 11, fill: '#78716c' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#78716c' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }}
                  />
                  <Bar dataKey="current" name="Current Value" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="target" name="Target Benchmark" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 text-xs text-stone-600 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-emerald-500" />
                <span>Current Soil Test</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-sm bg-slate-300" />
                <span>Target Baseline</span>
              </div>
            </div>
          </div>

          {/* Weather Widget */}
          <div className="lg:col-span-6">
            {latestRec ? (
              <WeatherWidget
                weather={latestRec.weather}
                forecast={latestRec.weatherForecast}
                farmLocation={latestRec.location}
              />
            ) : (
              <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs h-full flex items-center justify-center text-xs text-stone-400">
                Weather forecast syncs with farm location.
              </div>
            )}
          </div>
        </div>

        {/* RECOMMENDATION HISTORY TABLE */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div>
              <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">
                Recent Recommendations Log
              </h3>
              <p className="text-xs text-stone-500">Historic fertilizer prescriptions across farms and crops</p>
            </div>
            <Link
              to="/history"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
            >
              <span>View All ({recommendations.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-500 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Date</th>
                  <th className="py-3 px-4">Farm Parcel</th>
                  <th className="py-3 px-4">Crop</th>
                  <th className="py-3 px-4">Recommended Fertilizer</th>
                  <th className="py-3 px-4">Total Qty</th>
                  <th className="py-3 px-4">Review Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700 font-medium">
                {recommendations.slice(0, 5).map((rec) => (
                  <tr key={rec.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-[11px] text-stone-500">{rec.createdAt}</td>
                    <td className="py-3.5 px-4 font-bold text-stone-900">{rec.farmName}</td>
                    <td className="py-3.5 px-4">🌾 {rec.crop}</td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-800">{rec.recommendedFertilizer.name}</td>
                    <td className="py-3.5 px-4 font-bold">{rec.recommendedFertilizer.totalQuantity} {rec.recommendedFertilizer.totalUnit}</td>
                    <td className="py-3.5 px-4">
                      <ReviewStatusBadge status={rec.expertReviewStatus} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to={`/recommendation?farmId=${rec.farmId || ''}`}
                        className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
                      >
                        Details →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
