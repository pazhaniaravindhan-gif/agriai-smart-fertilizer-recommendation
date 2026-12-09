export type SoilType = 
  | 'Alluvial Soil'
  | 'Black Soil (Regur)'
  | 'Red & Yellow Soil'
  | 'Laterite Soil'
  | 'Sandy Loam'
  | 'Clay Loam'
  | 'Loamy Soil'
  | 'Peaty / Saline Soil';

export type IrrigationType = 
  | 'Drip Irrigation'
  | 'Sprinkler System'
  | 'Flood / Furrow Irrigation'
  | 'Rainfed / Non-irrigated'
  | 'Canal Irrigation';

export type GrowthStage = 
  | 'Basal / Pre-Planting'
  | 'Germination & Seedling'
  | 'Vegetative / Tillering'
  | 'Flowering & Bud Initiation'
  | 'Fruit / Grain Development'
  | 'Ripening & Maturity';

export type UserRole = 'Farmer' | 'Expert' | 'Admin';

export interface SoilData {
  ph: number; // e.g. 6.5
  nitrogen: number; // kg/ha or mg/kg (available N)
  phosphorus: number; // kg/ha (available P)
  potassium: number; // kg/ha (available K)
  organicCarbon?: number; // % (e.g. 0.55%)
  moisture?: number; // % (e.g. 24%)
  sulfur?: number; // ppm (e.g. 12)
  zinc?: number; // ppm (e.g. 0.8)
  iron?: number; // ppm (e.g. 4.2)
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  area: number;
  areaUnit: 'Acres' | 'Hectares' | 'Bigha' | 'Guntha';
  soilType: SoilType;
  irrigationType: IrrigationType;
  currentCrop?: string;
  lastRecommendationDate?: string;
  createdAt: string;
}

export interface NutrientStatus {
  current: number;
  targetMin: number;
  targetMax: number;
  unit: string;
  status: 'Low' | 'Medium' | 'Optimal' | 'High' | 'Excessive';
  impactDescription: string;
}

export interface MarketRateInfo {
  pricePerKg: number; // e.g. 0.45 or 0.85
  pricePerBag: number; // e.g. 5.90 for 45kg bag
  bagWeightKg: number; // 45 or 50
  currency: string; // "$"
  subsidizedRateText: string; // "Govt Subsidized Rate: $5.90 / 45kg bag"
  commercialRateText: string; // "Open Market / Non-Subsidized: $12.50 / bag"
  bagsRequired: number; // e.g. 2.5
  totalCostMin: number;
  totalCostMax: number;
  estimatedSavings: number;
  savingsPercentage: number;
  marketTrend: 'Stable' | 'Subsidized' | 'Moderate' | 'Rising' | 'Cost-Effective';
  costPerAcre: number;
  economicAdvice: string;
}

export interface PrimaryFertilizer {
  name: string;
  npkComposition: string; // e.g. "20-20-20" or "46-0-0"
  recommendedQuantityPerUnit: number; // e.g. 80
  unit: string; // "kg/acre" or "kg/ha"
  totalQuantity: number; // e.g. 200
  totalUnit: string; // "kg"
  applicationMethod: string; // "Broadcasting & Soil Incorporation" or "Fertigation / Foliar Spray"
  applicationStage: GrowthStage;
  costEstimate?: string;
  marketRate?: MarketRateInfo;
  imageUrl?: string;
  form?: 'Prilled / Granular' | 'Water Soluble Crystals' | 'Liquid Concentrate' | 'Bio-Organic Humus';
}

export interface SecondaryFertilizer {
  name: string;
  npkComposition: string;
  quantity: string;
  stage: string;
  reason: string;
  applicationMethod: string;
  imageUrl?: string;
}

export interface ApplicationScheduleStep {
  step: number;
  title: string;
  stage: string;
  timing: string;
  fertilizerName: string;
  quantity: string;
  instructions: string;
  weatherNote?: string;
  suitableStatus?: 'Optimal' | 'Caution' | 'Wait';
}

