import React, { useState } from 'react';
import Onboarding from '@/components/Onboarding';
import Dashboard from '@/components/Dashboard';
import CropPlanner from '@/components/CropPlanner';
import Resources from '@/components/Resources';
import Sidebar from '@/components/Sidebar';
import Navigation from '@/components/Navigation';

const Index = () => {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [userLocation, setUserLocation] = useState('');
  const [language, setLanguage] = useState('en');
  const [currentView, setCurrentView] = useState('dashboard');

  const handleOnboardingComplete = (data: { location: string; language: string }) => {
    setUserLocation(data.location);
    setLanguage(data.language);
    setIsOnboarded(true);
  };

  if (!isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userLocation={userLocation} language={language} />;
      case 'planner':
        return <CropPlanner language={language} />;
      case 'resources':
        return <Resources language={language} />;
      default:
        return <Dashboard userLocation={userLocation} language={language} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Language dropdown is rendered inside Dashboard header to ensure visibility */}

      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        userLocation={userLocation}
      />
      
      <main className="flex-1 pb-20 md:pb-0">
        {renderCurrentView()}
      </main>

      <Navigation 
        currentView={currentView}
        onViewChange={setCurrentView}
      />
    </div>
  );
};

export default Index;
