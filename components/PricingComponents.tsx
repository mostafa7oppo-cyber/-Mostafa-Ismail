
import React from 'react';
import { PricingConfig, Partner, PartnerRole } from '../types';
import { 
  Check, 
  Box, 
  Cuboid, 
  Globe, 
  Palette, 
  Sparkles, 
  Map, 
  FileText, 
  GraduationCap, 
  Headphones, 
  UserPlus, 
  Users, 
  Trash2, 
  ShieldCheck
} from 'lucide-react';

// --- Shared Helper Components ---

export const SectionHeader = ({ number, title }: { number: string, title: string }) => (
  <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-2">
    <span className="text-2xl font-display font-bold text-white/10">{number}</span>
    <h4 className="text-lg font-bold text-white tracking-wide">{title}</h4>
  </div>
);

export const ToggleSwitch = ({ checked }: { checked: boolean }) => (
  <div className={`w-12 h-7 rounded-full transition-all duration-300 relative flex items-center px-1 ${checked ? 'bg-primary-500 shadow-[0_0_10px_rgba(124,58,237,0.4)]' : 'bg-gray-700'}`}>
      <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${checked ? '-translate-x-5' : 'translate-x-0'}`}></div>
  </div>
);

// --- Sub-Components ---

interface StoreTypeSelectorProps {
  storeType: 'standard' | '3d';
  onChange: (type: 'standard' | '3d') => void;
}

export const StoreTypeSelector: React.FC<StoreTypeSelectorProps> = ({ storeType, onChange }) => (
  <div className="grid md:grid-cols-2 gap-4">
     <div 
       onClick={() => onChange('standard')}
       className={`group p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] ${
         storeType === 'standard' 
         ? 'bg-white/10 border-white/40 ring-2 ring-white/20' 
         : 'bg-transparent border-white/5 hover:bg-white/5'
       }`}
     >
        <div className="flex items-center justify-between mb-3">
           <span className="font-bold text-white flex items-center gap-2"><Box size={18} className="text-gray-400"/> متجر Standard</span>
           <div className={`w-5 h-5 rounded-full border border-white/20 flex items-center justify-center ${storeType === 'standard' ? 'bg-white text-black' : ''}`}>
              {storeType === 'standard' && <Check size={12} strokeWidth={4} />}
           </div>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300">متجر احترافي سريع الاستجابة (2D) بتصميم عصري جاهز للبيع.</p>
     </div>

     <div 
       onClick={() => onChange('3d')}
       className={`group p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] ${
         storeType === '3d' 
         ? 'bg-primary-900/30 border-primary-500 ring-2 ring-primary-500 shadow-[0_0_20px_rgba(124,58,237,0.2)]' 
         : 'bg-transparent border-white/5 hover:bg-white/5'
       }`}
     >
        <div className="absolute top-0 right-0 bg-primary-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-md z-10">RECOMMENDED</div>
        <div className="flex items-center justify-between mb-3">
           <span className="font-bold text-white flex items-center gap-2"><Cuboid size={18} className="text-primary-400"/> متجر 3D Immersive</span>
           <div className={`w-5 h-5 rounded-full border border-white/20 flex items-center justify-center ${storeType === '3d' ? 'bg-primary-500 text-white border-transparent' : ''}`}>
              {storeType === '3d' && <Check size={12} strokeWidth={4} />}
           </div>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed group-hover:text-gray-300">تجربة تسوق ثلاثية الأبعاد تفاعلية تبهر العملاء وتضاعف المبيعات.</p>
     </div>
  </div>
);

interface CustomDomainToggleProps {
  enabled: boolean;
  domainName: string;
  onToggle: () => void;
  onNameChange: (name: string) => void;
}

export const CustomDomainToggle: React.FC<CustomDomainToggleProps> = ({ enabled, domainName, onToggle, onNameChange }) => (
  <div className="space-y-4">
    <div 
      onClick={onToggle}
      className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-all duration-300 hover:shadow-lg hover:scale-[1.01] ${
          enabled 
          ? 'bg-blue-500/10 border-blue-500/50' 
          : 'bg-gray-900/30 border-white/5 hover:bg-gray-800/50'
      }`}
    >
       <div className="flex items-center gap-4">
         <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${enabled ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-500'}`}>
            <Globe size={20} />
         </div>
         <div>
           <div className="font-bold text-sm text-white">اسم نطاق خاص (Custom Domain)</div>
           <div className="text-[10px] text-gray-400">احصل على رابط احترافي (com/net) باسم براندك</div>
         </div>
       </div>
       <ToggleSwitch checked={enabled} />
    </div>

    {enabled && (
      <div className="animate-[fadeIn_0.3s_ease-in-out] bg-black/20 p-4 rounded-xl border border-white/10 flex items-center gap-2">
          <input 
            type="text" 
            placeholder="اسم البراند (example)"
            value={domainName}
            onChange={(e) => onNameChange(e.target.value)}
            className="flex-1 bg-transparent border-none text-white placeholder-gray-600 focus:outline-none focus:ring-0 text-left dir-ltr"
          />
          <span className="text-gray-500 font-bold px-2 border-r border-white/10">.com</span>
      </div>
    )}
  </div>
);