export interface WeatherCondition {
  temperature: number; // in Celsius
  humidity: number; // %
  rainfallProbability: number; // %
  windSpeed: number; // km/h
  condition: string; // 'Clear Sky' | 'Partly Cloudy' | 'Light Rain' | 'Humid & Overcast'
  windowStatus: 'Suitable' | 'Caution' | 'Unfavorable';
  windowAdvice: string;
}

export interface WeatherForecastDay {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  humidity: number;
  rainProb: number;
  windSpeed: number;
  condition: string;
  windowStatus: 'Suitable' | 'Rain Expected' | 'High Wind Caution';
}

export type ExpertReviewStatus = 
  | 'AI Generated'
  | 'Under Review'
  | 'Expert Approved'
  | 'Expert Modified'
  | 'Rejected';

export type ReviewStatus = ExpertReviewStatus;

export interface Recommendation {
  id: string;
  farmId?: string;
  farmName: string;
  location: string;
  farmArea: number;
  areaUnit: 'Acres' | 'Hectares' | 'Bigha' | 'Guntha';
  crop: string;
  cropVariety?: string;
  cropPhotoUrl?: string;
  cropPhotoObservation?: string;
  plantingDate?: string;
  growthStage: GrowthStage;
  soilType: SoilType;
  irrigationType: IrrigationType;
  soilData: SoilData;
  nutrientAnalysis: {
    nitrogen: NutrientStatus;
    phosphorus: NutrientStatus;
    potassium: NutrientStatus;
    ph: {
      current: number;
      targetMin: number;
      targetMax: number;
      status: 'Acidic' | 'Optimal' | 'Alkaline';
      impactDescription: string;
    };
    organicCarbon?: {
      current: number;
      status: 'Low' | 'Medium' | 'High';
    };
    micronutrients?: {
      zincStatus: 'Deficient' | 'Adequate';
      ironStatus: 'Deficient' | 'Adequate';
      sulfurStatus: 'Deficient' | 'Adequate';
    };
  };
  recommendedFertilizer: PrimaryFertilizer;
  supplementaryFertilizers: SecondaryFertilizer[];
  whyRecommended: string[];
  detailedAgronomicAnalysis: string;
  confidenceScore: number; // 0 - 100
  confidenceReasoning: string;
  isLowConfidence: boolean;
  lowConfidenceWarning?: string;
  weather: WeatherCondition;
  weatherForecast?: WeatherForecastDay[];
  applicationSchedule: ApplicationScheduleStep[];
  expertReviewStatus: ExpertReviewStatus;
  expertNotes?: string;
  expertReviewerName?: string;
  expertReviewedAt?: string;
  createdAt: string;
}

export interface CropCatalogItem {
  id: string;
  name: string;
  scientificName: string;
  category: 'Cereal' | 'Pulse' | 'Oilseed' | 'Vegetable' | 'Commercial / Cash' | 'Fruit & Horticulture' | 'Spices & Plantation' | string;
  recommendedPhRange: [number, number];
  typicalSeason: 'Kharif (Monsoon)' | 'Rabi (Winter)' | 'Zaid (Summer)' | 'Year-round' | 'Perennial / Annual' | string;
  standardNPKRatio: string; // e.g. "120:60:40"
  growthStages: string[];
  popularVarieties: string[];
  iconEmoji: string;
  imageUrl?: string;
}

export interface FertilizerCatalogItem {
  id: string;
  name: string;
  npkRatio?: string;
  npkComposition?: string;
  category: string;
  typicalDosage?: string;
  composition?: string;
  suitableCrops: string[];
  suitableSoils?: string[];
  applicationMethod: string;
  precautions?: string;
  description: string;
  imageUrl?: string;
  iconEmoji?: string;
  marketRate?: MarketRateInfo;
}

export type FertilizerInfo = FertilizerCatalogItem;

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  language: string;
  userType: 'Farmer' | 'Agricultural Expert' | 'Admin';
  farmCount: number;
  avatarUrl?: string;
}
