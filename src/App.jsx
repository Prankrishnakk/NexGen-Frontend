import React, { useState } from 'react';
import Header from './components/Header';
import MenuBar from './components/MenuBar';
import Dashboard from './components/Dashboard';
import ProductMaster from './components/ProductMaster';
import CompanyMaster from './components/CompanyMaster';
import Footer from './components/Footer';
import Login from './components/Login';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex w-full h-screen bg-blue-600 dark:bg-slate-950 text-white dark:text-gray-100 transition-colors duration-300 relative overflow-hidden">
      {/* Aesthetic Background Grid */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary Grid Lines */}
        <div className="absolute inset-0 opacity-[0.15] dark:opacity-[0.2]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}>
        </div>

        {/* Subtle Secondary Grid */}
        <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}>
        </div>

        {/* Intersection Highlights (Small dots at grid crossings) */}
        <div className="absolute inset-0 opacity-[0.2] dark:opacity-[0.3]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1.5px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}>
        </div>

        {/* Mask to fade grid at edges for a cleaner look */}
        <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]"></div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative z-10">
        <Header />
        <MenuBar onViewChange={(view) => setCurrentView(view)} />

        <div className="flex-1 w-full flex flex-col overflow-hidden relative">
          {currentView === 'dashboard' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              <Dashboard />
              <Footer />
            </div>
          ) : currentView === 'product-master' ? (
            <div className="flex-1 overflow-hidden">
              <ProductMaster onBack={() => setCurrentView('dashboard')} />
            </div>
          ) : currentView === 'company-master' ? (
            <div className="flex-1 overflow-hidden">
              <CompanyMaster onBack={() => setCurrentView('dashboard')} />
            </div>
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden">
              <Dashboard />
              <Footer />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
