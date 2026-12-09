import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldAlert, Heart, Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="bg-stone-900 text-stone-300 pt-14 pb-10 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Disclaimer Banner */}
        <div className="bg-stone-800/80 rounded-2xl p-5 border border-stone-700/80 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-0.5">AI-Powered Agronomic Decision Support</h4>
              <p className="text-xs text-stone-400 leading-relaxed max-w-3xl">
                Recommendations depend on the quality and completeness of the information provided and should be considered together with local agricultural guidance, extension officer advice, and actual on-field soil and weather conditions.
              </p>
            </div>
          </div>
          <Link
            to="/recommendation"
            className="shrink-0 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
          >
            Try AI Recommendation
          </Link>
        </div>

        {/* Footer 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight font-['Outfit',sans-serif]">AgriAI</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Empowering farmers and agronomists with explainable, data-driven fertilizer guidance. Built for sustainable soil health, cost reduction, and optimized crop yields.
            </p>
            <div className="flex items-center gap-3 text-stone-400 text-xs">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-emerald-400" /> Agro-Tech Center</span>
              <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-emerald-400" /> Multi-Region Support</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-stone-200">Platform</h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/recommendation" className="hover:text-emerald-400 transition-colors">Get Recommendation</Link></li>
              <li><Link to="/dashboard" className="hover:text-emerald-400 transition-colors">Farmer Dashboard</Link></li>
              <li><Link to="/farms" className="hover:text-emerald-400 transition-colors">My Farms Manager</Link></li>
              <li><Link to="/fertilizers" className="hover:text-emerald-400 transition-colors">Fertilizer Library</Link></li>
              <li><Link to="/history" className="hover:text-emerald-400 transition-colors">Saved Recommendations</Link></li>
            </ul>
          </div>

          {/* Expert & Governance */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-stone-200">Agronomy & Tech</h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/expert/reviews" className="hover:text-emerald-400 transition-colors">Expert Review Portal</Link></li>
              <li><Link to="/admin" className="hover:text-emerald-400 transition-colors">Model Calibration</Link></li>
              <li><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How Agronomy AI Works</a></li>
              <li><a href="#why-agriai" className="hover:text-emerald-400 transition-colors">Explainable AI Framework</a></li>
              <li><Link to="/profile" className="hover:text-emerald-400 transition-colors">Language & Settings</Link></li>
            </ul>
          </div>

          {/* Legal & Auth */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-stone-200">Account & Trust</h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Farmer Login</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Register Account</Link></li>
              <li><span className="cursor-pointer hover:text-emerald-400">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-emerald-400">Terms of Service</span></li>
              <li><span className="cursor-pointer hover:text-emerald-400">FAQ & Soil Testing Help</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} AgriAI Technologies. Modern Smart Fertilizer Recommendation Platform.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400">
              <Sprout className="w-3.5 h-3.5" /> Sustainable Agriculture
            </span>
            <span>•</span>
            <span>Calibrated Agronomic AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
