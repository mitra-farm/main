import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Home, PieChart, BookOpen, MapPin, AlertCircle } from 'lucide-react';
import logoIcon from '@/assets/logo-icon.png';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  userLocation: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, userLocation }) => {
  const { t } = useTranslation();
  const [isMaintenanceDialogOpen, setIsMaintenanceDialogOpen] = useState(false);
  const navItems = [
    { id: 'dashboard', label: t('sidebar.dashboard_item'), icon: Home, description: t('sidebar.dashboard_description') },
    { id: 'planner', label: t('sidebar.crop_planner_item'), icon: PieChart, description: t('sidebar.crop_planner_description') },
    { id: 'resources', label: t('sidebar.resources_item'), icon: BookOpen, description: t('sidebar.resources_description') },
  ];

  return (
    <div className="hidden md:flex w-80 min-h-screen bg-background border-r border-border flex-col">
      {/* Logo & Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-primary/10 flex items-center justify-center">
            <img 
              src={logoIcon} 
              alt="Kisan Mitra Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{t('sidebar.app_name')}</h1>
            <p className="text-sm text-muted-foreground">{t('sidebar.app_tagline')}</p>
          </div>
        </div>
        
        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 rounded-lg p-3">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{userLocation}</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => onViewChange(item.id)}
                className={`w-full justify-start h-auto p-4 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-75">{item.description}</div>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Bottom Card */}
      <div className="p-4">
        <Card className="card-gradient p-4">
          <div className="text-center">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-amber/10 flex items-center justify-center mx-auto mb-3">
              <img 
                src={logoIcon} 
                alt="AI Assistant"
                className="w-6 h-6 object-contain opacity-80"
              />
            </div>
            <h4 className="font-semibold text-foreground mb-1">{t('sidebar.help_title')}</h4>
            <p className="text-xs text-muted-foreground mb-3">
              {t('sidebar.help_subtitle')}
            </p>
            <Button 
              variant="amber" 
              size="sm" 
              className="w-full"
              onClick={() => setIsMaintenanceDialogOpen(true)}
            >
              {t('sidebar.ask_ai')}
            </Button>
          </div>
        </Card>
      </div>

      {/* Maintenance Dialog */}
      <Dialog open={isMaintenanceDialogOpen} onOpenChange={setIsMaintenanceDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-amber" />
              </div>
              <DialogTitle className="text-lg font-semibold">
                {t('sidebar.maintenance_title')}
              </DialogTitle>
            </div>
          </DialogHeader>
          <DialogDescription className="text-sm text-muted-foreground pt-2">
            {t('sidebar.maintenance_message')}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Sidebar;