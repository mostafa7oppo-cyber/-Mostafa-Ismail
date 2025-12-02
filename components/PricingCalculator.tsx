
import React, { useState, useMemo, useEffect } from 'react';
import { PricingConfig, Partner, PartnerRole } from '../types';
import { 
  SectionHeader,
  StoreTypeSelector,
  CustomDomainToggle,
  DesignStudio,
  AddonsGrid,
  TeamManager,
  PricingSummary
} from './PricingComponents';

const PricingCalculator: React.FC = () => {
  const [config, setConfig] = useState<PricingConfig>({
    storeType: 'standard',
    customDomain: false,
    domainName: '',
    needDesigns: true,
    designCount: 5,
    strategyPlan: true,
    production: false,
    supportTeam: false,
    courses: false,
    partners: [],
  });

  const [selectedRole, setSelectedRole] = useState<PartnerRole>('Marketer');

  // Base price (Platform Access + Apps for Solo Founder)
  const basePrice = 300; 

  const total = useMemo(() => {
    let price = basePrice;
    
    // Store Type Cost
    if (config.storeType === '3d') {
      price += 400; // Extra cost for 3D
    }

    // Custom Domain Cost
    if (config.customDomain) {
      price += 250; // Cost for Domain Registration/Connect
    }

    // Design Cost Logic
    if (config.needDesigns) {
      price += 100; // Base fee for Design Team setup
      if (config.designCount > 5) {
        price += (config.designCount - 5) * 20; 
      }
    }

    if (config.strategyPlan) price += 200; 
    if (config.production) price += 600; // Tech Packs
    if (config.supportTeam) price += 320; 
    if (config.courses) price += 120; 

    // Partner Costs
    config.partners.forEach(partner => {
      price += 150; // Base cost per partner account
      if (partner.courses) {
        price += 80; // Cost for partner courses
      }
    });
    
    return price;
  }, [config]);

  // Animation State & Logic
  const [displayPrice, setDisplayPrice] = useState(total);
  const [isPricePulse, setIsPricePulse] = useState(false);

  useEffect(() => {
    // Trigger Pulse Animation
    setIsPricePulse(true);
    const pulseTimer = setTimeout(() => setIsPricePulse(false), 300);

    let animationFrameId: number;
    const startTime = performance.now();
    const startValue = displayPrice;
    const endValue = total;
    const duration = 500; // 0.5s duration for the animation

    if (startValue === endValue) return () => clearTimeout(pulseTimer);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease Out Quint function for smooth deceleration
      const ease = 1 - Math.pow(1 - progress, 5);
      
      const current = Math.round(startValue + (endValue - startValue) * ease);
      setDisplayPrice(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(pulseTimer);
    };
  }, [total]); 

  // Derive original price from displayed price so it animates too
  const originalPrice = Math.round(displayPrice * 2.5);

  const addPartner = () => {
    const newPartner: Partner = {
      id: Math.random().toString(36).substr(2, 9),
      role: selectedRole,
      courses: true, // Default to including courses
    };
    setConfig({ ...config, partners: [...config.partners, newPartner] });
  };

  const removePartner = (id: string) => {
    setConfig({ ...config, partners: config.partners.filter(p => p.id !== id) });
  };

  const togglePartnerCourse = (id: string) => {
    setConfig({
      ...config,
      partners: config.partners.map(p => 
        p.id === id ? { ...p, courses: !p.courses } : p
      )
    });
  };

  const getRoleLabel = (role: PartnerRole) => {
    switch(role) {
      case 'Marketer': return 'مسوق (Marketer)';
      case 'Designer': return 'مصمم (Designer)';
      case 'Operations': return 'مدير تشغيل (Ops)';
      default: return role;
    }
  };

  const handleCheckout = () => {
    const partnersDetails = config.partners.map(p => 
      `- ${getRoleLabel(p.role)} ${p.courses ? '(+كورسات)' : ''}`
    ).join('\n');

    const text = `
مرحباً، أريد الاشتراك في باقة منجز أثر 🚀

تفاصيل الباقة المختارة:
-----------
🛒 نوع المتجر: ${config.storeType === '3d' ? '3D Immersive' : 'Standard'}
🌐 الدومين: ${config.customDomain ? `نعم (${config.domainName || 'سأحدده لاحقاً'})` : 'لا (نطاق مجاني)'}
🎨 تصميم جرافيك: ${config.needDesigns ? `نعم (${config.designCount} تصميم)` : 'لا'}
📊 خطة الانطلاق: ${config.strategyPlan ? 'نعم' : 'لا'}
🏭 ملفات المصانع: ${config.production ? 'نعم' : 'لا'}
🎓 الأكاديمية: ${config.courses ? 'نعم' : 'لا'}
🤝 فريق الدعم: ${config.supportTeam ? 'نعم' : 'لا'}
👥 الفريق: ${config.partners.length > 0 ? `\n${partnersDetails}` : 'لا يوجد'}
-----------
💰 السعر الإجمالي: ${total} ج.م

أرجو تأكيد الاشتراك وتفاصيل الدفع.
    `.trim();
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/201015125926?text=${encodedText}`, '_blank');
  };

  return (
    <div className="w-full max-w-6xl mx-auto relative">
      <style>{`
        .purple-slider::-webkit-slider-thumb {
          background: #a855f7 !important;
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.8) !important;
          border: 2px solid white !important;
        }
        .purple-slider::-moz-range-thumb {
          background: #a855f7 !important;
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.8) !important;
          border: 2px solid white !important;
        }
      `}</style>
      
      {/* Container */}
      <div className="glass-gradient rounded-3xl border border-white/10 shadow-2xl relative">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 blur-[100px] rounded-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 blur-[100px] rounded-full -z-10"></div>

        <div className="grid lg:grid-cols-12 gap-0 relative">
          
          {/* Controls Section (Left Column) */}
          <div className="lg:col-span-8 p-6 md:p-10 space-y-12 pb-32 lg:pb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <h3 className="text-3xl font-display font-bold text-white">لوحة تحكم المدير الشامل</h3>
                 <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">خصم 60%</span>
              </div>
              <p className="text-gray-400">خصص إمبراطوريتك. اختر الأدوات، واحصل على السعر فوراً.</p>
            </div>

            {/* 01. Store Foundation */}
            <div className="space-y-6">
              <SectionHeader number="01" title="أساس المتجر الإلكتروني" />
              
              <StoreTypeSelector 
                storeType={config.storeType} 
                onChange={(type) => setConfig({ ...config, storeType: type })} 
              />

              <CustomDomainToggle 
                enabled={config.customDomain}
                domainName={config.domainName}
                onToggle={() => setConfig({ ...config, customDomain: !config.customDomain })}
                onNameChange={(name) => setConfig({ ...config, domainName: name })}
              />
            </div>

            {/* 02. Creative Studio */}
            <div className="space-y-6">
               <SectionHeader number="02" title="ستوديو التصميم والإبداع" />
               <DesignStudio 
                  enabled={config.needDesigns}
                  count={config.designCount}
                  onToggle={() => setConfig({ ...config, needDesigns: !config.needDesigns })}
                  onCountChange={(val) => setConfig({ ...config, designCount: val })}
               />
            </div>

            {/* 03. Growth & Support */}
            <div className="space-y-6">
               <SectionHeader number="03" title="أدوات النمو والتشغيل" />
               <AddonsGrid 
                  config={config}
                  onToggle={(key) => setConfig({ ...config, [key as keyof PricingConfig]: !config[key as keyof PricingConfig] })}
               />
            </div>

            {/* 04. Team */}
            <div className="space-y-6">
               <SectionHeader number="04" title="فريق العمل (اختياري)" />
               <TeamManager 
                  partners={config.partners}
                  selectedRole={selectedRole}
                  onRoleChange={setSelectedRole}
                  onAdd={addPartner}
                  onRemove={removePartner}
                  onToggleCourse={togglePartnerCourse}
                  getRoleLabel={getRoleLabel}
               />
            </div>
          </div>

          {/* Result Panel (Right Column) */}
          <div className="lg:col-span-4 relative">
             <PricingSummary 
                config={config}
                displayPrice={displayPrice}
                originalPrice={originalPrice}
                isPricePulse={isPricePulse}
                onCheckout={handleCheckout}
                getRoleLabel={getRoleLabel}
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
