import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  SoilType, 
  IrrigationType, 
  GrowthStage, 
  SoilData, 
  Recommendation, 
  CropCatalogItem,
  Farm 
} from '../types';
import { api } from '../services/api';
import { ConfidenceMeter } from '../components/common/ConfidenceMeter';
import { NutrientCard } from '../components/common/NutrientCard';
import { WeatherWidget } from '../components/common/WeatherWidget';
import { SoilTestUploader } from '../components/common/SoilTestUploader';
import { ApplicationTimeline } from '../components/common/ApplicationTimeline';
import { ReviewStatusBadge } from '../components/common/ReviewStatusBadge';
import { CropSearchCombobox } from '../components/common/CropSearchCombobox';
import { MarketRateAnalyzer } from '../components/common/MarketRateAnalyzer';
import { 
  Sprout, 
  Tractor, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Calendar, 
  FlaskConical, 
  Scale, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  Printer, 
  Download, 
  Share2, 
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Send,
  Loader2,
  Eye,
  Maximize2,
  PackageCheck,
  ShieldCheck,
  Layers,
  Camera,
  UploadCloud,
  Trash2,
  Image as ImageIcon,
  DollarSign,
  X
} from 'lucide-react';

const SOIL_TYPES: SoilType[] = [
  'Alluvial Soil',
  'Black Soil (Regur)',
  'Red & Yellow Soil',
  'Laterite Soil',
  'Sandy Loam',
  'Clay Loam',
  'Loamy Soil',
  'Peaty / Saline Soil'
];

const IRRIGATION_TYPES: IrrigationType[] = [
  'Drip Irrigation',
  'Sprinkler System',
  'Flood / Furrow Irrigation',
  'Rainfed / Non-irrigated',
  'Canal Irrigation'
];

const GROWTH_STAGES: GrowthStage[] = [
  'Basal / Pre-Planting',
  'Germination & Seedling',
  'Vegetative / Tillering',
  'Flowering & Bud Initiation',
  'Fruit / Grain Development',
  'Ripening & Maturity'
];

