import React from 'react';
import { WeatherCondition, WeatherForecastDay } from '../../types';
import { CloudRain, Sun, Wind, Droplets, Thermometer, AlertCircle, CheckCircle, Calendar } from 'lucide-react';

interface WeatherWidgetProps {
  weather: WeatherCondition;
  forecast?: WeatherForecastDay[];
  farmLocation?: string;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({
  weather,
  forecast = [],
  farmLocation = 'Field Weather'
}) => {
  const isSuitable = weather.windowStatus === 'Suitable';

  return (
    <div id="weather-widget" className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
            <Sun className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-stone-900">Farm Weather & Application Timing</h4>
            <p className="text-xs text-stone-500">{farmLocation} • Real-time Agronomic Forecast</p>
          </div>
        </div>

        {/* Application Window Status */}
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
          isSuitable ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
        }`}>
          {isSuitable ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <AlertCircle className="w-3.5 h-3.5 text-amber-600" />}
          <span>Fertilizer Window: {weather.windowStatus}</span>
        </div>
      </div>

      {/* Current Weather Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
            <Thermometer className="w-3.5 h-3.5 text-rose-500" />
            <span>Temperature</span>
          </div>
          <p className="text-lg font-bold text-stone-900">{weather.temperature}°C</p>
          <span className="text-[11px] text-stone-500">{weather.condition}</span>
        </div>

        <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
            <Droplets className="w-3.5 h-3.5 text-cyan-500" />
            <span>Air Humidity</span>
          </div>
          <p className="text-lg font-bold text-stone-900">{weather.humidity}%</p>
          <span className="text-[11px] text-stone-500">Soil Evaporation: Normal</span>
        </div>

        <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
            <CloudRain className="w-3.5 h-3.5 text-blue-500" />
            <span>Rain Probability</span>
          </div>
          <p className="text-lg font-bold text-stone-900">{weather.rainfallProbability}%</p>
          <span className="text-[11px] text-stone-500">{weather.rainfallProbability > 40 ? 'Risk of leaching' : 'Low rain risk'}</span>
        </div>

        <div className="bg-stone-50 rounded-xl p-3 border border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
            <Wind className="w-3.5 h-3.5 text-teal-500" />
            <span>Wind Speed</span>
          </div>
          <p className="text-lg font-bold text-stone-900">{weather.windSpeed} km/h</p>
          <span className="text-[11px] text-stone-500">{weather.windSpeed > 20 ? 'High spray drift' : 'Calm spray window'}</span>
        </div>
      </div>

      {/* Advisory Text */}
      <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-xs text-emerald-950 flex items-start gap-2 mb-4">
        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Weather Window Advisory: </span>
          <span>{weather.windowAdvice || 'Suitable application window active. Minimal surface runoff risk.'}</span>
        </div>
      </div>

      {/* 5-Day Application Window Timeline */}
      {forecast.length > 0 && (
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 mb-2.5">
            <Calendar className="w-3.5 h-3.5 text-stone-500" />
            <span>5-Day Fertilizer Application Window</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {forecast.map((day, idx) => {
              const suitable = day.windowStatus === 'Suitable';
              return (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    suitable
                      ? 'bg-emerald-50/50 border-emerald-200/80 text-emerald-950'
                      : 'bg-amber-50/50 border-amber-200/80 text-amber-950'
                  }`}
                >
                  <p className="text-xs font-bold text-stone-900">{day.dayName}</p>
                  <p className="text-[11px] text-stone-500 mb-1.5">{day.tempMax}° / {day.tempMin}°</p>
                  <span
                    className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      suitable
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {day.windowStatus}
                  </span>
                  <div className="flex items-center justify-center gap-1 text-[10px] text-stone-600 mt-1.5">
                    <CloudRain className="w-3 h-3 text-blue-500" />
                    <span>{day.rainProb}% Rain</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
