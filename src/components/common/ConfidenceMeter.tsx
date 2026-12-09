import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

interface ConfidenceMeterProps {
  score: number; // 0 to 100
  reasoning?: string;
  isLowConfidence?: boolean;
  warningText?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ConfidenceMeter: React.FC<ConfidenceMeterProps> = ({
  score,
  reasoning,
  isLowConfidence = false,
  warningText,
  size = 'md'
}) => {
  // SVG circle calculation
  const radius = size === 'lg' ? 44 : size === 'md' ? 36 : 28;
  const strokeWidth = size === 'lg' ? 8 : 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let strokeColor = '#10b981'; // emerald-500
  let badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-200';
  let statusLabel = 'High Confidence';

  if (score < 65 || isLowConfidence) {
    strokeColor = '#f59e0b'; // amber-500
    badgeColor = 'bg-amber-50 text-amber-800 border-amber-200';
    statusLabel = 'Low Confidence Model';
  } else if (score < 80) {
    strokeColor = '#3b82f6'; // blue-500
    badgeColor = 'bg-blue-50 text-blue-800 border-blue-200';
    statusLabel = 'Standard Confidence';
  }

  const dim = radius * 2 + strokeWidth * 2;

  return (
    <div id="confidence-meter-container" className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-stone-900">Recommendation Confidence</h4>
            <p className="text-xs text-stone-500">Real calibrated agronomic model metric</p>
          </div>
        </div>
        <span className={`text-xs px-2.5 py-1 font-medium rounded-full border ${badgeColor}`}>
          {statusLabel}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5 pt-2">
        <div className="relative flex items-center justify-center shrink-0">
          <svg width={dim} height={dim} className="-rotate-90">
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={radius}
              stroke="#e7e5e4"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            <circle
              cx={dim / 2}
              cy={dim / 2}
              r={radius}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-stone-900 leading-none">{score}%</span>
            <span className="text-[10px] uppercase font-semibold text-stone-500 mt-0.5">Reliability</span>
          </div>
        </div>

        <div className="flex-1 text-left space-y-2">
          <p className="text-xs text-stone-600 leading-relaxed">
            {reasoning || 'Confidence score calculated from soil test completeness, crop stage alignment, and agricultural database calibration.'}
          </p>

          {isLowConfidence && (
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <strong className="font-semibold block">Low Confidence Recommendation</strong>
                <span>{warningText || 'Additional soil laboratory data or agricultural expert review is recommended before applying.'}</span>
              </div>
            </div>
          )}

          {!isLowConfidence && (
            <div className="flex items-center gap-1.5 text-xs text-stone-500">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Calibrated against verified regional crop response baselines.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
