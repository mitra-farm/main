import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin, Globe, CheckCircle } from 'lucide-react';
import heroFarm from '@/assets/hero-farm.jpg';

interface OnboardingProps {
  onComplete: (data: { location: string; language: string }) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState('');
  const [language, setLanguage] = useState('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const handleLocationRequest = async () => {
    setIsLoadingLocation(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      setLocation(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`);
      setTimeout(() => setStep(2), 800);
    } catch (error) {
      console.log('Location access denied');
      setLocation('Location access denied - using default');
      setTimeout(() => setStep(2), 800);
    }
    setIsLoadingLocation(false);
  };

  const handleManualLocation = () => {
    setLocation('Pune, Maharashtra');
    setTimeout(() => setStep(2), 500);
  };

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang);
    setTimeout(() => {
      try {
        if (typeof window !== 'undefined') localStorage.setItem('locale', lang);
      } catch (e) {
        // ignore
      }
      onComplete({ location, language: lang });
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroFarm})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-lg">
          {step === 1 && (
            <Card className="card-gradient p-8 animate-slide-up backdrop-blur-sm bg-card/95 border-primary/20">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-10 h-10 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {t('onboarding.welcome_title')}
                </h1>
                <p className="text-muted-foreground">
                  {t('onboarding.welcome_description')}
                </p>
              </div>

              <div className="space-y-4">
                <Button 
                  onClick={handleLocationRequest}
                  disabled={isLoadingLocation}
                  size="xl"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {isLoadingLocation ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Detecting Location...
                    </div>
                  ) : (
                    <>
                      <MapPin className="w-5 h-5 mr-2" />
                      {t('onboarding.detect_location_button')}
                    </>
                  )}
                </Button>
                
                <Button 
                  onClick={handleManualLocation}
                  variant="outline"
                  size="xl"
                  className="w-full border-primary/30 text-primary hover:bg-primary/5"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  {t('onboarding.enter_manually_button')}
                </Button>
              </div>
            </Card>
          )}

          {step === 2 && (
            <Card className="card-gradient p-8 animate-slide-up backdrop-blur-sm bg-card/95 border-primary/20">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-amber/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-10 h-10 text-amber" />
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {t('onboarding.choose_language_title')}
                </h1>
                <p className="text-muted-foreground">
                  {t('onboarding.choose_language_description')}
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { code: 'en', name: t('onboarding.english_name'), native: 'English' },
                  { code: 'hi', name: t('onboarding.hindi_name'), native: 'हिन्दी' },
                  { code: 'mr', name: t('onboarding.marathi_name'), native: 'मराठी' },
                ].map((lang) => (
                  <Button
                    key={lang.code}
                    onClick={() => { i18n.changeLanguage(lang.code); handleLanguageSelect(lang.code); }}
                    variant="outline"
                    size="xl"
                    className="w-full text-left border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <div className="font-semibold text-foreground">{lang.name}</div>
                        <div className="text-sm text-muted-foreground">{lang.native}</div>
                      </div>
                      <CheckCircle className="w-5 h-5 text-primary/30" />
                    </div>
                  </Button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;