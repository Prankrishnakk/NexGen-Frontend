import React, { useState } from 'react';
import Header from './components/Header';
import MenuBar from './components/MenuBar';
import Dashboard from './components/Dashboard';
import ProductMaster from './components/ProductMaster';
import CompanyMaster from './components/CompanyMaster';
import EmployeeMaster from './components/EmployeeMaster';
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
    <div className="flex w-full h-screen bg-white dark:bg-slate-950 text-gray-800 dark:text-gray-100 font-sans overflow-hidden">
      {/* Sidebar - MenuBar */}
      <MenuBar onViewChange={(view) => setCurrentView(view)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        <Header />

        <div className="flex-1 w-full flex flex-col overflow-hidden relative">
          {currentView === 'dashboard' ? (
            <div className="flex-1 flex flex-col overflow-hidden p-6">
              <Dashboard />
              <Footer />
            </div>
          ) : currentView === 'product-master' ? (
            <div className="flex-1 overflow-hidden p-6">
              <ProductMaster onBack={() => setCurrentView('dashboard')} />
            </div>
          ) : currentView === 'company-master' ? (
            <div className="flex-1 overflow-hidden p-6">
              <CompanyMaster onBack={() => setCurrentView('dashboard')} />
            </div>
          ) : currentView === 'employee-master' ? (
            <div className="flex-1 overflow-hidden p-6">
              <EmployeeMaster onBack={() => setCurrentView('dashboard')} />
            </div>
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden p-6">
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
