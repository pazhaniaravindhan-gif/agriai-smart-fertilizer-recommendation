import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { Sidebar } from './components/layout/Sidebar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { RecommendationPage } from './pages/RecommendationPage';
import { DashboardPage } from './pages/DashboardPage';
import { FarmsPage } from './pages/FarmsPage';
import { HistoryPage } from './pages/HistoryPage';
import { FertilizersPage } from './pages/FertilizersPage';
import { ExpertReviewsPage } from './pages/ExpertReviewsPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { ProfilePage } from './pages/ProfilePage';

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <div className="flex flex-col md:flex-row min-h-screen font-['Plus_Jakarta_Sans',sans-serif] text-stone-800 bg-stone-50 selection:bg-emerald-100 selection:text-emerald-900">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/recommendation" element={<RecommendationPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/farms" element={<FarmsPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/fertilizers" element={<FertilizersPage />} />
                <Route path="/expert/reviews" element={<ExpertReviewsPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}
