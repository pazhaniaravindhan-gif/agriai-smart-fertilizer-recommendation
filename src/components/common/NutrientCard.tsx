import React from 'react';
import { NutrientStatus } from '../../types';
import { Leaf, Flame, Sparkles, Activity } from 'lucide-react';

interface NutrientCardProps {
  name: 'Nitrogen' | 'Phosphorus' | 'Potassium' | 'Soil pH';
  symbol: string;
  data: NutrientStatus | {
    current: number;
    targetMin: number;
    targetMax: number;
    status: string;
    impactDescription: string;
    unit?: string;
  };
}

export const NutrientCard: React.FC<NutrientCardProps> = ({ name, symbol, data }) => {
  const current = data.current;
  const targetMin = data.targetMin;
  const targetMax = data.targetMax;
  const unit = (data as any).unit || (name === 'Soil pH' ? 'pH' : 'kg/ha');
  const status = data.status;

  // Calculate gauge percentage
  // max visual is 1.6x targetMax
  const maxScale = targetMax * 1.5 || 10;
  const percentage = Math.min(100, Math.max(5, (current / maxScale) * 100));
  const minTargetPercent = (targetMin / maxScale) * 100;
  const maxTargetPercent = (targetMax / maxScale) * 100;

  let statusBadgeStyle = 'bg-stone-100 text-stone-700 border-stone-200';
  let barColor = 'bg-emerald-500';

  if (status === 'Low' || status === 'Acidic') {
    statusBadgeStyle = 'bg-amber-50 text-amber-800 border-amber-200';
    barColor = 'bg-amber-500';
  } else if (status === 'Medium') {
    statusBadgeStyle = 'bg-blue-50 text-blue-800 border-blue-200';
    barColor = 'bg-blue-500';
  } else if (status === 'Optimal') {
    statusBadgeStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    barColor = 'bg-emerald-500';
  } else if (status === 'High' || status === 'Alkaline' || status === 'Excessive') {
    statusBadgeStyle = 'bg-purple-50 text-purple-800 border-purple-200';
    barColor = 'bg-purple-500';
  }

  const getIcon = () => {
    switch (name) {
      case 'Nitrogen':
        return <Leaf className="w-4 h-4 text-emerald-600" />;
      case 'Phosphorus':
        return <Flame className="w-4 h-4 text-amber-600" />;
      case 'Potassium':
        return <Sparkles className="w-4 h-4 text-indigo-600" />;
      case 'Soil pH':
      default:
        return <Activity className="w-4 h-4 text-cyan-600" />;
    }
  };

  return (
    <div id={`nutrient-card-${symbol.toLowerCase()}`} className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-stone-100 flex items-center justify-center font-bold text-stone-700 text-xs">
              {symbol}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-stone-400">{getIcon()}</span>
                <h4 className="text-sm font-bold text-stone-900">{name}</h4>
              </div>
              <p className="text-[11px] text-stone-500">
                Target: {targetMin} - {targetMax} {unit}
              </p>
            </div>
          </div>
          <span className={`text-xs px-2.5 py-0.5 font-semibold rounded-full border ${statusBadgeStyle}`}>
            {status}
          </span>
        </div>

        {/* Current Value Display */}
        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">{current}</span>
          <span className="text-xs font-semibold text-stone-500">{unit}</span>
        </div>

        {/* Visual Progress Gauge */}
        <div className="mt-3">
          <div className="relative w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
            {/* Target zone highlighted in light green */}
            <div
              className="absolute top-0 bottom-0 bg-emerald-100/90 z-0"
              style={{ left: `${minTargetPercent}%`, width: `${maxTargetPercent - minTargetPercent}%` }}
              title="Target Range"
            />
            {/* Current level bar */}
            <div
              className={`h-full ${barColor} rounded-full transition-all duration-700 ease-out relative z-10`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-stone-400 mt-1 font-medium">
            <span>Low (0)</span>
            <span className="text-emerald-700 font-semibold">Target ({targetMin}-{targetMax})</span>
            <span>High ({Math.round(maxScale)})</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100">
        <p className="text-xs text-stone-600 leading-relaxed line-clamp-2" title={data.impactDescription}>
          {data.impactDescription}
        </p>
      </div>
    </div>
  );
};
