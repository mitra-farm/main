import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ExternalLink, IndianRupee, Users, Clock, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ResourcesProps {
  language: string;
}

const Resources: React.FC<ResourcesProps> = ({ language }) => {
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
  const [searchQuery, setSearchQuery] = useState('');

  const governmentSchemes = [
    {
      id: 9,
      title: t('resources.schemes.9.title'),
      description: t('resources.schemes.9.description'),
      amount: t('resources.schemes.9.amount'),
      eligibility: t('resources.schemes.9.eligibility'),
      category: t('resources.schemes.9.category'),
      status: t('resources.schemes.9.status'),
      applicants: '5 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://nmeo.dac.gov.in/'
    },
    {
      id: 1,
      title: t('resources.schemes.1.title'),
      description: t('resources.schemes.1.description'),
      amount: t('resources.schemes.1.amount'),
      eligibility: t('resources.schemes.1.eligibility'),
      category: t('resources.schemes.1.category'),
      status: t('resources.schemes.1.status'),
      applicants: '11.5 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://pmkisan.gov.in'
    },
    {
      id: 2,
      title: t('resources.schemes.2.title'),
      description: t('resources.schemes.2.description'),
      amount: t('resources.schemes.2.amount'),
      eligibility: t('resources.schemes.2.eligibility'),
      category: t('resources.schemes.2.category'),
      status: t('resources.schemes.2.status'),
      applicants: '5.5 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Season wise',
      link: 'https://pmfby.gov.in'
    },
    {
      id: 3,
      title: t('resources.schemes.3.title'),
      description: t('resources.schemes.3.description'),
      amount: t('resources.schemes.3.amount'),
      eligibility: t('resources.schemes.3.eligibility'),
      category: t('resources.schemes.3.category'),
      status: t('resources.schemes.3.status'),
      applicants: '22 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://soilhealth.dac.gov.in'
    },
    {
      id: 4,
      title: t('resources.schemes.4.title'),
      description: t('resources.schemes.4.description'),
      amount: t('resources.schemes.4.amount'),
      eligibility: t('resources.schemes.4.eligibility'),
      category: t('resources.schemes.4.category'),
      status: t('resources.schemes.4.status'),
      applicants: '7 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://www.nabard.org'
    },
    {
      id: 5,
      title: t('resources.schemes.5.title'),
      description: t('resources.schemes.5.description'),
      amount: t('resources.schemes.5.amount'),
      eligibility: t('resources.schemes.5.eligibility'),
      category: t('resources.schemes.5.category'),
      status: t('resources.schemes.5.status'),
      applicants: '2.3L+',
      deadline: t('resources.deadline') + ': ' + 'Mar 2025',
      link: 'https://mnre.gov.in'
    },
    {
      id: 6,
      title: t('resources.schemes.6.title'),
      description: t('resources.schemes.6.description'),
      amount: t('resources.schemes.6.amount'),
      eligibility: t('resources.schemes.6.eligibility'),
      category: t('resources.schemes.6.category'),
      status: t('resources.schemes.6.status'),
      applicants: '1.8 Cr+',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://enam.gov.in'
    },
    {
      id: 7,
      title: t('resources.schemes.7.title'),
      description: t('resources.schemes.7.description'),
      amount: t('resources.schemes.7.amount'),
      eligibility: t('resources.schemes.7.eligibility'),
      category: t('resources.schemes.7.category'),
      status: t('resources.schemes.7.status'),
      applicants: '10,000+ FPOs',
      deadline: t('resources.deadline') + ': ' + 'Mar 2026',
      link: 'https://www.nabard.org'
    },
    {
      id: 8,
      title: t('resources.schemes.8.title'),
      description: t('resources.schemes.8.description'),
      amount: t('resources.schemes.8.amount'),
      eligibility: t('resources.schemes.8.eligibility'),
      category: t('resources.schemes.8.category'),
      status: t('resources.schemes.8.status'),
      applicants: '8L+ farmers',
      deadline: t('resources.deadline') + ': ' + 'Ongoing',
      link: 'https://pgsindia-ncof.gov.in'
    },
  ];

  const filteredSchemes = governmentSchemes.filter(scheme =>
    scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categoryColors = {
    'Financial Support': 'bg-success/10 text-success border-success/20',
    'Insurance': 'bg-primary/10 text-primary border-primary/20',
    'Advisory': 'bg-amber/10 text-amber border-amber/20',
    'Credit': 'bg-destructive/10 text-destructive border-destructive/20',
    'Energy': 'bg-warning/10 text-warning border-warning/20',
    'Market Access': 'bg-muted text-muted-foreground border-muted-foreground/20',
    'Institutional': 'bg-accent text-accent-foreground border-accent/20',
    'Sustainable Farming': 'bg-primary-light/10 text-primary border-primary-light/20'
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t('resources.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('resources.subtitle')}
          </p>
        </div>

        {/* Search */}
        <Card className="card-gradient p-6 mb-8 animate-fade-in-delayed">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder={t('resources.search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="metric-card p-4 text-center animate-slide-up">
            <div className="text-2xl font-bold text-primary">{localizeDigits(9)}</div>
            <div className="text-sm text-muted-foreground">{t('resources.active_schemes')}</div>
          </Card>
          <Card className="metric-card p-4 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-2xl font-bold text-success">₹{localizeDigits('30')}L+</div>
            <div className="text-sm text-muted-foreground">{t('resources.max_benefit')}</div>
          </Card>
          <Card className="metric-card p-4 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-2xl font-bold text-amber">{localizeDigits('50')}Cr+</div>
            <div className="text-sm text-muted-foreground">{t('resources.beneficiaries')}</div>
          </Card>
          <Card className="metric-card p-4 text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-2xl font-bold text-primary">{localizeDigits('24/7')}</div>
            <div className="text-sm text-muted-foreground">{t('resources.support')}</div>
          </Card>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme, index) => (
            <Card key={scheme.id} className="card-gradient card-hover p-6 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2 leading-tight">
                    {scheme.title}
                  </h3>
                  <Badge className={`text-xs ${categoryColors[scheme.category as keyof typeof categoryColors]} border`}>
                    {scheme.category}
                  </Badge>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant={scheme.status === 'Active' ? 'default' : 'secondary'} className="text-xs">
                    {scheme.status}
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {scheme.description}
              </p>

              {/* Key Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <IndianRupee className="w-4 h-4 text-success" />
                  <span className="font-medium text-success">{scheme.amount.replace(/[0-9]+([,.][0-9]+)?/g, (m) => localizeDigits(m))}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{scheme.eligibility}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{t('resources.deadline')}: {scheme.deadline}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-primary font-medium">{localizeDigits(scheme.applicants)} {t('resources.enrolled')}</span>
                </div>
              </div>

              {/* Action Button */}
              <Button 
                className="w-full btn-amber"
                onClick={() => window.open(scheme.link, '_blank')}
              >
                <span>{t('resources.apply_now')}</span>
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredSchemes.length === 0 && searchQuery && (
          <Card className="card-gradient p-8 text-center animate-fade-in-delayed">
            <div className="text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold mb-2">{t('resources.no_schemes_found')}</h3>
              <p className="text-sm">{t('resources.no_schemes_desc')}</p>
              <Button 
                variant="outline" 
                onClick={() => setSearchQuery('')}
                className="mt-4"
              >
                {t('resources.show_all_schemes')}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Resources;