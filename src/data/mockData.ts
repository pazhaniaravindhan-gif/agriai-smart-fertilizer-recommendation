import { CropCatalogItem, FertilizerCatalogItem, Farm, Recommendation, WeatherForecastDay } from '../types';

export const CROPS_CATALOG: CropCatalogItem[] = [
  // --- CEREALS & GRAINS ---
  {
    id: 'rice',
    name: 'Rice (Paddy)',
    scientificName: 'Oryza sativa',
    category: 'Cereal',
    recommendedPhRange: [5.5, 6.8],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '120:60:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Basmati 1121', 'IR64', 'Swarna (MTU 7029)', 'Pusa 44', 'Samba Mahsuri', 'PR 126', 'Gobindobhog', 'BPT 5204', 'MTU 1010'],
    iconEmoji: '🌾'
  },
  {
    id: 'wheat',
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    category: 'Cereal',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '120:60:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['HD 2967', 'PBW 343', 'HD 3086 (Pusa Gautami)', 'Sharbati', 'Lok 1', 'DBW 187 (Karan Vandana)', 'GW 322', 'HD 3226'],
    iconEmoji: '🌾'
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    scientificName: 'Zea mays',
    category: 'Cereal',
    recommendedPhRange: [5.8, 7.2],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '120:60:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pioneer 3396', 'DeKalb 9108', 'HQPM-1', 'Ganga 5', 'NK 6240', 'Bio-9681', 'PAC 751', 'Pinnacle'],
    iconEmoji: '🌽'
  },
  {
    id: 'bajra',
    name: 'Millets / Bajra (Pearl Millet)',
    scientificName: 'Pennisetum glaucum',
    category: 'Cereal',
    recommendedPhRange: [6.0, 8.0],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '80:40:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['HHB 67 Improved', 'Proagro 9444', 'GHB 558', 'Pusa 1201', 'RHB 173', 'MPMH 17'],
    iconEmoji: '🌾'
  },
  {
    id: 'jowar',
    name: 'Sorghum (Jowar)',
    scientificName: 'Sorghum bicolor',
    category: 'Cereal',
    recommendedPhRange: [6.0, 8.0],
    typicalSeason: 'Kharif / Rabi',
    standardNPKRatio: '80:40:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['CSH 14', 'CSH 16', 'CSH 25', 'Maldandi (M 35-1)', 'CSV 20', 'Parbhani Moti'],
    iconEmoji: '🌾'
  },
  {
    id: 'barley',
    name: 'Barley',
    scientificName: 'Hordeum vulgare',
    category: 'Cereal',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '60:30:20 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['RD 2552', 'BH 902', 'DWRB 123', 'Jyoti', 'K 551', 'Alfa 93'],
    iconEmoji: '🌾'
  },
  {
    id: 'ragi',
    name: 'Finger Millet (Ragi)',
    scientificName: 'Eleusine coracana',
    category: 'Cereal',
    recommendedPhRange: [5.0, 7.0],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '50:40:25 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['GPU 28', 'ML 365', 'PR 202', 'Indaf 9', 'KM 252', 'VL Mandua 352'],
    iconEmoji: '🌾'
  },

  // --- VEGETABLES & TUBERS ---
  {
    id: 'tomato',
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Year-round',
    standardNPKRatio: '150:100:120 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Abhinav', 'Arka Rakshak', 'Pusa Ruby', 'Himsona', 'US 440', 'Lakshmi', 'Ayushman', 'Rashmi', 'NS 501'],
    iconEmoji: '🍅'
  },
  {
    id: 'potato',
    name: 'Potato',
    scientificName: 'Solanum tuberosum',
    category: 'Vegetable',
    recommendedPhRange: [5.2, 6.4],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '180:80:150 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Kufri Jyoti', 'Kufri Pukhraj', 'Kufri Bahar', 'Kufri Chipsona', 'Lady Rosetta', 'Kufri Lauvkar', 'Kufri Sindhuri', 'Kufri Surya'],
    iconEmoji: '🥔'
  },
  {
    id: 'onion',
    name: 'Onion',
    scientificName: 'Allium cepa',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Rabi / Kharif',
    standardNPKRatio: '100:50:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Nasik Red', 'Bhima Super', 'Pusa Red', 'Agrifound Dark Red', 'Arka Kalyan', 'Bhima Kiran', 'Garwa', 'N-53'],
    iconEmoji: '🧅'
  },
  {
    id: 'chilli',
    name: 'Chilli (Hot Pepper)',
    scientificName: 'Capsicum annuum',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Year-round',
    standardNPKRatio: '120:60:60 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['G4 (Bhagirathi)', 'Pusa Jwala', 'Teja (S17)', 'Byadgi', 'Armoor', 'Sitara', 'Demon', 'US 341'],
    iconEmoji: '🌶️'
  },
  {
    id: 'garlic',
    name: 'Garlic',
    scientificName: 'Allium sativum',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 7.2],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '100:50:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Yamuna Safed (G-1)', 'G-282', 'Bhima Purima', 'Agrifound Parvati', 'Godavari', 'HG-1'],
    iconEmoji: '🧄'
  },
  {
    id: 'brinjal',
    name: 'Brinjal / Eggplant',
    scientificName: 'Solanum melongena',
    category: 'Vegetable',
    recommendedPhRange: [5.5, 6.8],
    typicalSeason: 'Year-round',
    standardNPKRatio: '100:50:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Purple Long', 'Pant Rituraj', 'Manjari Gota', 'Arka Anand', 'Navkiran', 'Pusa Uttam'],
    iconEmoji: '🍆'
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    scientificName: 'Brassica oleracea var. capitata',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 6.8],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '120:60:60 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Golden Acre', 'Pusa Mukta', 'Pride of India', 'Rare Ball', 'Saint', 'Green Express'],
    iconEmoji: '🥬'
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    scientificName: 'Brassica oleracea var. botrytis',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '150:80:80 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Snowball', 'Pusa Deepali', 'Girija', 'Swati', 'Basant', 'Madhuri'],
    iconEmoji: '🥦'
  },
  {
    id: 'okra',
    name: 'Okra / Ladyfinger',
    scientificName: 'Abelmoschus esculentus',
    category: 'Vegetable',
    recommendedPhRange: [6.0, 6.8],
    typicalSeason: 'Summer / Monsoon',
    standardNPKRatio: '100:50:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Sawani', 'Mahyco 10', 'Parbhani Kranti', 'Arka Anamika', 'Syngenta 152', 'Radhika'],
    iconEmoji: '🌱'
  },
  {
    id: 'ginger',
    name: 'Ginger',
    scientificName: 'Zingiber officinale',
    category: 'Spices & Plantation',
    recommendedPhRange: [5.5, 6.5],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '75:50:50 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Rio-de-Janeiro', 'Maran', 'Nadia', 'Varada', 'Mahim', 'Suprabha'],
    iconEmoji: '🫚'
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    scientificName: 'Curcuma longa',
    category: 'Spices & Plantation',
    recommendedPhRange: [5.5, 7.5],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '120:60:90 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Salem', 'Pragati', 'Rajendra Sonia', 'IISR Pratibha', 'Waigaon', 'Duggirala'],
    iconEmoji: '🌿'
  },

  // --- PULSES & LEGUMES ---
  {
    id: 'chickpea',
    name: 'Chickpea (Gram / Chana)',
    scientificName: 'Cicer arietinum',
    category: 'Pulse',
    recommendedPhRange: [6.0, 8.0],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '20:40:20 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa 362', 'JG 11', 'JAKI 9218', 'Vijay', 'KBD 3', 'RVG 202', 'Vishal (Kabuli)', 'Dollar Chana'],
    iconEmoji: '🫘'
  },
  {
    id: 'tur',
    name: 'Pigeon Pea (Tur / Arhar)',
    scientificName: 'Cajanus cajan',
    category: 'Pulse',
    recommendedPhRange: [6.5, 7.5],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '25:50:25 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['BDN 711', 'Maruti (ICP 8863)', 'Asha (ICPL 87119)', 'Pusa 992', 'BSMR 736', 'Bahar'],
    iconEmoji: '🫘'
  },
  {
    id: 'moong',
    name: 'Green Gram (Moong Dal)',
    scientificName: 'Vigna radiata',
    category: 'Pulse',
    recommendedPhRange: [6.2, 7.5],
    typicalSeason: 'Kharif / Zaid (Summer)',
    standardNPKRatio: '20:40:20 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Vishal', 'IPM 02-3', 'Samrat', 'SML 668', 'Meha', 'Virat', 'Shikha'],
    iconEmoji: '🫘'
  },
  {
    id: 'urad',
    name: 'Black Gram (Urad Dal)',
    scientificName: 'Vigna mungo',
    category: 'Pulse',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Kharif / Rabi',
    standardNPKRatio: '20:40:20 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['PU 31', 'Pant U-30', 'Uttara', 'Shekhar 2', 'VBN 8', 'Mash 114'],
    iconEmoji: '🫘'
  },
  {
    id: 'lentil',
    name: 'Lentil (Masoor)',
    scientificName: 'Lens culinaris',
    category: 'Pulse',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '20:40:20 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Ageti', 'L 4076', 'KLS 218', 'Mallika', 'HUL 57', 'DPL 62'],
    iconEmoji: '🫘'
  },

  // --- OILSEEDS ---
  {
    id: 'soybean',
    name: 'Soybean',
    scientificName: 'Glycine max',
    category: 'Oilseed',
    recommendedPhRange: [6.0, 7.2],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '30:80:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['JS 335', 'JS 9560', 'NRC 37', 'MACS 1407', 'RVS 2001-4', 'DS 228', 'KDS 726', 'Phule Sangam'],
    iconEmoji: '🫘'
  },
  {
    id: 'groundnut',
    name: 'Groundnut (Peanut)',
    scientificName: 'Arachis hypogaea',
    category: 'Oilseed',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '25:50:75 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['TG 37A', 'Kadiri 6', 'JL 24 (Phule Pragati)', 'TAG 24', 'GG 20', 'KDG 128', 'ICGV 91114', 'Girnar 4'],
    iconEmoji: '🥜'
  },
  {
    id: 'mustard',
    name: 'Mustard (Rapeseed)',
    scientificName: 'Brassica juncea',
    category: 'Oilseed',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '80:40:40 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Pusa Bold', 'Kranti', 'Pioneer 45S46', 'Varuna (T 59)', 'NRCHB 101', 'Giriraj (DRMRIJ 31)', 'PM 26'],
    iconEmoji: '🌼'
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    scientificName: 'Helianthus annuus',
    category: 'Oilseed',
    recommendedPhRange: [6.5, 8.0],
    typicalSeason: 'Year-round',
    standardNPKRatio: '60:90:30 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['KBSH 44', 'PAC 36', 'Sunbred 275', 'DRSH 1', 'DRSH 108', 'Modern'],
    iconEmoji: '🌻'
  },

  // --- COMMERCIAL / CASH & PLANTATION CROPS ---
  {
    id: 'cotton',
    name: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    category: 'Commercial / Cash',
    recommendedPhRange: [6.5, 8.0],
    typicalSeason: 'Kharif (Monsoon)',
    standardNPKRatio: '150:75:75 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Bt Cotton RCH-2', 'Bollgard II', 'MCU-5', 'Bunny Bt', 'Suraj', 'Ajit 155', 'Jaadoo', 'RCH 659'],
    iconEmoji: '🌱'
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    category: 'Commercial / Cash',
    recommendedPhRange: [6.5, 7.8],
    typicalSeason: 'Year-round',
    standardNPKRatio: '250:115:115 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Co 0238 (Karan 4)', 'Co 86032 (Nayana)', 'CoLk 94184', 'Co 0118', 'Co 15023', 'CoM 0265', 'VSI 08005'],
    iconEmoji: '🎋'
  },
  {
    id: 'tea',
    name: 'Tea',
    scientificName: 'Camellia sinensis',
    category: 'Commercial / Cash',
    recommendedPhRange: [4.5, 5.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '140:40:120 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['TV1', 'TV20', 'TV29', 'UPASI-9', 'B/5/63', 'Tukdah 78'],
    iconEmoji: '🍵'
  },
  {
    id: 'coffee',
    name: 'Coffee',
    scientificName: 'Coffea arabica / canephora',
    category: 'Commercial / Cash',
    recommendedPhRange: [5.5, 6.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '120:90:120 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Arabica S.795', 'Robusta CxR', 'SLN 9', 'Cauvery (Catimor)', 'Chandragiri'],
    iconEmoji: '☕'
  },

  // --- FRUITS & HORTICULTURE ---
  {
    id: 'banana',
    name: 'Banana',
    scientificName: 'Musa acuminata',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [6.0, 7.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '200:60:300 g/plant',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Grand Naine (G9)', 'Robusta', 'Dwarf Cavendish', 'Rasthali', 'Nendran', 'Red Banana', 'Poovan'],
    iconEmoji: '🍌'
  },
  {
    id: 'mango',
    name: 'Mango',
    scientificName: 'Mangifera indica',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [5.5, 7.5],
    typicalSeason: 'Perennial / Annual',
    standardNPKRatio: '500:250:500 g/tree/yr',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Alphonso (Hapus)', 'Kesar', 'Dasheri', 'Banganapalli', 'Langra', 'Totapuri', 'Amrapali', 'Chausa'],
    iconEmoji: '🥭'
  },
  {
    id: 'apple',
    name: 'Apple',
    scientificName: 'Malus domestica',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Rabi (Winter)',
    standardNPKRatio: '70:35:70 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Royal Delicious', 'Red Delicious', 'Gala', 'Fuji', 'Granny Smith', 'Honeycrisp', 'Golden Delicious'],
    iconEmoji: '🍎'
  },
  {
    id: 'citrus',
    name: 'Citrus (Orange / Lemon / Mosambi)',
    scientificName: 'Citrus reticulata / sinensis',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [5.5, 7.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '600:200:300 g/plant/yr',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Nagpur Mandarin', 'Mosambi (Sweet Lime)', 'Kagzi Lime', 'Kinnow', 'Eureka Lemon'],
    iconEmoji: '🍊'
  },
  {
    id: 'grapes',
    name: 'Grapes',
    scientificName: 'Vitis vinifera',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [6.5, 7.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '200:100:250 kg/ha',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Thompson Seedless', 'Sonaka', 'Sharad Seedless', 'Bangalore Blue', 'Crimson Seedless', 'Flame Seedless'],
    iconEmoji: '🍇'
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    scientificName: 'Punica granatum',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [6.5, 7.5],
    typicalSeason: 'Year-round',
    standardNPKRatio: '400:200:200 g/plant/yr',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Bhagwa (Sindhuri)', 'Ganesh', 'Arakta', 'Ruby', 'Mridula'],
    iconEmoji: '🍎'
  },
  {
    id: 'papaya',
    name: 'Papaya',
    scientificName: 'Carica papaya',
    category: 'Fruit & Horticulture',
    recommendedPhRange: [6.0, 7.0],
    typicalSeason: 'Year-round',
    standardNPKRatio: '250:250:500 g/plant/yr',
    growthStages: [
      'Basal / Pre-Planting',
      'Germination & Seedling',
      'Vegetative / Tillering',
      'Flowering & Bud Initiation',
      'Fruit / Grain Development',
      'Ripening & Maturity'
    ],
    popularVarieties: ['Taiwan 786 (Red Lady)', 'Pusa Delicious', 'Coorg Honey Dew', 'Arka Surya', 'Washington'],
    iconEmoji: '🍈'
  }
];

export const FERTILIZERS_CATALOG: FertilizerCatalogItem[] = [
  {
    id: 'npk_20_20_20',
    name: 'NPK 20-20-20 (Balanced Complete)',
    npkRatio: '20-20-20',
    category: 'Complex NPK',
    typicalDosage: '50 - 100 kg / acre',
    composition: '20% Total Nitrogen, 20% Available P2O5, 20% Soluble K2O',
    suitableCrops: ['Tomato', 'Potato', 'Cotton', 'Rice', 'Wheat', 'Maize', 'Vegetables'],
    suitableSoils: ['Alluvial', 'Loamy', 'Black Soil', 'Red Soil'],
    applicationMethod: 'Soil application at basal or side-dressing, fertigation through drip lines.',
    precautions: 'Avoid applying during heavy rainfall. Store in a dry, cool place away from direct moisture.',
    description: 'A 100% water-soluble high-grade multi-nutrient fertilizer providing equal proportions of Nitrogen, Phosphorus, and Potassium for rapid uptake and root-to-shoot vigor.',
    imageUrl: '/fertilizers/npk.jpg',
    iconEmoji: '🧪'
  },
  {
    id: 'urea_46_0_0',
    name: 'Urea (Prilled / Granular 46% N)',
    npkRatio: '46-0-0',
    category: 'Nitrogenous',
    typicalDosage: '40 - 90 kg / acre (in 2-3 split doses)',
    composition: '46% Total Nitrogen (Amide form)',
    suitableCrops: ['Rice', 'Wheat', 'Maize', 'Sugarcane', 'Cotton'],
    suitableSoils: ['Alluvial', 'Black Soil', 'Sandy Loam'],
    applicationMethod: 'Top dressing during active vegetative tillering and branching stages.',
    precautions: 'Do not apply when leaves are wet. Incorporate into moist soil to minimize ammonia volatilization loss.',
    description: 'The highest nitrogen-content solid fertilizer. Ideal for driving vigorous vegetative leaf growth, chlorophyll formation, and canopy development.',
    imageUrl: '/fertilizers/urea.jpg',
    iconEmoji: '⚪'
  },
  {
    id: 'dap_18_46_0',
    name: 'DAP (Di-Ammonium Phosphate)',
    npkRatio: '18-46-0',
    category: 'Phosphatic',
    typicalDosage: '50 - 80 kg / acre',
    composition: '18% Ammoniacal Nitrogen, 46% Available Phosphate (P2O5)',
    suitableCrops: ['Wheat', 'Rice', 'Chickpea', 'Soybean', 'Mustard', 'Maize'],
    suitableSoils: ['Loamy', 'Alluvial', 'Red Soil', 'Black Soil'],
    applicationMethod: 'Basal placement at the time of sowing/planting near seed root zone (3-5 cm depth).',
    precautions: 'Do not place directly in contact with germinating seeds without a soil barrier.',
    description: 'Premium source of readily available phosphorus for rapid root anchoring, early seedling vigor, and strong stem establishment.',
    imageUrl: '/fertilizers/dap.jpg',
    iconEmoji: '🟤'
  },
  {
    id: 'mop_0_0_60',
    name: 'MOP (Muriate of Potash / Potassium Chloride)',
    npkRatio: '0-0-60',
    category: 'Potassic',
    typicalDosage: '30 - 60 kg / acre',
    composition: '60% Potash (K2O as Potassium Chloride)',
    suitableCrops: ['Rice', 'Sugarcane', 'Cotton', 'Maize', 'Wheat'],
    suitableSoils: ['Alluvial', 'Laterite', 'Red Soil', 'Sandy Loam'],
    applicationMethod: 'Basal application or top dressing before flowering / grain filling.',
    precautions: 'Not recommended for chloride-sensitive crops like Tobacco or high-salinity soils (use SOP instead).',
    description: 'Vital for water-use efficiency, stomatal regulation, disease resistance, lodging prevention, and uniform grain filling.',
    imageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80',
    iconEmoji: '🔴'
  },
  {
    id: 'npk_10_26_26',
    name: 'NPK 10-26-26 (High PK Complex)',
    npkRatio: '10-26-26',
    category: 'Complex NPK',
    typicalDosage: '60 - 90 kg / acre',
    composition: '10% Ammoniacal Nitrogen, 26% Available Phosphate, 26% Water-soluble Potash',
    suitableCrops: ['Sugarcane', 'Potato', 'Onion', 'Cotton', 'Groundnut', 'Soybean'],
    suitableSoils: ['Alluvial', 'Black Soil', 'Clay Loam'],
    applicationMethod: 'Basal placement at planting and root development phase.',
    precautions: 'Keep sealed; hygroscopic granules can cake if exposed to prolonged humidity.',
    description: 'Formulated for crops with high phosphorus and potassium demands (tubers, bulbs, and oilseeds) for starch accumulation and bulb sizing.',
    imageUrl: '/fertilizers/npk.jpg',
    iconEmoji: '🌿'
  },
  {
    id: 'ssp_0_16_0',
    name: 'SSP (Single Super Phosphate with Sulfur & Calcium)',
    npkRatio: '0-16-0 + 11% S + 19% Ca',
    category: 'Phosphatic',
    typicalDosage: '80 - 120 kg / acre',
    composition: '16% Water Soluble P2O5, 11% Available Sulfur, 19% Calcium',
    suitableCrops: ['Mustard', 'Groundnut', 'Soybean', 'Chickpea', 'Pulses'],
    suitableSoils: ['Sulfur-deficient soils', 'Sandy Loam', 'Laterite'],
    applicationMethod: 'Basal placement at final land preparation.',
    precautions: 'Apply 7-10 days before sowing in moist seedbeds for optimal mineralization.',
    description: 'Essential for oilseeds and leguminous pulses, supplying both phosphorus and critical sulfur for oil synthesis and protein nodules.',
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb22509?auto=format&fit=crop&w=800&q=80',
    iconEmoji: '🌾'
  },
  {
    id: 'zinc_sulphate_33',
    name: 'Zinc Sulphate Monohydrate (Zn 33%)',
    npkRatio: 'Micronutrient: 33% Zn + 15% S',
    category: 'Micronutrient',
    typicalDosage: '5 - 10 kg / acre (Soil) or 1-2 g/L (Foliar spray)',
    composition: '33% Zinc (Zn), 15% Sulfur (S)',
    suitableCrops: ['Rice (Khaira disease prevention)', 'Wheat', 'Maize', 'Tomato', 'Citrus'],
    suitableSoils: ['Alkaline soils (pH > 7.5)', 'Intensively cropped alluvial soils'],
    applicationMethod: 'Soil broadcast at land prep or foliar spray 20-30 days after transplanting.',
    precautions: 'Do not mix directly with phosphatic fertilizers in the same tank (causes insoluble zinc phosphate precipitation).',
    description: 'Crucial for enzyme activation, auxin synthesis, internode elongation, and curing widespread Zinc chlorosis in calcareous soils.',
    imageUrl: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=800&q=80',
    iconEmoji: '💧'
  },
  {
    id: 'organic_vermicompost',
    name: 'Enriched Vermicompost & Humic Bio-Manure',
    npkRatio: '2-1-1 + 15% Organic Carbon',
    category: 'Organic / Bio',
    typicalDosage: '500 - 1000 kg / acre',
    composition: '1.5-2.2% N, 1.0% P2O5, 1.2% K2O, Beneficial Microbes & Humic Acid',
    suitableCrops: ['All Crops', 'Vegetables', 'Fruits', 'Organic Farming'],
    suitableSoils: ['All Soil Types, especially degraded or sandy soils'],
    applicationMethod: 'Incorporated into soil during primary tillage.',
    precautions: 'Ensure proper moisture retention; avoid leaving exposed to direct blazing sun on surface.',
    description: 'Improves soil cation exchange capacity (CEC), enhances water holding capacity, and restores native soil microbiome biodiversity.',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    iconEmoji: '🌱'
  }
];

export const INITIAL_FARMS: Farm[] = [
  {
    id: 'farm-1',
    name: 'Green Valley Plot A',
    location: 'Ludhiana, Punjab',
    area: 4.5,
    areaUnit: 'Acres',
    soilType: 'Alluvial Soil',
    irrigationType: 'Sprinkler System',
    currentCrop: 'Wheat',
    lastRecommendationDate: '2026-08-10',
    createdAt: '2026-06-15'
  },
  {
    id: 'farm-2',
    name: 'Sunrise Organic Acreage',
    location: 'Nashik, Maharashtra',
    area: 2.0,
    areaUnit: 'Acres',
    soilType: 'Black Soil (Regur)',
    irrigationType: 'Drip Irrigation',
    currentCrop: 'Tomato',
    lastRecommendationDate: '2026-08-12',
    createdAt: '2026-07-01'
  },
  {
    id: 'farm-3',
    name: 'Krishna River Basin Field',
    location: 'Guntur, Andhra Pradesh',
    area: 6.0,
    areaUnit: 'Acres',
    soilType: 'Red & Yellow Soil',
    irrigationType: 'Flood / Furrow Irrigation',
    currentCrop: 'Cotton',
    lastRecommendationDate: '2026-08-05',
    createdAt: '2026-05-20'
  }
];

export const SAMPLE_FORECAST: WeatherForecastDay[] = [
  {
    date: '2026-08-14',
    dayName: 'Today',
    tempMax: 31,
    tempMin: 23,
    humidity: 62,
    rainProb: 15,
    windSpeed: 8,
    condition: 'Partly Sunny & Mild',
    windowStatus: 'Suitable'
  },
  {
    date: '2026-08-15',
    dayName: 'Tomorrow',
    tempMax: 32,
    tempMin: 24,
    humidity: 58,
    rainProb: 10,
    windSpeed: 10,
    condition: 'Clear Sky & Calm',
    windowStatus: 'Suitable'
  },
  {
    date: '2026-08-16',
    dayName: 'Day 3 (Sun)',
    tempMax: 29,
    tempMin: 22,
    humidity: 85,
    rainProb: 75,
    windSpeed: 24,
    condition: 'Rain Expected & Gusty',
    windowStatus: 'Rain Expected'
  },
  {
    date: '2026-08-17',
    dayName: 'Day 4 (Mon)',
    tempMax: 28,
    tempMin: 21,
    humidity: 78,
    rainProb: 40,
    windSpeed: 16,
    condition: 'Scattered Showers',
    windowStatus: 'Rain Expected'
  },
  {
    date: '2026-08-18',
    dayName: 'Day 5 (Tue)',
    tempMax: 30,
    tempMin: 22,
    humidity: 60,
    rainProb: 20,
    windSpeed: 12,
    condition: 'Partly Cloudy',
    windowStatus: 'Suitable'
  }
];

export const INITIAL_RECOMMENDATIONS: Recommendation[] = [
  {
    id: 'rec-001',
    farmId: 'farm-2',
    farmName: 'Sunrise Organic Acreage',
    location: 'Nashik, Maharashtra',
    farmArea: 2.5,
    areaUnit: 'Acres',
    crop: 'Tomato',
    cropVariety: 'Abhinav Hybrid',
    growthStage: 'Vegetative / Tillering',
    soilType: 'Black Soil (Regur)',
    irrigationType: 'Drip Irrigation',
    soilData: {
      ph: 6.8,
      nitrogen: 185, // Low (Target 280-450)
      phosphorus: 18, // Medium (Target 15-25)
      potassium: 110, // Low (Target 150-280)
      organicCarbon: 0.52,
      moisture: 24,
      zinc: 0.65,
      iron: 4.1
    },
    nutrientAnalysis: {
      nitrogen: {
        current: 185,
        targetMin: 280,
        targetMax: 450,
        unit: 'kg/ha',
        status: 'Low',
        impactDescription: 'Insufficient vegetative branching and delayed canopy leaf emergence.'
      },
      phosphorus: {
        current: 18,
        targetMin: 15,
        targetMax: 25,
        unit: 'kg/ha',
        status: 'Medium',
        impactDescription: 'Adequate for basal root network; maintenance dose recommended.'
      },
      potassium: {
        current: 110,
        targetMin: 150,
        targetMax: 280,
        unit: 'kg/ha',
        status: 'Low',
        impactDescription: 'Deficit will reduce fruit cuticle firmness, size, and shelf life.'
      },
      ph: {
        current: 6.8,
        targetMin: 6.0,
        targetMax: 7.2,
        status: 'Optimal',
        impactDescription: 'Soil pH is in the prime agronomic zone for maximum nutrient uptake.'
      },
      organicCarbon: {
        current: 0.52,
        status: 'Medium'
      },
      micronutrients: {
        zincStatus: 'Deficient',
        ironStatus: 'Adequate',
        sulfurStatus: 'Adequate'
      }
    },
    recommendedFertilizer: {
      name: 'NPK 20-20-20 Water Soluble Complex',
      npkComposition: '20 - 20 - 20',
      recommendedQuantityPerUnit: 80,
      unit: 'kg/acre',
      totalQuantity: 200,
      totalUnit: 'kg',
      applicationMethod: 'Drip Fertigation (Split into 3 weekly cycles)',
      applicationStage: 'Vegetative / Tillering',
      costEstimate: '$85 - $110 Total'
    },
    supplementaryFertilizers: [
      {
        name: 'Zinc Sulphate Monohydrate (Zn 33%)',
        npkComposition: '33% Zn + 15% S',
        quantity: '5 kg / acre (12.5 kg total)',
        stage: 'Early Vegetative',
        reason: 'Soil test indicates low Zinc (0.65 ppm); prevents apical leaf clustering.',
        applicationMethod: 'Foliar spray at 1.5 g/L with non-ionic surfactant.'
      },
      {
        name: 'Potassium Nitrate (13-0-45)',
        npkComposition: '13-0-45',
        quantity: '25 kg / acre (62.5 kg total)',
        stage: 'Fruit / Grain Development',
        reason: 'Boosts tomato fruit weight, sugar brix level, and prevents blossom end rot.',
        applicationMethod: 'Drip fertigation during fruit enlargement.'
      }
    ],
    whyRecommended: [
      'Nitrogen level (185 kg/ha) is 34% below optimal baseline for hybrid tomatoes at vegetative stage.',
      'Potassium (110 kg/ha) requires urgent replenishment to support high fruit load and disease resilience.',
      'Soil pH (6.8) is optimal, ensuring >92% nutrient uptake efficiency without liming additives.',
      'Drip irrigation enables split water-soluble fertigation, preventing leaching losses.',
      'Low zinc (0.65 ppm) addressed with targeted micronutrient supplementation.'
    ],
    detailedAgronomicAnalysis: 'Based on your soil test parameters, your Black Soil has good cation retention capacity but has experienced nitrogen and potash depletion from preceding intensive cultivation. At the active vegetative and branching stage, tomato plants experience peak uptake velocity. Supplying NPK 20-20-20 via drip fertigation ensures uniform nutrient concentration in the active root bulb.',
    confidenceScore: 89,
    confidenceReasoning: 'High confidence based on verified complete soil test report (NPK + pH + Micronutrients) and precise crop hybrid selection with drip irrigation parameters.',
    isLowConfidence: false,
    weather: {
      temperature: 31,
      humidity: 62,
      rainfallProbability: 15,
      windSpeed: 8,
      condition: 'Partly Sunny & Mild',
      windowStatus: 'Suitable',
      windowAdvice: 'Ideal conditions for fertigation and basal application over the next 48 hours.'
    },
    weatherForecast: SAMPLE_FORECAST,
    applicationSchedule: [
      {
        step: 1,
        title: 'Initial Vegetative Boost',
        stage: 'Current Stage (Vegetative)',
        timing: 'Immediate (Today - Day 2)',
        fertilizerName: 'NPK 20-20-20',
        quantity: '70 kg (35 kg/acre)',
        instructions: 'Apply via drip fertigation early morning (6:00 AM - 9:00 AM) in 2 split runs with 3 days interval.',
        suitableStatus: 'Optimal'
      },
      {
        step: 2,
        title: 'Micronutrient Foliar Correction',
        stage: 'Flowering & Bud Initiation',
        timing: 'Day 10 - Day 14',
        fertilizerName: 'Zinc Sulphate (33%)',
        quantity: '12.5 kg total (1.5 g / Liter spray)',
        instructions: 'Spray during cool evening hours on both upper and lower leaf surfaces.',
        suitableStatus: 'Optimal'
      },
      {
        step: 3,
        title: 'Fruit Filling & Quality Stage',
        stage: 'Fruit / Grain Development',
        timing: 'Day 25 - Day 35',
        fertilizerName: 'NPK 20-20-20 + Potassium Nitrate',
        quantity: '130 kg NPK + 62.5 kg KNO3',
        instructions: 'Fertigate in 3 weekly installments alongside regular drip irrigation schedule.',
        suitableStatus: 'Optimal'
      }
    ],
    expertReviewStatus: 'Expert Approved',
    expertNotes: 'Agronomic plan verified. Dosages are well aligned with regional ICAR tomato package of practices.',
    expertReviewerName: 'Dr. Ramesh Sharma (Senior Soil Scientist)',
    expertReviewedAt: '2026-08-13',
    createdAt: '2026-08-12'
  }
];
