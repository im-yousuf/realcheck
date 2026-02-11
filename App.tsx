
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import Analyzer from './pages/Analyzer';
import Dashboard from './pages/Dashboard';
import HowItWorks from './pages/HowItWorks';
import Privacy from './pages/Privacy';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LANDING);

  const renderPage = () => {
    switch (currentPage) {
      case Page.LANDING:
        return <Landing onNavigate={setCurrentPage} />;
      case Page.ANALYZER:
        return <Analyzer />;
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.HOW_IT_WORKS:
        return <HowItWorks />;
      case Page.PRIVACY:
        return <Privacy />;
      default:
        return <Landing onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center space-x-6 md:order-2">
              <span className="text-gray-400 text-sm">Ideathon Project 2026</span>
              <span className="text-gray-400 text-sm">Presented by Team AlphaBayX</span>
            </div>
            <div className="mt-8 md:mt-0 md:order-1">
              <p className="text-center text-base text-gray-400">
                &copy; 2026 RealCheck. Empowering honest businesses through physical validation.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
