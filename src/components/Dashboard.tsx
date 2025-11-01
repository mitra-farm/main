import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, TrendingUp, IndianRupee, Droplets, Bug, Sprout } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import FarmMap from './FarmMap';
import LanguageDropdown from '@/components/ui/language-dropdown';

interface DashboardProps {
  userLocation: string;
  language: string;
}

const Dashboard: React.FC<DashboardProps> = ({ userLocation, language }) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'hi' ? 'hi-IN' : i18n.language === 'mr' ? 'mr-IN' : 'en-IN';

  const nf = new Intl.NumberFormat(locale);
  const localizeDigits = (value: string | number) => {
    const s = String(value);
    if (i18n.language === 'hi' || i18n.language === 'mr') {
      const devanagari = ['०','१','२','३','४','५','६','७','८','९'];
      return s.replace(/[0-9]/g, d => devanagari[Number(d)]);
    }
    return s;
  };
  const [yieldPrediction, setYieldPrediction] = useState(0);
  const [profitForecast, setProfitForecast] = useState(0);

  useEffect(() => {
    // Animate counters
    const yieldTarget = 85;
    const profitTarget = 250000;
    
    const animateValue = (setValue: (val: number) => void, target: number, duration: number) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setValue(target);
          clearInterval(timer);
        } else {
          setValue(Math.floor(start));
        }
      }, 16);
    };

    setTimeout(() => {
      animateValue(setYieldPrediction, yieldTarget, 1500);
      animateValue(setProfitForecast, profitTarget, 2000);
    }, 500);
  }, []);

  const actionPlan = [
    {
      icon: Droplets,
      title: t('dashboard.irrigation_alert'),
      description: t('dashboard.irrigation_alert_desc'),
      priority: "high",
      action: t('dashboard.water_now')
    },
    {
      icon: Bug,
      title: t('dashboard.pest_warning'), 
      description: t('dashboard.pest_warning_desc'),
      priority: "medium",
      action: t('dashboard.inspect')
    },
    {
      icon: Sprout,
      title: t('dashboard.growth_optimization'),
      description: t('dashboard.growth_optimization_desc'),
      priority: "low",
      action: t('dashboard.schedule')
    }
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up flex items-start justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {t('dashboard.welcome_message')}
            </h1>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{userLocation}</span>
            </div>
          </div>
          <div className="ml-4">
            <LanguageDropdown />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Farm Map */}
          <Card className="lg:col-span-2 card-gradient p-6 animate-fade-in-delayed">
            <h3 className="text-lg font-semibold text-foreground mb-4">{t('dashboard.farm_overview_title')}</h3>
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center border border-primary/20">
              <FarmMap location={userLocation} />
            </div>
          </Card>

          {/* Metrics */}
          <div className="space-y-4">
            {/* Yield Prediction */}
            <Card className="metric-card p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8 text-success" />
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                  {t('dashboard.excellent')}
                </span>
              </div>
              <div className="animate-count-up">
                <div className="text-2xl md:text-3xl font-bold text-foreground">
                  {localizeDigits(yieldPrediction)}%
                </div>
                <p className="text-sm text-muted-foreground">{t('dashboard.yield_prediction')}</p>
              </div>
              <div className="mt-4 bg-muted rounded-full h-2">
                <div 
                  className="progress-bar h-2 rounded-full transition-all duration-1000"
                  style={{ '--progress-width': `${yieldPrediction}%` } as any}
                />
              </div>
            </Card>

            {/* Profit Forecast */}
            <Card className="metric-card p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between mb-4">
                <IndianRupee className="w-8 h-8 text-amber" />
                <span className="text-xs font-medium text-amber bg-amber/10 px-2 py-1 rounded-full">
                  {t('dashboard.high_profit')}
                </span>
              </div>
              <div className="animate-count-up">
                <div className="text-2xl md:text-3xl font-bold text-foreground">
                  ₹{localizeDigits(nf.format(profitForecast))}
                </div>
                <p className="text-sm text-muted-foreground">{t('dashboard.profit_forecast')}</p>
              </div>
              <div className="mt-2">
                <p className="text-xs text-success">+12% {t('dashboard.vs_last_season')}</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Today's Action Plan */}
        <Card className="card-gradient p-6 animate-fade-in-delayed">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-foreground">{t('dashboard.todays_action_plan')}</h3>
            <span className="text-sm text-muted-foreground">{new Date().toLocaleDateString(locale)}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {actionPlan.map((action, index) => {
              const Icon = action.icon;
              const priorityColors = {
                high: 'text-destructive bg-destructive/10 border-destructive/20',
                medium: 'text-warning bg-warning/10 border-warning/20',
                low: 'text-primary bg-primary/10 border-primary/20'
              };
              
              return (
                <Card key={index} className={`p-4 border ${priorityColors[action.priority as keyof typeof priorityColors]} hover:shadow-md transition-all duration-300`}>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-background/50">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm mb-1">{action.title}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{action.description}</p>
                      <Button 
                        size="sm" 
                        variant="amber"
                        className="text-xs h-7 px-3"
                      >
                        {action.action}
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;