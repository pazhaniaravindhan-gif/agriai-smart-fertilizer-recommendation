import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sprout, 
  Sparkles, 
  Layers, 
  Activity, 
  Sun, 
  Calculator, 
  History, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Brain, 
  TrendingUp, 
  Smartphone,
  Droplets,
  CloudSun
} from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-stone-200/80 bg-gradient-to-b from-emerald-50/40 via-stone-50 to-stone-50">
        {/* Subtle background ambient elements */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-40 right-10 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>Next-Gen Agricultural Intelligence</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.12] font-['Outfit',sans-serif]">
                Smart Fertilizer Recommendations <br className="hidden sm:inline" />
                <span className="text-emerald-700">Powered by AI</span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
                Improve crop nutrition with data-driven fertilizer recommendations based on soil, crop, weather, and farm conditions.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/recommendation"
                  className="px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Get Fertilizer Recommendation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <a
                  href="#how-it-works"
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-stone-100 text-stone-800 font-bold text-sm border border-stone-200 shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <span>How It Works</span>
                </a>
              </div>

              {/* Key Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-stone-200/80">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-stone-900 font-['Outfit',sans-serif]">100%</p>
                  <p className="text-xs text-stone-500 font-medium">Explainable Logic</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-stone-900 font-['Outfit',sans-serif]">12+</p>
                  <p className="text-xs text-stone-500 font-medium">Supported Crops</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-stone-900 font-['Outfit',sans-serif]">5-Day</p>
                  <p className="text-xs text-stone-500 font-medium">Weather Window</p>
                </div>
              </div>
            </div>

            {/* Right Hero Illustration / Interactive Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-white rounded-3xl p-6 shadow-xl border border-stone-200/80">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">AgriAI Smart Field Engine</h3>
                      <p className="text-[11px] text-stone-500">Live Crop Diagnosis</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Live Demo
                  </span>
                </div>

                {/* Farmer Field & Soil Graphic Card */}
                <div className="bg-stone-900 rounded-2xl p-4 text-white relative overflow-hidden mb-4 shadow-sm">
                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
                      <span>🌾 Wheat (HD 2967) • 4.5 Acres</span>
                      <span>Tillering Stage</span>
                    </div>
                    <p className="text-lg font-bold text-white">Recommended: NPK 20-20-20</p>
                    <div className="flex items-center gap-2 text-xs text-stone-300">
                      <span className="px-2 py-0.5 rounded bg-white/10">Dose: 75 kg/acre</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Confidence: 89%</span>
                    </div>
                  </div>
                </div>

                {/* Soil & Weather Mini Tiles */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Soil pH</span>
                      <span className="font-bold text-emerald-700">6.8 (Optimal)</span>
                    </div>
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[70%]" />
                    </div>
                  </div>

                  <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Nitrogen (N)</span>
                      <span className="font-bold text-amber-600">Low (190 kg)</span>
                    </div>
                    <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full w-[45%]" />
                    </div>
                  </div>
                </div>

                {/* Weather Application Advisory */}
                <div className="bg-emerald-50/70 rounded-xl p-3 border border-emerald-100 flex items-center gap-2.5 text-xs text-emerald-950">
                  <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="font-semibold">Weather Advisory: </span>
                    <span>Today & tomorrow are optimal for basal soil application.</span>
                  </div>
                </div>

                {/* Floating pill badge */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-lg border border-stone-200 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Brain className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-stone-900">Explainable AI</p>
                    <p className="text-[10px] text-stone-500">Transparent Agronomy</p>
                  </div>
                </div>

                <div className="absolute -top-3 -right-3 bg-white rounded-2xl p-2.5 shadow-lg border border-stone-200 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-600" />
                  <span className="text-[11px] font-bold text-stone-800">Mobile Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION (6 Cards) */}
      <section id="features" className="py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Built for Modern Agricultural Technology
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              Better Soil. Better Decisions. Better Crops.
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              AgriAI transforms farm information into easy-to-understand nutrient and fertilizer recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">AI Recommendations</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                AI analyzes your farm and recommends suitable fertilizer options based on specific nutrient deficits and growth phases.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-5">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Soil Analysis</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Understand nitrogen, phosphorus, potassium, pH, organic carbon, and micronutrient parameters with clear target visualizers.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Crop-Specific Guidance</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Recommendations are adapted to the selected crop variety and current vegetative, flowering, or fruiting growth stage.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mb-5">
                <CloudSun className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Weather-Aware Advice</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Use weather information and 5-day rain/wind forecasts to help identify suitable fertilizer application windows.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mb-5">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Fertilizer Calculator</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Estimate exact fertilizer quantities based on farm acreage, soil type, and nutrient requirements without over-purchasing.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-stone-50 rounded-3xl p-6 sm:p-7 border border-stone-200/80 hover:border-emerald-300 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mb-5">
                <History className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">Recommendation History</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Save and review previous recommendations across seasons, track soil health evolution, and print agronomic reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (4-Step Flow) */}
      <section id="how-it-works" className="py-20 bg-stone-50 border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-emerald-700 tracking-wider uppercase bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              How AgriAI Works
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              From soil parameters to custom agronomic schedule in less than 2 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-stone-900 mb-1.5">Enter Farm Details</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Provide farm name, acreage, location, soil classification, and irrigation setup.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-stone-900 mb-1.5">Add Soil Information</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Input pH, NPK test numbers, or upload a Soil Test Report (PDF/Photo) for automatic extraction.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-stone-900 mb-1.5">Select Crop & Stage</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Choose from Rice, Wheat, Tomato, Cotton, etc., and specify current growth phase.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs relative">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-4">
                4
              </div>
              <h3 className="text-base font-bold text-stone-900 mb-1.5">Get AI Recommendation</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Receive dosage quantities, multi-stage application schedule, weather windows, and transparent reasoning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY AGRIAI? SECTION */}
      <section id="why-agriai" className="py-20 bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Scientific Agronomy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
                Why AgriAI?
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Traditional fertilizer estimation relies on broad regional averages that can cause under-fertilization or expensive nutrient runoff. AgriAI provides precision decision support tailored specifically to your soil chemistry.
              </p>

              <div className="pt-2">
                <Link
                  to="/recommendation"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all"
                >
                  <span>Start Your Recommendation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Data-Driven Recommendations</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Calibrated on agronomic research baselines, cation exchange, and crop uptake dynamics.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Easy-to-Understand Results</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Clear visual gauges for Nitrogen, Phosphorus, Potassium, and pH instead of confusing raw data.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Crop-Specific Insights</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Differentiates nutrient needs for cereals, pulses, oilseeds, cash crops, and vegetables.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Explainable AI</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Every recommendation explains the exact agronomic "Why", so farmers stay in complete control.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Mobile-Friendly Experience</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Optimized for field usage on smartphones with touch-friendly controls and offline readiness.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Recommendation History</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Store multi-season farm logs, export printable PDF summaries, and track expert reviews.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 sm:py-20 bg-emerald-800 text-white relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-emerald-600/30 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <span className="text-xs font-bold tracking-wider uppercase bg-white/10 px-3.5 py-1 rounded-full text-emerald-200 border border-white/15">
            Empower Your Harvest
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-['Outfit',sans-serif]">
            Ready to make smarter fertilizer decisions?
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Enter your farm information and discover a smarter, data-driven way to manage crop nutrition.
          </p>
          <div className="pt-2">
            <Link
              to="/recommendation"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-stone-100 text-emerald-900 font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Sparkles className="w-5 h-5 text-emerald-700" />
              <span>Get Your Recommendation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
