import React, { useState } from 'react';
import Header from './components/Header';
import MenuBar from './components/MenuBar';
import Dashboard from './components/Dashboard';
import ProductMaster from './components/ProductMaster';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="flex w-full h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-blue-900 text-gray-800 dark:text-gray-100 transition-colors duration-300 relative overflow-hidden">
      {/* Aesthetic Background Grid */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary Grid Lines */}
        <div className="absolute inset-0 opacity-[0.08] dark:opacity-[0.15]"
          style={{
            backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}>
        </div>

        {/* Subtle Secondary Grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}>
        </div>

        {/* Intersection Highlights (Small dots at grid crossings) */}
        <div className="absolute inset-0 opacity-[0.1] dark:opacity-[0.2]"
          style={{
            backgroundImage: `radial-gradient(#3b82f6 1.5px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}>
        </div>

        {/* Mask to fade grid at edges for a cleaner look */}
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"></div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        <Header />
        <MenuBar onViewChange={(view) => setCurrentView(view)} />

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto w-full flex flex-col no-scrollbar">
          {currentView === 'dashboard' ? (
            <>
              <Dashboard />
              <Footer />
            </>
          ) : currentView === 'product-master' ? (
            <ProductMaster onBack={() => setCurrentView('dashboard')} />
          ) : (
            <>
              <Dashboard />
              <Footer />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