interface DesignStudioProps {
  enabled: boolean;
  count: number;
  onToggle: () => void;
  onCountChange: (val: number) => void;
}

export const DesignStudio: React.FC<DesignStudioProps> = ({ enabled, count, onToggle, onCountChange }) => {
  const sliderPercent = ((count - 5) / 45) * 100;

  return (
    <div className="space-y-4">
       <div 
          onClick={onToggle}
          className={`flex items-center justify-between p-5 rounded-2xl cursor-pointer border transition-all duration-300 hover:shadow-lg hover:scale-[1.01] ${
            enabled 
            ? 'bg-purple-500/10 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)] ring-1 ring-purple-500/30' 
            : 'bg-gray-900/30 border-white/5 hover:bg-gray-800/50'
          }`}
       >
          <div className="flex items-center gap-4">
             <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${enabled ? 'bg-purple-500 text-white' : 'bg-gray-800 text-gray-500'}`}>
                <Palette size={24} />
             </div>
             <div>
                <div className={`font-bold text-lg ${enabled ? 'text-white' : 'text-gray-400'}`}>خدمة الجرافيك ديزاين</div>
                <div className="text-xs text-gray-500">تصميمات حصرية للمطبوعات والرسومات على الملابس</div>
             </div>
          </div>
          <ToggleSwitch checked={enabled} />
       </div>

       {enabled && (
         <div className="bg-gray-900/40 p-6 md:p-8 rounded-3xl border border-purple-500/20 animate-[fadeIn_0.5s_ease-in-out]">
            <div className="flex justify-between items-center mb-6">
                <label className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" /> عدد تصميمات الجرافيك
                </label>
                <div className="flex items-center gap-2 bg-black/40 px-4 py-1.5 rounded-lg border border-purple-500/30">
                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-mono">
                        {count}
                    </span>
                    <span className="text-xs text-purple-300/50 font-bold uppercase tracking-wider mt-1">تصميم</span>
                </div>
            </div>

            <div className="relative h-12 flex items-center justify-center px-2">
                <div className="absolute w-full h-4 bg-gray-800 rounded-full overflow-hidden shadow-inner border border-white/5">
                    <div 
                        className="h-full bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all duration-200 ease-out"
                        style={{ width: `${sliderPercent}%` }}
                    />
                </div>
                <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={count}
                    onChange={(e) => onCountChange(parseInt(e.target.value))}
                    className="w-full relative z-20 purple-slider cursor-pointer opacity-0 hover:opacity-100 h-full"
                />
                 {/* Step Markers */}
                <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 flex justify-between px-[10px] pointer-events-none z-10">
                     {[...Array(10)].map((_, i) => {
                         const stepValue = (i + 1) * 5;
                         const isActive = stepValue <= count;
                         return (
                             <div 
                                key={i} 
                                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${isActive ? 'bg-white shadow-[0_0_8px_white] scale-125' : 'bg-white/10'}`}
                             ></div>
                         );
                     })}
                </div>
            </div>
        </div>
       )}
    </div>
  );
};

