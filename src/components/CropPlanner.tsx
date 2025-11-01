import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, TrendingDown, TrendingUp, Droplets, Zap, Shield, IndianRupee } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CropPlannerProps {
  language: string;
}

interface Simulation {
  type: 'loss' | 'profit' | 'moderate';
  profit: number;
  yield: number;
  recommendations: {
    alternatives?: Array<{
      name: string;
      profit: number;
      yield: number;
      icon: string;
      reason: string;
    }>;
    growthPlan: {
      fertilization: string;
      irrigation: string;
      pestControl: string;
    };
    optimizations?: string[];
  };
}

const CropPlanner: React.FC<CropPlannerProps> = ({ language }) => {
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
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [simulation, setSimulation] = useState<Simulation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const crops = [
    { value: 'soybean', icon: '🌱' },
    { value: 'sesamum', icon: '🌾' },
    { value: 'linseed', icon: '🌿' },
    { value: 'rapeseed_mustard', icon: '🌼' },
    { value: 'groundnut', icon: '🥜' }
  ];

  const getCropLabel = (value: string) => t(`crop_planner.crops.${value}`);

  const plantingDates = [
    { value: 'now', label: t('crop_planner.current_season') },
    { value: 'next', label: t('crop_planner.next_season') },
    { value: 'monsoon', label: t('crop_planner.monsoon_season') }
  ];

  const handleSimulate = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      if (selectedCrop === 'linseed') {
        // Hero example: Linseed with model output data
        setSimulation({
          type: 'moderate',
          profit: 22000,
          yield: 86, // 0.86 T/Ha represented as percentage
          recommendations: {
            alternatives: [
              {
                name: 'Rapeseed & Mustard',
                profit: 180000,
                yield: 92,
                icon: '🌼',
                reason: t('crop_planner.alternatives.linseed.rapeseed_mustard_reason')
              },
              {
                name: 'Groundnut',
                profit: 165000,
                yield: 88,
                icon: '🥜',
                reason: t('crop_planner.alternatives.linseed.groundnut_reason')
              }
            ],
            growthPlan: {
              fertilization: t('crop_planner.growth_text.linseed.fertilization'),
              irrigation: t('crop_planner.growth_text.linseed.irrigation'),
              pestControl: t('crop_planner.growth_text.linseed.pest_control')
            }
          }
        });
      } else if (selectedCrop === 'soybean') {
        setSimulation({
          type: 'profit',
          profit: 180000,
          yield: 88,
          recommendations: {
            growthPlan: {
              fertilization: t('crop_planner.growth_text.soybean.fertilization'),
              irrigation: t('crop_planner.growth_text.soybean.irrigation'),
              pestControl: t('crop_planner.growth_text.soybean.pest_control')
            },
            optimizations: [
              t('crop_planner.optimizations.soybean.0'),
              t('crop_planner.optimizations.soybean.1'),
              t('crop_planner.optimizations.soybean.2')
            ]
          }
        });
      } else if (selectedCrop === 'sesamum') {
        setSimulation({
          type: 'profit',
          profit: 150000,
          yield: 82,
          recommendations: {
            growthPlan: {
              fertilization: t('crop_planner.growth_text.sesamum.fertilization'),
              irrigation: t('crop_planner.growth_text.sesamum.irrigation'),
              pestControl: t('crop_planner.growth_text.sesamum.pest_control')
            }
          }
        });
      } else if (selectedCrop === 'rapeseed_mustard') {
        setSimulation({
          type: 'profit',
          profit: 175000,
          yield: 90,
          recommendations: {
            growthPlan: {
              fertilization: t('crop_planner.growth_text.rapeseed_mustard.fertilization'),
              irrigation: t('crop_planner.growth_text.rapeseed_mustard.irrigation'),
              pestControl: t('crop_planner.growth_text.rapeseed_mustard.pest_control')
            }
          }
        });
      } else if (selectedCrop === 'groundnut') {
        setSimulation({
          type: 'profit',
          profit: 165000,
          yield: 85,
          recommendations: {
            growthPlan: {
              fertilization: t('crop_planner.growth_text.groundnut.fertilization'),
              irrigation: t('crop_planner.growth_text.groundnut.irrigation'),
              pestControl: t('crop_planner.growth_text.groundnut.pest_control')
            }
          }
        });
      } else {
        setSimulation({
          type: 'moderate',
          profit: 120000,
          yield: 70,
          recommendations: {
            growthPlan: {
              fertilization: t('crop_planner.growth_text.default.fertilization'),
              irrigation: t('crop_planner.growth_text.default.irrigation'),
              pestControl: t('crop_planner.growth_text.default.pest_control')
            }
          }
        });
      }
      setIsLoading(false);
    }, 1500);
  };

  const resetSimulation = () => {
    setSimulation(null);
    setSelectedCrop('');
    setSelectedDate('');
  };

  const proofData: { [key: string]: { image: string; location: string } } = {
    'soybean': { image: '/Soyabean.png', location: 'Rajnandgaon, C.G.' },
    'sesamum': { image: '/Sesamum.png', location: 'Deogarh, Odisha' },
    'linseed': { image: '/Linseed.png', location: 'Rohtas, Bihar' },
    'rapeseed_mustard': { image: '/Rapeseed.png', location: 'Nainital, U.K.' },
    'groundnut': { image: '/Groundnut.png', location: 'West Tripura, Tripura' }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('crop_planner.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('crop_planner.subtitle')}
          </p>
        </div>

        {!simulation ? (
          /* Planning Interface */
          <Card className="card-gradient p-8 animate-fade-in-delayed">
            <h3 className="text-xl font-semibold text-foreground mb-6">{t('crop_planner.plan_next_crop')}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Crop Selection */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  {t('crop_planner.select_crop_type')}
                </label>
                <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={t('crop_planner.choose_crop_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    {crops.map((crop) => (
                      <SelectItem key={crop.value} value={crop.value}>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{crop.icon}</span>
                          <span>{getCropLabel(crop.value)}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Planting Date */}
              <div>
                <label className="text-sm font-medium text-foreground mb-3 block">
                  {t('crop_planner.planting_season')}
                </label>
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder={t('crop_planner.select_planting_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    {plantingDates.map((date) => (
                      <SelectItem key={date.value} value={date.value}>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{date.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              onClick={handleSimulate}
              disabled={!selectedCrop || !selectedDate || isLoading}
              variant="amber"
              size="xl"
              className="w-full"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-amber-foreground/30 border-t-amber-foreground rounded-full animate-spin" />
                  {t('crop_planner.analyzing')}
                </div>
              ) : (
                <>
                  <TrendingUp className="w-5 h-5 mr-2" />
                  {t('crop_planner.simulate_outcome')}
                </>
              )}
            </Button>
          </Card>
        ) : (
          /* Simulation Results */
          <div className="space-y-6">
            {/* Main Result Card */}
            <Card className={`card-gradient p-8 animate-slide-up ${
              simulation.type === 'loss' ? 'border-destructive/30 bg-gradient-to-br from-destructive/5 to-background' :
              simulation.type === 'profit' ? 'border-success/30 bg-gradient-to-br from-success/5 to-background' :
              'border-warning/30 bg-gradient-to-br from-warning/5 to-background'
            }`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${
                    simulation.type === 'loss' ? 'bg-destructive/10' :
                    simulation.type === 'profit' ? 'bg-success/10' :
                    'bg-warning/10'
                  }`}>
                    {simulation.type === 'loss' ? <TrendingDown className="w-8 h-8 text-destructive" /> :
                     simulation.type === 'profit' ? <TrendingUp className="w-8 h-8 text-success" /> :
                     <TrendingUp className="w-8 h-8 text-warning" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {selectedCrop ? getCropLabel(selectedCrop) : ''} {t('crop_planner.simulation')}
                    </h3>
                    <p className={`text-sm font-medium ${
                      simulation.type === 'loss' ? 'text-destructive' :
                      simulation.type === 'profit' ? 'text-success' :
                      'text-warning'
                    }`}>
                      {simulation.type === 'loss' ? t('crop_planner.financial_loss') :
                       simulation.type === 'profit' ? t('crop_planner.high_profit_potential') :
                       t('crop_planner.moderate_returns')}
                    </p>
                  </div>
                </div>
                <Button onClick={resetSimulation} variant="outline">
                  {t('crop_planner.try_another_crop')}
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Financial Projection */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">{t('crop_planner.financial_projection')}</h4>
                  <div className={`p-4 rounded-lg ${
                    simulation.type === 'loss' ? 'bg-destructive/5 border border-destructive/20' :
                    simulation.type === 'profit' ? 'bg-success/5 border border-success/20' :
                    'bg-warning/5 border border-warning/20'
                  }`}>
                    <div className="flex items-center gap-2 mb-2">
                      <IndianRupee className="w-5 h-5" />
                      <span className="text-2xl font-bold">
                        {simulation.profit >= 0 ? '₹' : '-₹'}{localizeDigits(nf.format(Math.abs(simulation.profit)))}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{t('crop_planner.expected_profit_loss')}</p>
                  </div>
                  
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{t('crop_planner.yield_prediction')}</span>
                      <span className="font-bold">{localizeDigits(simulation.yield)}%</span>
                    </div>
                    <div className="bg-background rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-primary transition-all duration-1000"
                        style={{ width: `${simulation.yield}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Smart Growth Plan */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{t('crop_planner.smart_growth_plan')}</h4>
                    {proofData[selectedCrop] && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(proofData[selectedCrop].image, '_blank')}
                      >
                        {t('crop_planner.view_actual_result')} ({proofData[selectedCrop].location})
                      </Button>
                    )}
                  </div>
                  <div className="space-y-3">
                    {Object.entries(simulation.recommendations.growthPlan).map(([key, value], index) => {
                      const icons = { fertilization: Zap, irrigation: Droplets, pestControl: Shield };
                      const Icon = icons[key as keyof typeof icons];
                      
                      return (
                        <div key={key} className="flex items-start gap-3 p-3 bg-card rounded-lg border">
                          <div className="p-1.5 bg-primary/10 rounded-full">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm capitalize mb-1">
                              {t(`crop_planner.${key === 'pestControl' ? 'pest_control' : key}`)}
                            </div>
                            <p className="text-xs text-muted-foreground">{value}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Card>

            {/* Alternatives (for loss scenarios) */}
            {simulation.recommendations.alternatives && (
              <Card className="card-gradient p-6 animate-fade-in-delayed">
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  {t('crop_planner.profitable_alternatives')}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {simulation.recommendations.alternatives.map((alt, index) => (
                    <Card key={index} className="p-4 border-success/30 bg-gradient-to-br from-success/5 to-background">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{alt.icon}</span>
                        <div>
                          <h5 className="font-semibold text-foreground">{(() => { const map: Record<string,string> = { soybean: 'soybean', Soybean: 'soybean', sesamum: 'sesamum', Sesamum: 'sesamum', 'Rapeseed & Mustard': 'rapeseed_mustard', 'rapeseed_mustard': 'rapeseed_mustard', Groundnut: 'groundnut', groundnut: 'groundnut', Linseed: 'linseed', linseed: 'linseed' }; const key = map[alt.name] || alt.name.toLowerCase(); return t(`crop_planner.crops.${key}`); })()}</h5>
                          <p className="text-success font-medium">
                            ₹{localizeDigits(nf.format(alt.profit))} • {localizeDigits(alt.yield)}%
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{alt.reason}</p>
                    </Card>
                  ))}
                </div>
              </Card>
            )}

            {/* Optimizations (for profit scenarios) */}
            {simulation.recommendations.optimizations && (
              <Card className="card-gradient p-6 animate-fade-in-delayed">
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  {t('crop_planner.optimization_tips')}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {simulation.recommendations.optimizations.map((tip, index) => (
                    <Card key={index} className="p-4 border-amber/30 bg-gradient-to-br from-amber/5 to-background">
                      <p className="text-sm text-foreground">{tip}</p>
                    </Card>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CropPlanner;