export const RecommendationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const farmIdParam = searchParams.get('farmId');

  // Step wizard state: 1 -> 2 -> 3 -> 4 (Generating/Result)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [cropsList, setCropsList] = useState<CropCatalogItem[]>([]);
  const [savedFarms, setSavedFarms] = useState<Farm[]>([]);

  // Form State
  const [formData, setFormData] = useState<{
    farmId?: string;
    farmName: string;
    location: string;
    farmArea: number;
    areaUnit: 'Acres' | 'Hectares' | 'Bigha' | 'Guntha';
    soilType: SoilType;
    irrigationType: IrrigationType;
    crop: string;
    cropVariety: string;
    cropPhotoUrl?: string;
    cropPhotoObservation?: string;
    plantingDate: string;
    growthStage: GrowthStage;
    soilData: SoilData;
  }>({
    farmName: 'Sunrise Field Alpha',
    location: 'North Agricultural Zone',
    farmArea: 2.5,
    areaUnit: 'Acres',
    soilType: 'Alluvial Soil',
    irrigationType: 'Drip Irrigation',
    crop: 'Wheat',
    cropVariety: '',
    cropPhotoUrl: undefined,
    cropPhotoObservation: 'Routine Field Check',
    plantingDate: new Date().toISOString().split('T')[0],
    growthStage: 'Vegetative / Tillering',
    soilData: {
      ph: 6.8,
      nitrogen: 210,
      phosphorus: 18,
      potassium: 130,
      organicCarbon: 0.55,
      moisture: 22,
      sulfur: 12,
      zinc: 0.8,
      iron: 4.2
    }
  });

  // AI Loading Generation Sequence State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState<number>(0);
  const [recommendationResult, setRecommendationResult] = useState<Recommendation | null>(null);
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState<boolean>(false);
  const [expertReviewSubmitted, setExpertReviewSubmitted] = useState<boolean>(false);
  const [inspectFertilizerImage, setInspectFertilizerImage] = useState<boolean>(false);

  const getFertilizerImg = (name: string = '', fallbackUrl?: string) => {
    const n = name.toLowerCase();
    if (n.includes('npk') || n.includes('19-19-19') || n.includes('20-20-20') || n.includes('10-26-26') || n.includes('complex') || n.includes('balanced')) {
      return '/fertilizers/npk.jpg';
    }
    if (n.includes('urea')) return '/fertilizers/urea.jpg';
    if (n.includes('dap') || n.includes('diammonium') || n.includes('di-ammonium')) return '/fertilizers/dap.jpg';
    if (n.includes('mop') || n.includes('potash') || n.includes('potassium')) return 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80';
    if (n.includes('zinc')) return 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=800&q=80';
    if (n.includes('ssp') || n.includes('single super') || n.includes('phosphate')) return '/fertilizers/dap.jpg';
    if (n.includes('organic') || n.includes('vermicompost') || n.includes('manure')) return 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80';
    if (fallbackUrl && !fallbackUrl.includes('1585314062340-f1a5a7c9328d') && !fallbackUrl.includes('1628352081506-83c43123ed6d')) {
      return fallbackUrl;
    }
    return '/fertilizers/npk.jpg';
  };

  const getFertilizerPriceTag = (fertName: string, totalKg: number = 100, areaNum: number = 2.5) => {
    const low = fertName.toLowerCase();
    let pricePerBag = 22.50;
    let bagWeight = 50;
    let pricePerKg = 0.45;
    let label = 'Subsidized MRP';
    let formattedBag = '$22.50 / 50kg bag';
    let inrText = '₹1,450 / bag';

    if (low.includes('urea')) {
      pricePerBag = 5.90;
      bagWeight = 45;
      pricePerKg = 0.13;
      label = 'Govt Subsidized Rate';
      formattedBag = '$5.90 / 45kg bag';
      inrText = '₹268 / bag';
    } else if (low.includes('dap') || low.includes('diammonium') || low.includes('di-ammonium')) {
      pricePerBag = 16.50;
      bagWeight = 50;
      pricePerKg = 0.33;
      label = 'NBS Subsidized Rate';
      formattedBag = '$16.50 / 50kg bag';
      inrText = '₹1,350 / bag';
    } else if (low.includes('mop') || low.includes('potash') || low.includes('potassium')) {
      pricePerBag = 21.00;
      bagWeight = 50;
      pricePerKg = 0.42;
      label = 'Controlled Rate';
      formattedBag = '$21.00 / 50kg bag';
      inrText = '₹1,700 / bag';
    } else if (low.includes('ssp') || low.includes('single super') || low.includes('phosphate')) {
      pricePerBag = 7.50;
      bagWeight = 50;
      pricePerKg = 0.15;
      label = 'Low-Cost Phosphatic';
      formattedBag = '$7.50 / 50kg bag';
      inrText = '₹550 / bag';
    } else if (low.includes('zinc')) {
      pricePerBag = 12.00;
      bagWeight = 10;
      pricePerKg = 1.20;
      label = 'Micronutrient Rate';
      formattedBag = '$12.00 / 10kg pack';
      inrText = '₹850 / pack';
    } else if (low.includes('organic') || low.includes('vermicompost') || low.includes('manure')) {
      pricePerBag = 4.50;
      bagWeight = 50;
      pricePerKg = 0.09;
      label = 'Bio-Manure Rate';
      formattedBag = '$4.50 / 50kg bag';
      inrText = '₹350 / bag';
    }

    const bagsCount = Number((totalKg / bagWeight).toFixed(1));
    const totalCost = Math.round(bagsCount * pricePerBag);
    const costPerAcre = areaNum > 0 ? (totalCost / areaNum).toFixed(2) : totalCost;

    return {
      pricePerBag,
      bagWeight,
      pricePerKg,
      label,
      formattedBag,
      inrText,
      bagsCount,
      totalCost,
      costPerAcre
    };
  };

  const loadingMessages = [
    'Analyzing soil chemistry & cation exchange capacity...',
    'Evaluating crop nutritional requirements for growth stage...',
    'Checking real-time weather & 5-day precipitation forecast...',
    'Synthesizing calibrated AI fertilizer recommendations...'
  ];

  // Load initial data and handle farmId param
  useEffect(() => {
    async function loadData() {
      const [crops, farms] = await Promise.all([api.getCrops(), api.getFarms()]);
      setCropsList(crops);
      setSavedFarms(farms);

      if (farmIdParam) {
        const matched = farms.find(f => f.id === farmIdParam);
        if (matched) {
          setFormData(prev => ({
            ...prev,
            farmId: matched.id,
            farmName: matched.name,
            location: matched.location,
            farmArea: matched.area,
            areaUnit: matched.areaUnit,
            soilType: matched.soilType,
            irrigationType: matched.irrigationType,
            crop: matched.currentCrop || prev.crop
          }));
        }
      }
    }
    loadData();
  }, [farmIdParam]);

  // Handle Soil Test Extracted data
  const handleExtractedSoilData = (extracted: Partial<SoilData>) => {
    setFormData(prev => ({
      ...prev,
      soilData: {
        ...prev.soilData,
        ...extracted
      }
    }));
  };

  // Trigger Recommendation Generation
  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep(4);
    setLoadingStepIndex(0);

    // Animate through the 4 agronomic analytical stages
    const stepInterval = setInterval(() => {
      setLoadingStepIndex(prev => {
        if (prev < loadingMessages.length - 1) return prev + 1;
        return prev;
      });
    }, 700);

    try {
      const result = await api.generateRecommendation(formData);
      clearInterval(stepInterval);
      setRecommendationResult(result);
      setIsGenerating(false);
    } catch (e) {
      clearInterval(stepInterval);
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleRequestExpertReview = async () => {
    if (!recommendationResult) return;
    await api.submitExpertReview(recommendationResult.id, {
      status: 'Under Review',
      expertNotes: 'Farmer requested second opinion from regional agronomy team.',
      expertReviewerName: 'Agronomy Extension Desk'
    });
    setRecommendationResult(prev => prev ? { ...prev, expertReviewStatus: 'Under Review' } : null);
    setExpertReviewSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* WIZARD HEADER & PROGRESS BAR */}
        {!recommendationResult && (
          <div className="mb-8">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
                AI Recommendation Wizard
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-2 font-['Outfit',sans-serif]">
                Get Smart Fertilizer Recommendations
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Step-by-step data collection for precision nutrient formulation
              </p>
            </div>

            {/* Stepper Indicator */}
            <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs">
              <div className="grid grid-cols-4 gap-2">
                {[
                  { step: 1, label: 'Farm Details', icon: Tractor },
                  { step: 2, label: 'Crop Info', icon: Sprout },
                  { step: 3, label: 'Soil Health (Optional)', icon: FlaskConical },
                  { step: 4, label: 'AI Analysis', icon: Sparkles },
                ].map((s) => {
                  const isCurrent = currentStep === s.step;
                  const isCompleted = currentStep > s.step;
                  return (
                    <div
                      key={s.step}
                      className={`flex flex-col items-center text-center p-2 rounded-xl transition-all ${
                        isCurrent
                          ? 'bg-emerald-50 text-emerald-800 font-bold'
                          : isCompleted
                          ? 'text-stone-700'
                          : 'text-stone-400'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-colors ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isCurrent
                            ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-600'
                            : 'bg-stone-100 text-stone-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : s.step}
                      </div>
                      <span className="text-[11px] hidden sm:inline">{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* LOADING ANIMATION SCREEN */}
        {isGenerating && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/80 shadow-lg text-center my-8 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6 relative">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>

            <h3 className="text-xl font-bold text-stone-900 mb-2 font-['Outfit',sans-serif]">
              Processing Field Intelligence
            </h3>
            
            <div className="h-12 flex items-center justify-center mb-6">
              <p className="text-xs sm:text-sm font-semibold text-emerald-700 animate-pulse transition-all">
                {loadingMessages[loadingStepIndex]}
              </p>
            </div>

            {/* Progress line */}
            <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${((loadingStepIndex + 1) / loadingMessages.length) * 100}%` }}
              />
            </div>
            <p className="text-[11px] text-stone-400 mt-3">Calibrating against ICAR & FAO agronomic datasets</p>
          </div>
        )}

        {/* STEP 1: FARM INFORMATION */}
        {!isGenerating && !recommendationResult && currentStep === 1 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
            <div className="border-b border-stone-100 pb-4">
              <h2 className="text-lg font-bold text-stone-900">Step 1 — Farm Information</h2>
              <p className="text-xs text-stone-500">Provide field boundaries, location, and irrigation profile.</p>
            </div>

            {/* Quick Fill From Saved Farm */}
            {savedFarms.length > 0 && (
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80">
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  Select Existing Farm (Optional)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {savedFarms.map(f => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFormData(prev => ({
                        ...prev,
                        farmId: f.id,
                        farmName: f.name,
                        location: f.location,
                        farmArea: f.area,
                        areaUnit: f.areaUnit,
                        soilType: f.soilType,
                        irrigationType: f.irrigationType
                      }))}
                      className={`p-2.5 rounded-xl text-left border transition-all text-xs ${
                        formData.farmId === f.id
                          ? 'bg-emerald-50 border-emerald-500 font-bold text-emerald-900'
                          : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <p className="font-semibold truncate">{f.name}</p>
                      <p className="text-[10px] text-stone-500">{f.area} {f.areaUnit} • {f.soilType}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Farm Name *</label>
                <input
                  type="text"
                  value={formData.farmName}
                  onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                  placeholder="e.g. Riverbank Plot B"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Location / District *</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Ludhiana, Punjab"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Farm Area Size *</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={formData.farmArea}
                    onChange={(e) => setFormData({ ...formData, farmArea: parseFloat(e.target.value) || 1 })}
                    className="w-2/3 px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <select
                    value={formData.areaUnit}
                    onChange={(e) => setFormData({ ...formData, areaUnit: e.target.value as any })}
                    className="w-1/3 px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="Acres">Acres</option>
                    <option value="Hectares">Hectares</option>
                    <option value="Bigha">Bigha</option>
                    <option value="Guntha">Guntha</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Soil Classification Type *</label>
                <select
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value as SoilType })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {SOIL_TYPES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Irrigation Method *</label>
                <select
                  value={formData.irrigationType}
                  onChange={(e) => setFormData({ ...formData, irrigationType: e.target.value as IrrigationType })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {IRRIGATION_TYPES.map(it => (
                    <option key={it} value={it}>{it}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-xs"
              >
                <span>Continue to Crop Info</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CROP INFORMATION */}
        {!isGenerating && !recommendationResult && currentStep === 2 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
            <div className="border-b border-stone-100 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-stone-900">Step 2 — Crop Information</h2>
                <p className="text-xs text-stone-500">Select your crop, variety, and active physiological growth phase.</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                Step 2 of 3
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <CropSearchCombobox
                  crops={cropsList}
                  selectedCrop={formData.crop}
                  onSelectCrop={(cropName) => {
                    setFormData(prev => ({
                      ...prev,
                      crop: cropName,
                      cropVariety: ''
                    }));
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-stone-700">Crop Variety / Hybrid</label>
                  <span className="text-[11px] font-semibold text-stone-400 bg-stone-100 px-2 py-0.5 rounded-md">Optional</span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.cropVariety}
                    onChange={(e) => setFormData({ ...formData, cropVariety: e.target.value })}
                    placeholder="e.g. Pioneer 3396, Basmati 1121 (or select below)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                  {formData.cropVariety && (
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, cropVariety: '' })}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600"
                      title="Clear variety"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {(() => {
                  const selectedCrop = cropsList.find(c => c.name.toLowerCase() === formData.crop.toLowerCase());
                  if (selectedCrop && selectedCrop.popularVarieties && selectedCrop.popularVarieties.length > 0) {
                    return (
                      <div className="mt-2.5 bg-stone-50/90 rounded-xl p-2.5 border border-stone-200/70">
                        <div className="flex items-center justify-between text-[10px] text-stone-500 font-bold mb-1.5">
                          <span className="flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-emerald-600" />
                            <span>Varieties for {selectedCrop.name}:</span>
                          </span>
                          <span className="text-emerald-700 font-semibold">{selectedCrop.popularVarieties.length} varieties</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 max-h-28 overflow-y-auto pr-1">
                          {selectedCrop.popularVarieties.map((v) => {
                            const isSelected = formData.cropVariety.toLowerCase() === v.toLowerCase();
                            return (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setFormData({ ...formData, cropVariety: isSelected ? '' : v })}
                                className={`px-2.5 py-1 rounded-lg text-[11px] transition-all border flex items-center gap-1 ${
                                  isSelected
                                    ? 'bg-emerald-600 text-white border-emerald-600 font-bold shadow-2xs'
                                    : 'bg-white hover:bg-emerald-50/70 text-stone-700 hover:text-emerald-900 border-stone-200'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3" />}
                                <span>{v}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Planting / Sowing Date</label>
                <input
                  type="date"
                  value={formData.plantingDate}
                  onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1.5">Current Growth Stage *</label>
                <select
                  value={formData.growthStage}
                  onChange={(e) => setFormData({ ...formData, growthStage: e.target.value as GrowthStage })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  {GROWTH_STAGES.map(gs => (
                    <option key={gs} value={gs}>{gs}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Selected Crop Benchmark Preview Card */}
            {cropsList.find(c => c.name === formData.crop) && (
              <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-100 text-xs">
                {(() => {
                  const cropObj = cropsList.find(c => c.name === formData.crop)!;
                  return (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-bold text-emerald-950">
                        <span>{cropObj.iconEmoji} {cropObj.name} Agronomic Baseline</span>
                        <span>Standard NPK: {cropObj.standardNPKRatio}</span>
                      </div>
                      <p className="text-stone-600">
                        Recommended pH: {cropObj.recommendedPhRange[0]} - {cropObj.recommendedPhRange[1]} • Typical Season: {cropObj.typicalSeason}
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ADD PHOTO / CROP IMAGE OPTION (DOWN SECTION OF STEP 2) */}
            <div className="bg-stone-50/80 rounded-3xl p-5 sm:p-6 border border-stone-200/90 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200/60 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <span>Add Crop / Field Photo</span>
                      <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-200">
                        Visual Agronomy
                      </span>
                    </h3>
                    <p className="text-xs text-stone-500">
                      Upload a field snapshot, canopy photo, or leaf symptom image for visual health & deficiency evaluation.
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-stone-400 bg-white px-2.5 py-1 rounded-lg border border-stone-200 self-start sm:self-auto">
                  Optional
                </span>
              </div>

              {!formData.cropPhotoUrl ? (
                <div className="space-y-4">
                  {/* Dropzone / Upload Area */}
                  <div className="border-2 border-dashed border-stone-300 hover:border-emerald-500 bg-white rounded-2xl p-6 text-center transition-all group">
                    <input
                      type="file"
                      id="crop-photo-upload"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setFormData({
                              ...formData,
                              cropPhotoUrl: event.target?.result as string
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />

                    <input
                      type="file"
                      id="crop-camera-capture"
                      accept="image/*"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setFormData({
                              ...formData,
                              cropPhotoUrl: event.target?.result as string
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />

                    <div className="max-w-md mx-auto space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
                        <ImageIcon className="w-6 h-6" />
                      </div>

                      <div>
                        <p className="text-xs font-bold text-stone-800">
                          Upload crop canopy, leaf close-up, or field photo
                        </p>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          Supports PNG, JPG, WEBP, HEIC from phone or desktop (up to 15MB)
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                        <label
                          htmlFor="crop-photo-upload"
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs hover:shadow-md"
                        >
                          <UploadCloud className="w-4 h-4" />
                          <span>Browse Image</span>
                        </label>

                        <label
                          htmlFor="crop-camera-capture"
                          className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                        >
                          <Camera className="w-4 h-4" />
                          <span>Take Photo</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Quick Sample Photos Bar */}
                  <div className="bg-white rounded-2xl p-3.5 border border-stone-200/80">
                    <span className="text-[11px] font-bold text-stone-600 block mb-2">
                      Or select a sample crop field photo for testing:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        {
                          name: 'Healthy Crop Canopy',
                          tag: 'Healthy Green Canopy',
                          url: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
                          emoji: '🌿'
                        },
                        {
                          name: 'Nitrogen Yellowing',
                          tag: 'Lower Leaf Yellowing (N Deficiency)',
                          url: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80',
                          emoji: '🟡'
                        },
                        {
                          name: 'Early Vegetative Stand',
                          tag: 'Routine Field Check',
                          url: 'https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&w=600&q=80',
                          emoji: '🌾'
                        },
                        {
                          name: 'Leaf Micro Chlorosis',
                          tag: 'Zinc / Micronutrient Interveinal Chlorosis',
                          url: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb22509?auto=format&fit=crop&w=600&q=80',
                          emoji: '🔬'
                        }
                      ].map((sample) => (
                        <button
                          key={sample.name}
                          type="button"
                          onClick={() => {
                            setFormData({
                              ...formData,
                              cropPhotoUrl: sample.url,
                              cropPhotoObservation: sample.tag
                            });
                          }}
                          className="flex items-center gap-2 p-2 rounded-xl border border-stone-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-left transition-all group"
                        >
                          <img
                            src={sample.url}
                            alt={sample.name}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover shrink-0 border border-stone-200 group-hover:scale-105 transition-transform"
                          />
                          <div className="overflow-hidden">
                            <span className="text-[11px] font-bold text-stone-800 block truncate">
                              {sample.emoji} {sample.name}
                            </span>
                            <span className="text-[9px] text-stone-500 block truncate">
                              Click to use
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Uploaded Photo Preview & Symptom Tagging */
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-xs space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    {/* Image Preview */}
                    <div className="sm:col-span-4 flex flex-col items-center">
                      <div className="relative w-full aspect-video sm:aspect-square rounded-2xl overflow-hidden border-2 border-emerald-500/30 bg-stone-950 shadow-md group">
                        <img
                          src={formData.cropPhotoUrl}
                          alt="Crop Observation"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute bottom-2.5 left-2.5 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Photo Attached
                        </span>
                      </div>
                    </div>

                    {/* Image Details & Visual Symptom Tagging */}
                    <div className="sm:col-span-8 space-y-3.5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-stone-800 block">
                            Visual Field Symptom & Canopy Condition
                          </span>
                          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-100">
                            Leaf Color Chart (LCC)
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          Tag what you observe in the photo to calibrate foliar vs basal fertilizer dosages.
                        </p>
                      </div>

                      {/* Symptom Tag Pills */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {[
                          { id: 'Healthy Green Canopy', label: '🌿 Healthy Green Canopy' },
                          { id: 'Lower Leaf Yellowing (N Deficiency)', label: '🟡 Lower Leaf Yellowing (N Deficiency)' },
                          { id: 'Purpling / Stunted Growth (P Deficiency)', label: '🟣 Stunted Growth / Purpling (P)' },
                          { id: 'Marginal Leaf Scorch (K Deficiency)', label: '🍂 Marginal Leaf Scorch (K)' },
                          { id: 'Zinc / Micronutrient Interveinal Chlorosis', label: '🔬 Zinc / Micro Chlorosis' },
                          { id: 'Routine Field Check', label: '🌾 Routine Field Check / Standard' }
                        ].map((opt) => {
                          const isSel = (formData.cropPhotoObservation || 'Routine Field Check') === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setFormData({ ...formData, cropPhotoObservation: opt.id })}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-medium text-left transition-all border flex items-center justify-between ${
                                isSel
                                  ? 'bg-emerald-50 text-emerald-900 border-emerald-500 font-bold shadow-2xs'
                                  : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200/80'
                              }`}
                            >
                              <span className="truncate">{opt.label}</span>
                              {isSel && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-1" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Photo Actions */}
                      <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                        <label
                          htmlFor="crop-photo-upload"
                          className="px-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold cursor-pointer transition-colors flex items-center gap-1"
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          <span>Change Photo</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => {
                            setFormData({
                              ...formData,
                              cropPhotoUrl: undefined,
                              cropPhotoObservation: undefined
                            });
                          }}
                          className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-bold transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove Photo</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-bold hover:bg-stone-50 flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="w-full sm:w-auto px-4 py-3 rounded-xl border border-emerald-300 bg-emerald-50/60 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  title="Skip soil test and generate using regional baselines"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Generate Using Regional Baselines</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <span>Continue to Soil Health (Optional)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SOIL INFORMATION & REPORT UPLOADER (OPTIONAL) */}
        {!isGenerating && !recommendationResult && currentStep === 3 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
            <div className="border-b border-stone-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-stone-900">Step 3 — Soil Information</h2>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-200">
                    Fully Optional
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Enter chemical test results or upload your soil laboratory card. If left unchanged, standard regional baselines for {formData.soilType} will be used.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full self-start sm:self-center">
                Step 3 of 3 • Optional
              </span>
            </div>

            {/* Quick Skip Banner */}
            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-950">Don't have a soil lab test report?</h4>
                  <p className="text-[11px] text-emerald-800 mt-0.5">
                    No problem! You can proceed immediately with pre-calibrated agronomic baselines for <strong>{formData.soilType}</strong> and <strong>{formData.crop}</strong>, or fine-tune any numbers below.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold whitespace-nowrap shadow-xs flex items-center justify-center gap-1.5 transition-all self-start sm:self-center"
              >
                <span>Continue & Generate AI Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Soil Test Report Uploader */}
            <SoilTestUploader onDataExtracted={handleExtractedSoilData} />

            {/* Primary NPK & pH Matrix */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Soil Chemistry Parameters (Optional — Pre-filled with regional defaults)
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-stone-700">
                      Soil pH <span className="text-stone-400 font-normal">(3.5 - 9.5)</span>
                    </label>
                    <span className="text-[10px] text-stone-400 font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="3.5"
                      max="9.5"
                      value={formData.soilData.ph}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, ph: parseFloat(e.target.value) || 6.5 }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-stone-400 font-semibold">pH</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-stone-700">
                      Available Nitrogen (N)
                    </label>
                    <span className="text-[10px] text-stone-400 font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.soilData.nitrogen}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, nitrogen: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-stone-400 font-semibold">kg/ha</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-stone-700">
                      Available Phosphorus (P)
                    </label>
                    <span className="text-[10px] text-stone-400 font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.soilData.phosphorus}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, phosphorus: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-stone-400 font-semibold">kg/ha</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-stone-700">
                      Available Potassium (K)
                    </label>
                    <span className="text-[10px] text-stone-400 font-medium">Optional</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.soilData.potassium}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, potassium: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-stone-400 font-semibold">kg/ha</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary & Micronutrient Parameters */}
            <div className="pt-2 border-t border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3">
                Secondary & Micronutrient Panel (Optional for deeper calibration)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Organic Carbon</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={formData.soilData.organicCarbon || 0.55}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, organicCarbon: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-stone-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Soil Moisture</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.soilData.moisture || 22}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, moisture: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-stone-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Sulfur (S)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={formData.soilData.sulfur || 12}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, sulfur: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-stone-400">ppm</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Zinc (Zn)</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={formData.soilData.zinc || 0.8}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, zinc: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-stone-400">ppm</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-600 mb-1">Iron (Fe)</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={formData.soilData.iron || 4.2}
                      onChange={(e) => setFormData({
                        ...formData,
                        soilData: { ...formData.soilData, iron: parseFloat(e.target.value) || 0 }
                      })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-stone-400">ppm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation & Submit */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-bold hover:bg-stone-50 flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleGenerate}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate AI Recommendation</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: COMPLETE RECOMMENDATION RESULT DASHBOARD */}
        {!isGenerating && recommendationResult && (
          <div className="space-y-8 animate-in fade-in-50 duration-500">
            
            {/* Top Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Recommendation #{recommendationResult.id.slice(-6)}
                    </span>
                    <ReviewStatusBadge status={recommendationResult.expertReviewStatus} />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
                    Your Smart Fertilizer Recommendation
                  </h1>
                  <p className="text-xs text-stone-500 mt-1">
                    Generated on {recommendationResult.createdAt} for {recommendationResult.farmName} ({recommendationResult.location})
                  </p>
                </div>

                {/* Print / Export Action Bar */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                    title="Print Agronomic Sheet"
                  >
                    <Printer className="w-4 h-4" />
                    <span className="hidden sm:inline">Print Report</span>
                  </button>

                  <button
                    onClick={() => {
                      setRecommendationResult(null);
                      setCurrentStep(1);
                    }}
                    className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="hidden sm:inline">New Analysis</span>
                  </button>
                </div>
              </div>

              {/* 5 Field Key Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-6">
                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100">
                  <span className="text-[11px] text-stone-500 font-medium block">Crop</span>
                  <span className="text-sm font-bold text-stone-900 truncate block">
                    {recommendationResult.crop}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">{recommendationResult.cropVariety || 'Standard / General Variety'}</span>
                </div>

                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100">
                  <span className="text-[11px] text-stone-500 font-medium block">Farm Size</span>
                  <span className="text-sm font-bold text-stone-900">
                    {recommendationResult.farmArea} {recommendationResult.areaUnit}
                  </span>
                </div>

                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100">
                  <span className="text-[11px] text-stone-500 font-medium block">Soil Type</span>
                  <span className="text-sm font-bold text-stone-900 truncate block">
                    {recommendationResult.soilType}
                  </span>
                </div>

                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100">
                  <span className="text-[11px] text-stone-500 font-medium block">Soil pH</span>
                  <span className="text-sm font-bold text-emerald-700">
                    {recommendationResult.soilData.ph} ({recommendationResult.nutrientAnalysis.ph.status})
                  </span>
                </div>

                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-stone-500 font-medium block">Growth Stage</span>
                  <span className="text-sm font-bold text-stone-900 truncate block">
                    {recommendationResult.growthStage}
                  </span>
                </div>
              </div>

              {/* Crop Photo Attachment Badge (If provided) */}
              {recommendationResult.cropPhotoUrl && (
                <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between gap-3 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={recommendationResult.cropPhotoUrl}
                      alt="Attached Crop Observation"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover border border-emerald-300 shadow-xs shrink-0"
                    />
                    <div>
                      <span className="text-[10px] font-bold uppercase text-emerald-800 tracking-wider block">
                        Visual Field Snapshot Attached
                      </span>
                      <p className="text-xs font-bold text-stone-900">
                        {recommendationResult.cropPhotoObservation || 'Routine Canopy Check'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-white px-3 py-1 rounded-xl border border-emerald-200 shadow-2xs">
                    Calibrated Dosage
                  </span>
                </div>
              )}
            </div>

            {/* HIGHLIGHTED RECOMMENDED FERTILIZER CARD (PROMINENT TOP POSITION WITH PRODUCT IMAGE) */}
            <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                {/* Header with Title & NPK */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-white/10 text-emerald-400 backdrop-blur-sm shadow-inner">
                      <FlaskConical className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider block">
                        Recommended Fertilizer for Your Input
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {recommendationResult.recommendedFertilizer.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2.5 flex-wrap self-start sm:self-auto">
                    {/* Live Market Price Header Pill */}
                    {(() => {
                      const priceInfo = getFertilizerPriceTag(
                        recommendationResult.recommendedFertilizer.name,
                        recommendationResult.recommendedFertilizer.totalQuantity,
                        recommendationResult.farmArea
                      );
                      return (
                        <div className="bg-amber-400 text-stone-950 px-4 py-2 rounded-2xl text-center shadow-lg border border-amber-300 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-stone-950 animate-pulse" />
                          <div className="text-left">
                            <span className="text-[9px] uppercase font-black tracking-wider block text-stone-800">
                              Current Market Price
                            </span>
                            <span className="text-base font-black font-['Outfit',sans-serif]">
                              {priceInfo.formattedBag}
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="bg-white/10 px-4 py-2 rounded-2xl text-center border border-white/10 backdrop-blur-xs">
                      <span className="text-[10px] uppercase font-bold text-stone-300 block">NPK Composition</span>
                      <span className="text-xl font-black text-emerald-300 font-['Outfit',sans-serif]">
                        {recommendationResult.recommendedFertilizer.npkComposition}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Primary Content: Product Image + Metrics Showcase */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* FERTILIZER PRODUCT IMAGE SHOWCASE */}
                  <div className="lg:col-span-4 flex flex-col items-center">
                    <div className="relative group w-full max-w-[280px] lg:max-w-none aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border-2 border-emerald-400/30 bg-stone-950/60 shadow-2xl">
                      <img
                        src={getFertilizerImg(recommendationResult.recommendedFertilizer.name, recommendationResult.recommendedFertilizer.imageUrl)}
                        alt={`${recommendationResult.recommendedFertilizer.name} Agricultural Packaging`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/fertilizers/urea.jpg';
                        }}
                      />
                      
                      {/* Subtle Gradient Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/20 pointer-events-none" />

                      {/* Top Product Badge */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="bg-emerald-500/90 text-stone-950 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md backdrop-blur-xs flex items-center gap-1">
                          <PackageCheck className="w-3 h-3" />
                          {recommendationResult.recommendedFertilizer.form || 'Prilled / Granular'}
                        </span>
                        <span className="bg-black/70 text-emerald-300 text-[11px] font-bold px-2 py-0.5 rounded-lg border border-white/10 backdrop-blur-xs">
                          {recommendationResult.recommendedFertilizer.npkComposition}
                        </span>
                      </div>

                      {/* Floating Price Tag directly on Image */}
                      {(() => {
                        const priceInfo = getFertilizerPriceTag(
                          recommendationResult.recommendedFertilizer.name,
                          recommendationResult.recommendedFertilizer.totalQuantity,
                          recommendationResult.farmArea
                        );
                        return (
                          <div className="absolute top-12 left-3 bg-stone-950/85 backdrop-blur-md text-white px-2.5 py-1 rounded-xl border border-emerald-400/30 shadow-md">
                            <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                              <span>🏷️ Rate:</span>
                              <strong>{priceInfo.pricePerBag > 0 ? `$${priceInfo.pricePerBag.toFixed(2)}` : '$5.90'}</strong>
                              <span className="text-[9px] text-stone-300">/{priceInfo.bagWeight}kg bag</span>
                            </span>
                          </div>
                        );
                      })()}

                      {/* Bottom Image Hover Trigger */}
                      <button
                        type="button"
                        onClick={() => setInspectFertilizerImage(true)}
                        className="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-stone-900 px-3 py-1.5 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Inspect Bag & Rates</span>
                      </button>

                      {/* Watermark / Label Stamp */}
                      <div className="absolute bottom-3 left-3 pointer-events-none">
                        <p className="text-[11px] font-bold text-white drop-shadow-md truncate max-w-[150px]">
                          {recommendationResult.recommendedFertilizer.name.split(' ')[0]} Grade
                        </p>
                        <p className="text-[9px] text-stone-300 drop-shadow-sm">Agronomic Quality Certified</p>
                      </div>
                    </div>
                  </div>

                  {/* 4 METRICS HIGHLIGHT GRID + METHODS */}
                  <div className="lg:col-span-8 space-y-4">
                    {(() => {
                      const priceInfo = getFertilizerPriceTag(
                        recommendationResult.recommendedFertilizer.name,
                        recommendationResult.recommendedFertilizer.totalQuantity,
                        recommendationResult.farmArea
                      );

                      return (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
                            <span className="text-xs text-stone-300 block font-medium mb-1">Recommended Rate</span>
                            <div>
                              <p className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                                {recommendationResult.recommendedFertilizer.recommendedQuantityPerUnit}
                              </p>
                              <span className="text-xs text-emerald-400 font-semibold">
                                {recommendationResult.recommendedFertilizer.unit}
                              </span>
                            </div>
                          </div>

                          <div className="bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
                            <span className="text-xs text-stone-300 block font-medium mb-1">Your Farm Area</span>
                            <div>
                              <p className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                                {recommendationResult.farmArea}
                              </p>
                              <span className="text-xs text-stone-300 font-semibold">{recommendationResult.areaUnit}</span>
                            </div>
                          </div>

                          <div className="bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
                            <span className="text-xs text-stone-300 block font-medium mb-1">Total Quantity</span>
                            <div>
                              <div className="flex items-baseline gap-1.5">
                                <p className="text-2xl sm:text-3xl font-black text-white font-['Outfit',sans-serif]">
                                  {recommendationResult.recommendedFertilizer.totalQuantity}
                                </p>
                                <span className="text-xs text-emerald-300 font-bold">{recommendationResult.recommendedFertilizer.totalUnit}</span>
                              </div>
                              <span className="text-[10px] text-stone-300 block mt-0.5">
                                ~{priceInfo.bagsCount} Bags ({priceInfo.bagWeight}kg)
                              </span>
                            </div>
                          </div>

                          <div className="bg-amber-400/20 hover:bg-amber-400/25 transition-colors rounded-2xl p-4 border border-amber-300/40 flex flex-col justify-between">
                            <span className="text-xs text-amber-200 block font-bold mb-1 uppercase tracking-wider">
                              Estimated Total Cost
                            </span>
                            <div>
                              <div className="flex items-baseline gap-1">
                                <p className="text-2xl sm:text-3xl font-black text-amber-300 font-['Outfit',sans-serif]">
                                  ${priceInfo.totalCost}
                                </p>
                                <span className="text-[10px] text-amber-200 font-semibold">Total</span>
                              </div>
                              <span className="text-[10px] text-stone-200 block mt-0.5 font-medium">
                                @ ${priceInfo.pricePerBag.toFixed(2)}/bag (${priceInfo.costPerAcre}/acre)
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Method & Stage Summary Bar */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-200">
                      <div className="flex items-start gap-2.5">
                        <span className="text-emerald-400 font-bold shrink-0">Application Method:</span>
                        <span className="leading-relaxed">{recommendationResult.recommendedFertilizer.applicationMethod}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-emerald-400 font-bold shrink-0">Target Phase:</span>
                        <span className="leading-relaxed">{recommendationResult.recommendedFertilizer.applicationStage}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LIVE MARKET RATE & COST ANALYZER SECTION */}
            <MarketRateAnalyzer
              fertilizerName={recommendationResult.recommendedFertilizer.name}
              totalKg={recommendationResult.recommendedFertilizer.totalQuantity}
              area={recommendationResult.farmArea}
              areaUnit={recommendationResult.areaUnit}
              marketRate={recommendationResult.recommendedFertilizer.marketRate}
            />

            {/* FERTILIZER PACKAGING & PRODUCT DETAILS MODAL */}
            {inspectFertilizerImage && (
              <div 
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md animate-in fade-in duration-200"
                onClick={() => setInspectFertilizerImage(false)}
              >
                <div 
                  className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 text-stone-900 animate-in zoom-in-95 duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative aspect-[16/9] sm:aspect-[2/1] bg-stone-900 overflow-hidden shrink-0">
                    <img
                      src={getFertilizerImg(recommendationResult.recommendedFertilizer.name, recommendationResult.recommendedFertilizer.imageUrl)}
                      alt={recommendationResult.recommendedFertilizer.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />
                    
                    <button
                      type="button"
                      onClick={() => setInspectFertilizerImage(false)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                      title="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="absolute bottom-4 left-6 right-6 text-white">
                      <span className="text-xs uppercase font-bold text-emerald-400 tracking-wider">
                        Fertilizer Product & Market Pricing
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-['Outfit',sans-serif]">
                        {recommendationResult.recommendedFertilizer.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80 text-center">
                        <span className="text-[10px] text-stone-500 uppercase font-bold block">NPK Ratio</span>
                        <span className="text-sm font-black text-emerald-700 font-['Outfit',sans-serif]">
                          {recommendationResult.recommendedFertilizer.npkComposition}
                        </span>
                      </div>
                      <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80 text-center">
                        <span className="text-[10px] text-stone-500 uppercase font-bold block">Formulation</span>
                        <span className="text-xs font-bold text-stone-800">
                          {recommendationResult.recommendedFertilizer.form || 'Prilled Granules'}
                        </span>
                      </div>
                      <div className="bg-stone-50 p-3 rounded-xl border border-stone-200/80 text-center">
                        <span className="text-[10px] text-stone-500 uppercase font-bold block">Total Dose</span>
                        <span className="text-sm font-black text-stone-900 font-['Outfit',sans-serif]">
                          {recommendationResult.recommendedFertilizer.totalQuantity} {recommendationResult.recommendedFertilizer.totalUnit}
                        </span>
                      </div>
                    </div>

                    {/* Compact Market Pricing inside Modal */}
                    <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/70 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4 text-emerald-700" />
                          <span>Government Regulated Subsidized Rate</span>
                        </span>
                        <span className="font-extrabold text-emerald-800 text-sm">
                          {recommendationResult.recommendedFertilizer.name.toLowerCase().includes('urea') ? '$5.90 / 45kg bag (~₹268)' : '$16.50 - $22.50 / 50kg bag'}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600">
                        Total estimated purchase for {recommendationResult.recommendedFertilizer.totalQuantity} kg: <strong>${Math.round(recommendationResult.recommendedFertilizer.totalQuantity * 0.42)} - ${Math.round(recommendationResult.recommendedFertilizer.totalQuantity * 0.58)}</strong> (approx. {Number((recommendationResult.recommendedFertilizer.totalQuantity / (recommendationResult.recommendedFertilizer.name.toLowerCase().includes('urea') ? 45 : 50)).toFixed(1))} bags).
                      </p>
                    </div>

                    <div className="space-y-2 text-xs text-stone-600 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                      <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        <span>Agronomic Handling & Application Best Practices</span>
                      </div>
                      <p>• Apply during calm wind conditions and avoid top-dressing before forecasted heavy rainstorms.</p>
                      <p>• Follow recommended split dosage ({recommendationResult.recommendedFertilizer.recommendedQuantityPerUnit} {recommendationResult.recommendedFertilizer.unit}) to maximize nutrient use efficiency (NUE) and prevent up to 25% cost wastage.</p>
                      <p>• Store unused fertilizer sacks in a dry, ventilated shed raised 15 cm above ground level.</p>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setInspectFertilizerImage(false)}
                        className="px-5 py-2.5 rounded-xl bg-stone-900 text-white hover:bg-stone-800 font-bold text-xs cursor-pointer transition-colors"
                      >
                        Close Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUPPLEMENTARY / MICRONUTRIENTS (If Applicable) */}
            {recommendationResult.supplementaryFertilizers && recommendationResult.supplementaryFertilizers.length > 0 && (
              <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs">
                <h3 className="text-base font-bold text-stone-900 mb-3 font-['Outfit',sans-serif]">
                  Supplementary & Micronutrient Corrections
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendationResult.supplementaryFertilizers.map((sf, idx) => (
                    <div key={idx} className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-stone-900">{sf.name}</h4>
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                          {sf.quantity}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed"><strong className="text-stone-700">Agronomic Reason:</strong> {sf.reason}</p>
                      <p className="text-[11px] text-stone-500"><strong className="text-stone-700">Application:</strong> {sf.applicationMethod}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* NUTRIENT ANALYSIS GAUGES */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">Soil Nutrient Test Status</h2>
                  <p className="text-xs text-stone-500">Comparison of your soil test inputs against target crop baselines</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <NutrientCard
                  name="Nitrogen"
                  symbol="N"
                  data={recommendationResult.nutrientAnalysis.nitrogen}
                />
                <NutrientCard
                  name="Phosphorus"
                  symbol="P"
                  data={recommendationResult.nutrientAnalysis.phosphorus}
                />
                <NutrientCard
                  name="Potassium"
                  symbol="K"
                  data={recommendationResult.nutrientAnalysis.potassium}
                />
                <NutrientCard
                  name="Soil pH"
                  symbol="pH"
                  data={recommendationResult.nutrientAnalysis.ph}
                />
              </div>
            </div>

            {/* EXPLAINABLE AI SECTION & CONFIDENCE METER */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Explainable AI breakdown */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-stone-900 font-['Outfit',sans-serif]">
                      Why did AI recommend this?
                    </h3>
                    <p className="text-xs text-stone-500">Transparent agronomic breakdown and scientific justification</p>
                  </div>
                </div>

                <ul className="space-y-2.5 pt-1">
                  {recommendationResult.whyRecommended.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>

                {/* Expandable Detailed Analysis */}
                <div className="pt-3 border-t border-stone-100">
                  <button
                    onClick={() => setShowDetailedAnalysis(!showDetailedAnalysis)}
                    className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    <span>{showDetailedAnalysis ? 'Hide' : 'View'} Detailed Agronomic Analysis</span>
                    {showDetailedAnalysis ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {showDetailedAnalysis && (
                    <div className="mt-3 p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-700 leading-relaxed animate-in fade-in-50">
                      <p className="font-semibold text-stone-900 mb-1">Scientific Agronomic Diagnosis:</p>
                      <p>{recommendationResult.detailedAgronomicAnalysis}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Confidence Meter Card */}
              <div className="lg:col-span-5 space-y-4">
                <ConfidenceMeter
                  score={recommendationResult.confidenceScore}
                  reasoning={recommendationResult.confidenceReasoning}
                  isLowConfidence={recommendationResult.isLowConfidence}
                  warningText={recommendationResult.lowConfidenceWarning}
                  size="lg"
                />

                {/* Request Expert Second Opinion */}
                <div className="bg-white rounded-2xl p-4 border border-stone-200/80 shadow-xs text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-900">Agronomist Review Status</span>
                    <ReviewStatusBadge status={recommendationResult.expertReviewStatus} size="sm" />
                  </div>
                  <p className="text-stone-500 text-[11px]">
                    Have our certified soil scientists & agronomists review and approve this recommendation.
                  </p>
                  {expertReviewSubmitted || recommendationResult.expertReviewStatus !== 'AI Generated' ? (
                    <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl font-semibold text-center text-xs">
                      ✓ Sent to Expert Review Desk
                    </div>
                  ) : (
                    <button
                      onClick={handleRequestExpertReview}
                      className="w-full py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Agronomist Review</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* WEATHER SECTION & 5-DAY WINDOW */}
            <WeatherWidget
              weather={recommendationResult.weather}
              forecast={recommendationResult.weatherForecast}
              farmLocation={recommendationResult.location}
            />

            {/* APPLICATION SCHEDULE TIMELINE */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <div>
                  <h3 className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">
                    Fertilizer Application Schedule
                  </h3>
                  <p className="text-xs text-stone-500">Multi-stage split dosing plan for maximum nutrient uptake efficiency</p>
                </div>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                  {recommendationResult.applicationSchedule.length} Split Stages
                </span>
              </div>

              <ApplicationTimeline schedule={recommendationResult.applicationSchedule} />
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => navigate('/history')}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white hover:bg-stone-100 text-stone-800 text-xs font-bold border border-stone-200 shadow-xs"
              >
                View Recommendation in History
              </button>

              <button
                onClick={() => {
                  setRecommendationResult(null);
                  setCurrentStep(1);
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Create Another Recommendation</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
