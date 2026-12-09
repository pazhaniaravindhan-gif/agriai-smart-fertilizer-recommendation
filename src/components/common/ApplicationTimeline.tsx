import React from 'react';
import { ApplicationScheduleStep } from '../../types';
import { Calendar, CheckCircle2, Sprout, Clock } from 'lucide-react';

interface ApplicationTimelineProps {
  schedule: ApplicationScheduleStep[];
}

export const ApplicationTimeline: React.FC<ApplicationTimelineProps> = ({ schedule }) => {
  return (
    <div id="application-schedule-timeline" className="space-y-4">
      <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-200 ml-3 space-y-6">
        {schedule.map((step, idx) => (
          <div key={idx} className="relative group">
            {/* Circle Node */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-emerald-600 border-4 border-white flex items-center justify-center text-white text-[10px] font-bold shadow-xs">
              {step.step || idx + 1}
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-xs hover:border-emerald-300 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2 pb-2 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-600" />
                  <h4 className="text-sm font-bold text-stone-900">{step.title}</h4>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                  <Clock className="w-3 h-3" />
                  <span>{step.timing}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-2.5">
                <div className="bg-stone-50 rounded-xl p-2.5 border border-stone-100">
                  <span className="text-[11px] text-stone-500 block font-medium">Nutrient Product</span>
                  <span className="text-xs font-bold text-stone-900">{step.fertilizerName}</span>
                </div>
                <div className="bg-stone-50 rounded-xl p-2.5 border border-stone-100">
                  <span className="text-[11px] text-stone-500 block font-medium">Dose Amount</span>
                  <span className="text-xs font-bold text-emerald-700">{step.quantity}</span>
                </div>
              </div>

              <p className="text-xs text-stone-600 leading-relaxed mt-2">
                <strong className="text-stone-700 font-semibold">Instructions: </strong>
                {step.instructions}
              </p>

              {step.weatherNote && (
                <div className="mt-2 text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                  <strong className="font-semibold">Weather Advisory: </strong>{step.weatherNote}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
