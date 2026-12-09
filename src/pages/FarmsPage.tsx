import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Farm, SoilType, IrrigationType, CropCatalogItem } from '../types';
import { api } from '../services/api';
import { CropSearchCombobox } from '../components/common/CropSearchCombobox';
import { 
  Tractor, 
  Plus, 
  MapPin, 
  Maximize2, 
  Sprout, 
  Calendar, 
  Sparkles, 
  Trash2, 
  Edit3, 
  X, 
  Check, 
  Droplets,
  AlertCircle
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

export const FarmsPage: React.FC = () => {
  const navigate = useNavigate();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [cropsList, setCropsList] = useState<CropCatalogItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    area: 2.5,
    areaUnit: 'Acres' as 'Acres' | 'Hectares' | 'Bigha' | 'Guntha',
    soilType: 'Alluvial Soil' as SoilType,
    irrigationType: 'Drip Irrigation' as IrrigationType,
    currentCrop: 'Wheat'
  });

  const loadData = async () => {
    const [farmsData, cropsData] = await Promise.all([api.getFarms(), api.getCrops()]);
    setFarms(farmsData);
    setCropsList(cropsData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingFarm(null);
    setFormData({
      name: '',
      location: '',
      area: 2.5,
      areaUnit: 'Acres',
      soilType: 'Alluvial Soil',
      irrigationType: 'Drip Irrigation',
      currentCrop: 'Rice'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (farm: Farm) => {
    setEditingFarm(farm);
    setFormData({
      name: farm.name,
      location: farm.location,
      area: farm.area,
      areaUnit: farm.areaUnit,
      soilType: farm.soilType,
      irrigationType: farm.irrigationType,
      currentCrop: farm.currentCrop || 'Wheat'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingFarm) {
      // update farm locally
      const updated = farms.map(f => f.id === editingFarm.id ? {
        ...f,
        ...formData
      } : f);
      setFarms(updated);
      localStorage.setItem('agri_farms', JSON.stringify(updated));
    } else {
      const created = await api.createFarm(formData);
      setFarms(prev => [created, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this farm profile?')) {
      await api.deleteFarm(id);
      setFarms(prev => prev.filter(f => f.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200 mb-2">
              <Tractor className="w-3.5 h-3.5" />
              <span>Farm Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">
              My Farm Parcels ({farms.length})
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Add and manage your agricultural acreage, soil classifications, and crop cycles.
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Farm</span>
          </button>
        </div>

        {/* Farm Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.map((farm) => (
            <div
              key={farm.id}
              className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <Tractor className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-stone-900 leading-tight">{farm.name}</h3>
                      <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-stone-400" />
                        <span>{farm.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(farm)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
                      title="Edit Farm"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(farm.id)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete Farm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Badges Grid */}
                <div className="grid grid-cols-2 gap-2 my-4">
                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-[10px] text-stone-400 font-semibold block uppercase">Acreage</span>
                    <span className="text-xs font-bold text-stone-900">{farm.area} {farm.areaUnit}</span>
                  </div>

                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-[10px] text-stone-400 font-semibold block uppercase">Active Crop</span>
                    <span className="text-xs font-bold text-emerald-700 truncate block">🌾 {farm.currentCrop || 'Unset'}</span>
                  </div>

                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-[10px] text-stone-400 font-semibold block uppercase">Soil Type</span>
                    <span className="text-xs font-bold text-stone-900 truncate block">{farm.soilType}</span>
                  </div>

                  <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100">
                    <span className="text-[10px] text-stone-400 font-semibold block uppercase">Irrigation</span>
                    <span className="text-xs font-bold text-stone-900 truncate block">{farm.irrigationType}</span>
                  </div>
                </div>

                {/* Last Rec Date */}
                <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-stone-400" />
                    <span>Last Rec: {farm.lastRecommendationDate || 'Never generated'}</span>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-5 pt-3 border-t border-stone-100">
                <Link
                  to={`/recommendation?farmId=${farm.id}`}
                  className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Get Recommendation for this Farm</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* ADD / EDIT MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-stone-200 animate-in fade-in-50">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-stone-100">
                <h3 className="text-lg font-bold text-stone-900">
                  {editingFarm ? 'Edit Farm Profile' : 'Add New Farm Parcel'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Farm Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sunny Ridge East"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Location / Village / County</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Ludhiana District, Punjab"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Area Size *</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: parseFloat(e.target.value) || 1 })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Unit</label>
                    <select
                      value={formData.areaUnit}
                      onChange={(e) => setFormData({ ...formData, areaUnit: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="Acres">Acres</option>
                      <option value="Hectares">Hectares</option>
                      <option value="Bigha">Bigha</option>
                      <option value="Guntha">Guntha</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Soil Classification</label>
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

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Irrigation System</label>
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

                <div>
                  <CropSearchCombobox
                    crops={cropsList}
                    selectedCrop={formData.currentCrop}
                    onSelectCrop={(cropName) => setFormData({ ...formData, currentCrop: cropName })}
                    label="Current Active Crop"
                    required={false}
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-xs font-bold hover:bg-stone-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingFarm ? 'Save Changes' : 'Create Farm'}</span>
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