interface AddonsGridProps {
  config: PricingConfig;
  onToggle: (key: keyof PricingConfig) => void;
}

export const AddonsGrid: React.FC<AddonsGridProps> = ({ config, onToggle }) => {
  const items = [
    { key: 'strategyPlan', label: 'خطة الانطلاق', sub: 'المدير الرقمي للمشروع', icon: Map, color: 'text-teal-400', bg: 'bg-teal-500/20' },
    { key: 'production', label: 'ملفات المصانع', sub: 'Tech Packs جاهزة', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { key: 'courses', label: 'أكاديمية البراند', sub: 'كورسات إدارة وتسويق', icon: GraduationCap, color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    { key: 'supportTeam', label: 'فريق دعم 24/7', sub: 'مستشار شخصي معك', icon: Headphones, color: 'text-red-400', bg: 'bg-red-500/20' }
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
       {items.map((item: any) => (
          <div 
            key={item.key}
            onClick={() => onToggle(item.key)}
            className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg ${
              config[item.key as keyof PricingConfig] 
              ? 'bg-gray-800 border-primary-500/50 ring-1 ring-primary-500/30' 
              : 'bg-gray-900/30 border-transparent hover:bg-gray-800/50'
            }`}
          >
            <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config[item.key as keyof PricingConfig] ? item.bg : 'bg-gray-800'}`}>
                   <item.icon className={`w-5 h-5 ${config[item.key as keyof PricingConfig] ? item.color : 'text-gray-500'}`} />
                </div>
                <div>
                    <div className={`font-bold text-sm ${config[item.key as keyof PricingConfig] ? 'text-white' : 'text-gray-400'}`}>{item.label}</div>
                    <div className="text-[10px] text-gray-500">{item.sub}</div>
                </div>
            </div>
            <div className={`w-5 h-5 rounded-full border transition-all flex items-center justify-center ${config[item.key as keyof PricingConfig] ? 'bg-primary-500 border-primary-500' : 'border-gray-600'}`}>
                {config[item.key as keyof PricingConfig] && <Check size={12} className="text-white"/>}
            </div>
          </div>
       ))}
    </div>
  );
};

interface TeamManagerProps {
  partners: Partner[];
  selectedRole: PartnerRole;
  onRoleChange: (role: PartnerRole) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onToggleCourse: (id: string) => void;
  getRoleLabel: (role: PartnerRole) => string;
}

export const TeamManager: React.FC<TeamManagerProps> = ({ 
  partners, selectedRole, onRoleChange, onAdd, onRemove, onToggleCourse, getRoleLabel 
}) => {
  return (
    <div className="space-y-6">
       <div className="bg-gray-900/30 p-5 rounded-2xl border border-white/5">
         <div className="flex flex-col sm:flex-row gap-4 items-end sm:items-center">
           <div className="flex-1 w-full">
             <label className="text-xs text-gray-500 mb-1 block">دور الشريك</label>
             <div className="relative">
                <select 
                  value={selectedRole}
                  onChange={(e) => onRoleChange(e.target.value as PartnerRole)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent hover:border-white/20 transition-colors appearance-none"
                >
                  <option value="Marketer">مسوق (Marketer)</option>
                  <option value="Designer">مصمم (Designer)</option>
                  <option value="Operations">مدير تشغيل (Ops Manager)</option>
                </select>
                <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
             </div>
           </div>
           <button 
             onClick={onAdd}
             className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all border border-white/10 hover:shadow-lg hover:scale-105 active:scale-95"
           >
             <UserPlus size={18} className="text-accent" /> إضافة شريك
           </button>
         </div>
       </div>

       {/* Partners List */}
       {partners.length > 0 && (
         <div className="space-y-3">
           {partners.map((partner) => (
             <div key={partner.id} className="flex items-center justify-between bg-gray-800 p-4 rounded-xl border border-white/5 animate-[fadeIn_0.3s_ease-in-out]">
               <div className="flex items-center gap-4">
                 <img 
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${partner.role}&backgroundColor=c0aede`} 
                    className="w-10 h-10 rounded-full bg-gray-700 border border-white/10" 
                    alt={partner.role} 
                 />
                 <div>
                    <div className="text-sm font-bold text-white">{getRoleLabel(partner.role)}</div>
                    <div className="text-[10px] text-gray-400">حساب فرعي</div>
                 </div>
               </div>
               
               <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer select-none group bg-black/20 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10">
                    <input 
                      type="checkbox" 
                      checked={partner.courses}
                      onChange={() => onToggleCourse(partner.id)}
                      className="accent-accent w-4 h-4 rounded cursor-pointer"
                    />
                    <span className="flex items-center gap-1"><GraduationCap size={14}/> الكورسات</span>
                  </label>
                  <button 
                    onClick={() => onRemove(partner.id)}
                    className="text-red-400/70 hover:text-red-400 p-2 rounded-lg hover:bg-red-400/10 transition-all hover:scale-110 active:scale-90"
                  >
                    <Trash2 size={18} />
                  </button>
               </div>
             </div>
           ))}
         </div>
       )}
    </div>
  );
};

interface PricingSummaryProps {
  config: PricingConfig;
  displayPrice: number;
  originalPrice: number;
  isPricePulse: boolean;
  onCheckout: () => void;
  getRoleLabel: (role: PartnerRole) => string;
}

export const PricingSummary: React.FC<PricingSummaryProps> = ({ 
  config, displayPrice, originalPrice, isPricePulse, onCheckout, getRoleLabel 
}) => {
  return (
    <div className="lg:sticky lg:top-24 bg-surface/95 backdrop-blur-xl border-t lg:border-t-0 lg:border-r border-white/10 p-6 xl:p-8 flex flex-col h-auto lg:h-[calc(100vh-6rem)] lg:rounded-3xl lg:m-4 lg:shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
            <div className="relative">
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=Founder&backgroundColor=f59e0b`} className="w-14 h-14 rounded-full border-2 border-accent bg-gray-800 shadow-lg" alt="Founder" />
                <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 border border-gray-900">
                    <Check size={10} className="text-black stroke-[4]" />
                </div>
            </div>
            <div>
                <div className="font-bold text-white text-lg">باقتك المخصصة</div>
                <div className="text-xs text-gray-400">جاهزة للتنفيذ فوراً</div>
            </div>
        </div>

        {/* Receipt Items */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4 mb-6">
            {/* Item Row */}
            <div className="flex items-center justify-between text-sm group">
                <div className="flex items-center gap-3 text-white">
                    <div className="w-6 h-6 rounded bg-green-500/20 flex items-center justify-center text-green-400"><Check size={14} /></div>
                    <span>حساب المدير (أنت)</span>
                </div>
                <div className="h-px bg-white/10 flex-1 mx-3 dashed-line"></div>
                <div className="text-gray-400 font-mono text-xs">Included</div>
            </div>

            <div className="flex items-center justify-between text-sm group">
                <div className="flex items-center gap-3 text-white">
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${config.storeType === '3d' ? 'bg-primary-500/20 text-primary-400' : 'bg-gray-700 text-gray-400'}`}>
                        {config.storeType === '3d' ? <Cuboid size={14} /> : <Box size={14} />}
                    </div>
                    <span>{config.storeType === '3d' ? 'متجر 3D Immersive' : 'متجر Standard'}</span>
                </div>
            </div>

            {config.customDomain && (
                <div className="flex items-center justify-between text-sm animate-[fadeIn_0.3s]">
                    <div className="flex items-center gap-3 text-blue-300">
                    <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center"><Globe size={14} /></div>
                    <span className="truncate max-w-[120px]" dir="ltr">{config.domainName ? `${config.domainName}.com` : 'دومين خاص'}</span>
                    </div>
                </div>
            )}

            {config.needDesigns && (
                <div className="flex items-center justify-between text-sm animate-[fadeIn_0.3s]">
                    <div className="flex items-center gap-3 text-purple-300">
                    <div className="w-6 h-6 rounded bg-purple-500/20 flex items-center justify-center"><Palette size={14} /></div>
                    <span>{config.designCount} تصميم جرافيك</span>
                    </div>
                </div>
            )}

            {/* Add-ons List */}
            {['strategyPlan', 'production', 'courses', 'supportTeam'].map(key => config[key as keyof PricingConfig] && (
                <div key={key} className="flex items-center justify-between text-sm animate-[fadeIn_0.3s]">
                    <div className="flex items-center gap-3 text-gray-300">
                        <div className="w-6 h-6 rounded bg-gray-800 flex items-center justify-center"><Check size={12} /></div>
                        <span>
                        {key === 'strategyPlan' && 'خطة الانطلاق'}
                        {key === 'production' && 'ملفات Tech Packs'}
                        {key === 'courses' && 'الأكاديمية'}
                        {key === 'supportTeam' && 'فريق الدعم'}
                        </span>
                    </div>
                </div>
            ))}

            {/* Partners List */}
            {config.partners.map((partner) => (
                <div key={partner.id} className="flex items-center justify-between text-sm animate-[fadeIn_0.3s]">
                    <div className="flex items-center gap-3 text-white">
                        <div className="w-6 h-6 rounded bg-gray-700 flex items-center justify-center"><Users size={12} /></div>
                        <span>شريك: {getRoleLabel(partner.role)}</span>
                    </div>
                </div>
            ))}
        </div>

        {/* Footer Total */}
        <div className="mt-auto relative z-10 pt-6 border-t border-white/10 bg-gradient-to-t from-surface via-surface to-transparent">
            <div className="flex justify-between items-end mb-2">
                <span className="text-gray-400 text-sm">الإجمالي النهائي</span>
                {config.storeType === '3d' && <span className="text-[10px] text-primary-400 bg-primary-500/10 px-2 py-0.5 rounded">PRO Plan</span>}
            </div>
            
            <div className="flex flex-col items-start gap-1 mb-6">
                <div className="flex items-center gap-3">
                    <span className="text-lg text-gray-500 line-through decoration-red-500 decoration-2 opacity-60">{originalPrice} ج.م</span>
                    <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">وفرت 60%</span>
                </div>
                <div className="flex items-center gap-1 w-full">
                    <span className={`text-5xl font-display font-bold text-white tracking-tighter tabular-nums transition-all duration-300 transform ${isPricePulse ? 'scale-105 text-accent' : ''}`}>
                        {displayPrice}
                    </span>
                    <span className="text-xl text-gray-500 font-bold mt-3">ج.م</span>
                </div>
            </div>

            <button 
                onClick={onCheckout}
                className="w-full group relative overflow-hidden bg-white text-black font-black py-4 rounded-xl shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all transform hover:-translate-y-1 active:scale-[0.98]"
            >
                <span className="relative z-10 flex items-center justify-center gap-2">
                    ابدأ مشروعك الآن 🚀
                </span>
                <div className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </button>
            <p className="text-center text-[10px] text-gray-600 mt-3 flex justify-center gap-2">
                <ShieldCheck size={12} /> ضمان استرداد الأموال لمدة 30 يوم
            </p>
        </div>
    </div>
  );
};
