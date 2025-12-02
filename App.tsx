
import React, { useState } from 'react';
import { 
  Box, 
  Briefcase, 
  Smile, 
  CheckCircle, 
  Users, 
  ArrowRight, 
  PlayCircle, 
  Star, 
  Cpu, 
  FileText, 
  AlertTriangle, 
  Check, 
  X, 
  HelpCircle, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Rocket, 
  Quote, 
  Calculator, 
  Download, 
  Lock, 
  MessageCircle,
  Palette,
  ShieldCheck,
  Zap,
  Clock,
  Layout,
  Cuboid,
  Scissors,
  Heart,
  Eye
} from 'lucide-react';
import PricingCalculator from './components/PricingCalculator';
import { Section, PrimaryButton, SecondaryButton, Badge } from './components/SharedComponents';

// --- Floating WhatsApp Component ---
const FloatingWhatsApp = () => (
  <a 
    href="https://wa.me/201015125926?text=مرحبا،%20أنا%20مهتم%20بمنجز%20أثر%20وأريد%20الاستفسار" 
    target="_blank" 
    rel="noopener noreferrer"
    // Updated position: higher on mobile (bottom-24) to avoid sticky pricing bar overlap if it existed, kept for safety
    className="fixed bottom-8 right-4 md:bottom-8 md:right-8 z-50 group transition-all duration-300"
  >
    <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>
    <div className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center relative">
      <MessageCircle size={32} fill="white" className="text-white" />
      <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
        تواصل معنا: 01015125926
      </span>
    </div>
  </a>
);

// --- Lead Magnet (Freebie) ---
const LeadMagnet = () => (
  <div className="bg-gradient-to-r from-gray-900 to-[#030712] border-y border-white/10 py-12 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"></div>
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex-1 text-right">
        <div className="inline-flex items-center gap-2 text-accent text-sm font-bold mb-2">
          <Lock size={14} /> هدية مجانية (قيمتها 500 جنيه)
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
          الدليل "الأسود" للمصانع ومكاتب الجملة 📓
        </h3>
        <p className="text-gray-400 text-sm md:text-base max-w-xl">
          لا تبدأ وانت "أعمى". حمل القائمة السرية لأفضل 50 مصنع ملابس في مصر يقبلون كميات صغيرة + أرقام موردين الأقمشة.
        </p>
      </div>
      <div className="flex-shrink-0 w-full md:w-auto">
        <button 
             onClick={() => window.open('https://wa.me/201015125926?text=أريد%20الدليل%20الأسود%20للمصانع%20مجانا', '_blank')}
             className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold py-3 px-8 rounded-xl hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
        >
          <Download size={18} /> تحميل الدليل مجاناً
        </button>
        <p className="text-xs text-center text-gray-500 mt-2">سيصلك فوراً عبر واتساب</p>
      </div>
    </div>
  </div>
);

// --- Problem Agitation (The Pain) ---
const ProblemAgitation = () => (
  <Section className="bg-[#030712]">
    <div className="max-w-4xl mx-auto text-center space-y-12">
      <div className="inline-block p-4 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
        <AlertTriangle className="w-12 h-12 text-red-500" />
      </div>
      <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
        هل تعبت من سماع جملة <br/>
        <span className="text-red-500">"أقل كمية 500 قطعة للموديل"؟</span>
      </h2>
      <div className="grid md:grid-cols-3 gap-6 text-right">
         <div className="bg-gray-900/50 p-6 rounded-2xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-2">المصانع تتجاهلك</h3>
            <p className="text-gray-400 text-sm">لأنك لا تملك Tech Packs احترافية، يعاملونك كهاوٍ وليس صاحب براند.</p>
         </div>
         <div className="bg-gray-900/50 p-6 rounded-2xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-2">العينات كارثية</h3>
            <p className="text-gray-400 text-sm">تدفع آلاف الجنيهات وتستلم منتجاً لا يشبه التصميم الذي في خيالك.</p>
         </div>
         <div className="bg-gray-900/50 p-6 rounded-2xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-2">التسويق يحرق أموالك</h3>
            <p className="text-gray-400 text-sm">تبدأ إعلانات بدون حساب دقيق لتكلفة القطعة والربح، فتخسر كل رأس مالك.</p>
         </div>
      </div>
    </div>
  </Section>
);

// --- The Story (The Reveal) ---
const TheStory = () => (
  <Section className="bg-gray-900/20 border-y border-white/5 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-900/10 to-transparent"></div>
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <Badge text="قصة قصيرة" />
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          كنت مكانك يوماً ما...
        </h2>
        <div className="space-y-4 text-gray-400 leading-relaxed">
           <p>
             منذ 3 سنوات، حاولت بدء براند ملابس. ذهبت للمصانع، ضحكوا عليّ عندما طلبت 50 قطعة.
             حاولت التصميم بنفسي، كانت النتيجة سيئة. صرفت كل مدخراتي على متجر إلكتروني لم يبعه أحد.
           </p>
           <p>
             أكتشفت السر: <strong className="text-white">السيستم (System)</strong>.
             البراندات الكبيرة لا تعتمد على الحظ. لديهم "نظام تشغيل". لديهم ملفات فنية دقيقة، حاسبات أرباح، وخطط تسويق.
           </p>
           <p>
             لذلك بنيت <strong className="text-accent">"منجز أثر"</strong>.
             ليس مجرد كورس، وليس مصنعاً. إنه <strong className="text-white">نظام التشغيل (OS)</strong> الذي كنت أتمنى لو امتلكته حين بدأت.
           </p>
        </div>
      </div>
      <div className="relative">
         <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full"></div>
         <div className="relative z-10 bg-gray-900 border border-white/10 p-8 rounded-3xl">
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">
                 <Quote className="text-white" size={20} />
               </div>
               <div>
                 <div className="font-bold text-white">منجز أثر</div>
                 <div className="text-xs text-gray-500">الحل المتكامل</div>
               </div>
            </div>
            <p className="text-xl font-display font-bold text-white leading-normal">
              "نحن لا نعطيك السمكة، ولا نعلمك الصيد فقط.. نحن نعطيك المركب، والشبكة، والخريطة."
            </p>
         </div>
      </div>
    </div>
  </Section>
);

// --- Profit Simulator (Tripwire Product - 300 EGP) ---
const ProfitSimulator = () => {
  const [cost, setCost] = useState(150);
  const [price, setPrice] = useState(450);
  const [ads, setAds] = useState(50);
  
  const profitPerPiece = price - cost - ads;
  const monthlyProfit = profitPerPiece * 100; // Assuming 100 sales

  return (
    <Section className="bg-gray-900/30 border-y border-white/5">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Badge text="الخطوة الأولى: أداة التخطيط المالي" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            قبل ما تصرف جنيه.. <br />
            <span className="text-accent">احسب هتكسب كام!</span>
          </h2>
          <p className="text-gray-400 mb-6 leading-relaxed">
            معظم البراندات بتفشل لأنها مش حاسبة "اقتصاديات القطعة الواحدة". 
            صممنا لك <strong className="text-white">تطبيق المحاسب الذكي</strong>.
            يدخلك في التفاصيل: تكلفة القماش، الخياطة، الهالك، وسعر النقرة في الإعلانات.
          </p>
          <ul className="space-y-3 mb-8 text-gray-300">
             <li className="flex gap-2"><Check size={18} className="text-green-500"/> حساب هامش الربح الصافي</li>
             <li className="flex gap-2"><Check size={18} className="text-green-500"/> توقع ميزانية الإعلانات اليومية</li>
             <li className="flex gap-2"><Check size={18} className="text-green-500"/> ملف Excel قابل للتصدير</li>
          </ul>
          
          <div className="flex items-center gap-4">
             <div className="text-3xl font-bold text-white">300 <span className="text-sm text-gray-500">ج.م</span></div>
             <button 
                onClick={() => window.open('https://wa.me/201015125926?text=أريد%20شراء%20تطبيق%20حاسبة%20الأرباح%20بـ300ج', '_blank')}
                className="bg-accent hover:bg-yellow-400 text-black font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)]"
             >
                شراء الأداة فقط
             </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">تدفع مرة واحدة - مدى الحياة</p>
        </div>

        {/* The Calculator UI */}
        <div className="bg-[#030712] p-8 rounded-3xl border border-gray-800 shadow-2xl relative">
          <div className="absolute -top-4 -left-4 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded shadow-lg transform -rotate-12">تجربة حية</div>
          
          <div className="space-y-6">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">تكلفة المنتج (قماش + تصنيع)</label>
              <input type="range" min="50" max="1000" value={cost} onChange={(e) => setCost(Number(e.target.value))} className="w-full accent-primary-500"/>
              <div className="text-right font-mono text-white">{cost} ج.م</div>
            </div>
            
            <div>
              <label className="text-xs text-gray-500 mb-1 block">سعر البيع للعميل</label>
              <input type="range" min="100" max="2000" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full accent-accent"/>
              <div className="text-right font-mono text-white">{price} ج.م</div>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-1 block">تكلفة بيع القطعة (إعلانات)</label>
              <input type="range" min="10" max="300" value={ads} onChange={(e) => setAds(Number(e.target.value))} className="w-full accent-red-500"/>
              <div className="text-right font-mono text-white">{ads} ج.م</div>
            </div>

            <div className="h-px bg-white/10 my-4"></div>

            <div className="grid grid-cols-2 gap-4">
               <div className="bg-gray-900 p-4 rounded-xl border border-white/5">
                  <div className="text-xs text-gray-400">صافي ربح القطعة</div>
                  <div className={`text-xl font-bold ${profitPerPiece > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {profitPerPiece} ج.م
                  </div>
               </div>
               <div className="bg-gray-900 p-4 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-accent/5"></div>
                  <div className="text-xs text-gray-400 relative z-10">الربح المتوقع (100 قطعة)</div>
                  <div className="text-xl font-bold text-white relative z-10">
                    {monthlyProfit.toLocaleString()} ج.م
                  </div>
               </div>
            </div>

            {/* Warning / Upsell Box */}
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mt-6 animate-pulse-slow">
              <div className="flex gap-3">
                <AlertTriangle className="text-red-500 shrink-0 mt-1" size={20} />
                <div className="space-y-2">
                   <p className="text-sm font-bold text-red-200">
                     ⚠️ توضيح هام جداً
                   </p>
                   <p className="text-xs text-gray-400 leading-relaxed">
                     هذه الحاسبة <span className="text-white font-bold">للتجربة البسيطة فقط</span>.
                     <br/>
                     التطبيق الكامل (بـ 300ج) يحتوي على <strong className="text-white">تفاصيل كثيرة جداً جداً</strong> تشمل:
                   </p>
                   <ul className="text-[10px] text-gray-500 list-disc list-inside grid grid-cols-2 gap-1">
                      <li>الهالك (Wastage)</li>
                      <li>الضرائب والجمارك</li>
                      <li>رواتب الفريق</li>
                      <li>كهرباء وتغليف وشحن</li>
                   </ul>
                   <p className="text-[10px] text-accent mt-1">
                     * لا تعتمد على هذه التجربة لبناء بزنس حقيقي.
                   </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Section>
  );
};

// --- Hero Component ---
const Hero = () => (
  <div className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-10">
    {/* Abstract Background Elements */}
    <div className="absolute inset-0 bg-[#030712]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-900/30 blur-[120px] rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-900/20 blur-[100px] rounded-full"></div>
    </div>

    {/* Grid Overlay */}
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

    <div className="container mx-auto px-4 z-10 text-center relative">
      {/* Brand Name Centered */}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-500 mb-6 drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
         منجز أثر
      </h2>

      <Badge 
        text="✨ خصم 60% لأول مرة - النظام المتكامل للموضة" 
        className="animate-pulse-slow border-accent/50 text-accent bg-accent/5 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
      />

      {/* Notion Style Team Avatars */}
      <div className="mb-12 mt-6 relative flex justify-center items-center">
         <div className="absolute inset-0 bg-primary-500/20 blur-[60px] rounded-full"></div>
         <div className="relative z-10 flex -space-x-8 space-x-reverse hover:space-x-reverse hover:-space-x-4 transition-all duration-500 py-4">
            {['Marketing', 'Design', 'Manager', 'Support'].map((seed, i) => (
               <div key={i} className="relative group/avatar transform hover:-translate-y-4 hover:scale-110 transition-all duration-300">
                  <img 
                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`} 
                    alt="Team Member" 
                    className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-[#030712] shadow-2xl bg-white"
                  />
                  {/* Tooltip for role */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/avatar:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-3 py-1.5 rounded border border-white/10 whitespace-nowrap z-20 shadow-lg">
                    {seed === 'Marketing' && 'مسوق محترف'}
                    {seed === 'Design' && 'مصمم جرافيك'}
                    {seed === 'Manager' && 'مدير مشروع'}
                    {seed === 'Support' && 'مستشار خاص'}
                  </div>
               </div>
            ))}
         </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black leading-tight mb-8 tracking-tight">
        <span className="block text-white mb-2">ابدأ براند الملابس الخاص بيك...</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-200 to-accent text-glow leading-normal py-2">بمساعدة فريق كامل في جيبك</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto mb-10 font-light">
         منجز أثر يبني لك متجر Shopify احترافي + يوفر لك شيتات المصانع (Tech Packs) + خطة الانطلاق + حقيبة أدوات المدير + تطبيق الصحة النفسية + تدريب متكامل على التسويق وصناعة المحتوى...
         <br className="my-2"/>
         <span className="text-accent font-bold bg-accent/10 px-2 py-1 rounded">وكل ده في باقة واحدة قابلة للتخصيص.</span>
      </p>

      {/* VSL Video Placeholder */}
      <div className="w-full max-w-4xl mx-auto mb-12 relative aspect-video bg-gray-900 rounded-3xl border border-white/10 shadow-2xl overflow-hidden group cursor-pointer hover:shadow-primary-500/20 transition-all duration-500">
         {/* Background / Thumbnail */}
         <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30"></div>
             {/* Abstract Shapes */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary-500/20 blur-3xl rounded-full"></div>
         </div>
         
         {/* Play Button & Overlay */}
         <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <div className="w-24 h-24 bg-accent/90 hover:bg-accent text-black rounded-full flex items-center justify-center pl-2 shadow-[0_0_40px_rgba(245,158,11,0.6)] transition-all duration-300 transform group-hover:scale-110 mb-6">
               <PlayCircle size={48} fill="currentColor" />
            </div>
            <p className="text-white font-bold text-lg md:text-xl px-4 py-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10 animate-pulse-slow">
              اضغط للمشاهدة: كيف يعمل النظام؟ (3 دقائق) 🎥
            </p>
         </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
        <PrimaryButton 
          glow 
          className="w-full sm:w-auto"
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          ابدأ مشروعك الآن <span className="inline-block animate-bounce">🚀</span>
        </PrimaryButton>
        <SecondaryButton 
          className="w-full sm:w-auto"
          onClick={() => window.open('https://wa.me/201015125926?text=أريد%20تجربة%20المستشار%20الشخصي%20مجاناً%20لمدة%203%20أيام', '_blank')}
        >
          جرّب مستشارك الشخصي مجانًا لمدة 3 أيام
        </SecondaryButton>
      </div>

      {/* Social Proof Strip with Cartoons */}
      <div className="mt-16 pt-8 border-t border-white/5 max-w-2xl mx-auto flex justify-center items-center gap-8 text-gray-500 text-sm">
        <div className="flex -space-x-4 space-x-reverse">
            {['Felix', 'Aneka', 'Mark', 'Jude'].map((seed, i) => (
              <img key={i} src={`https://api.dicebear.com/7.x/notionists/svg?seed=${seed}`} className="w-12 h-12 rounded-full border-4 border-[#030712] bg-indigo-100" alt="User" />
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-[#030712] bg-gray-800 flex items-center justify-center text-white font-bold text-xs">+500</div>
        </div>
        <div>
          <div className="flex text-accent mb-1">
             <Star size={16} fill="currentColor" />
             <Star size={16} fill="currentColor" />
             <Star size={16} fill="currentColor" />
             <Star size={16} fill="currentColor" />
             <Star size={16} fill="currentColor" />
          </div>
          <p>يثق بنا أكثر من 500 مؤسس براند</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Bento Grid Features (The 6 Services) ---
const BentoItem = ({ title, desc, icon: Icon, color, className = "", span = "", tooltip }: any) => (
  <div className={`group relative overflow-hidden rounded-3xl p-8 border border-white/10 bg-gray-900/40 hover:bg-gray-800/60 transition-all duration-500 hover:-translate-y-1 ${span} ${className}`}>
    {/* Hover Gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
    
    <div className="relative z-10 h-full flex flex-col">
      {/* Icon Container with Tooltip & Animated Check */}
      <div className="relative mb-6 w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 group/icon cursor-help">
        <Icon className="w-7 h-7 text-white" />
        
        {/* Animated Checkmark Badge */}
        <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1 opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 group-hover:rotate-12 transition-all duration-300 shadow-lg border-2 border-gray-900 z-20">
           <Check size={12} className="text-white stroke-[4]" />
        </div>
        
        {/* Tooltip */}
        <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-40 bg-gray-900 text-white text-[10px] font-bold py-2 px-3 rounded-lg opacity-0 invisible group-hover/icon:opacity-100 group-hover/icon:visible transition-all duration-300 pointer-events-none border border-white/20 shadow-xl z-50 text-center whitespace-normal">
            {tooltip}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
        {title}
      </h3>
      <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
        {desc}
      </p>
      
      {/* Removed Discover More button */}
    </div>

    {/* Decoration */}
    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-primary-500/20 transition-colors duration-500"></div>
  </div>
);

const CorePillars = () => {
  return (
    <Section className="bg-[#030712]">
      <div className="text-center mb-20">
        <Badge text="8 خدمات في نظام واحد" />
        <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
          منظومة النجاح الشاملة
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          كل ما تحتاجه من الألف إلى الياء، في اشتراك واحد.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
        
        <BentoItem 
          title="1. ملفات المصانع (Tech Packs)"
          desc="كتالوج فني كامل (باترون + قياسات + قماش) لتسليمه للمصنع وضمان الجودة."
          icon={FileText}
          color="from-pink-500 to-rose-500"
          tooltip="ضمان جودة التصنيع وعدم التلاعب"
        />

        <BentoItem 
          title="2. متجر Shopify احترافي"
          desc="متجر إلكتروني بتصميم عصري جاهز للبيع فوراً مع ربط بوابات الدفع."
          icon={Rocket}
          color="from-orange-500 to-amber-500"
          tooltip="ابدأ البيع فوراً بمظهر عالمي"
        />

         <BentoItem 
          title="3. جرافيك ديزاين"
          desc="فريق تصميمات محترف لتصميم المطبوعات والرسومات على الملابس واللوجو."
          icon={Palette}
          color="from-purple-500 to-indigo-500"
          tooltip="هوية بصرية تخطف الأنظار"
        />

        <BentoItem 
          title="4. تطبيق المحاسب الذكي"
          desc="يحسب لك تكلفة القطعة، التسعير، وميزانية الإعلانات لضمان الربح."
          icon={Calculator}
          color="from-blue-500 to-cyan-500"
          tooltip="احمِ أموالك من الخسارة"
        />

        <BentoItem 
          title="5. تطبيق رحلة البراند (Launch Plan)"
          desc="خطة زمنية تفاعلية تقودك من اختيار الاسم، مروراً بالتسويق، وحتى تحقيق أول 100 مبيعة بنجاح."
          icon={Users}
          color="from-teal-500 to-emerald-500"
          tooltip="خريطتك من الصفر إلى 100 عميل"
        />

         <BentoItem 
          title="6. حقيبة أدوات المدير (Toolkit)"
          desc="تعلم أهم 17 مهارة قيادية وإدارية (مثل اتخاذ القرار، التفاوض، وإدارة الفريق) لتتحول من هاوٍ إلى مدير تنفيذي محترف."
          icon={Briefcase}
          color="from-red-500 to-pink-500"
          tooltip="أدوات الإدارة الاحترافية في جيبك"
        />

         <BentoItem 
          title="7. تطبيق الصحة النفسية (Support)"
          desc="جلسات صوتية وتمارين لتقليل التوتر وزيادة التركيز، لأن صحتك النفسية هي وقود مشروعك."
          icon={Heart}
          color="from-rose-400 to-rose-600"
          tooltip="تخلص من القلق والضغط النفسي"
        />

         <BentoItem 
          title="8. كورس صناعة الملابس الاحترافي"
          desc="لأول مرة: كورس عملي يعلمك أسرار المهنة. كيف تفرق بين خامات الأقمشة، مراحل القص والخياطة، وكيف تستلم قطعة 'زيرو ديفو' من المصنع."
          icon={Scissors}
          color="from-amber-500 to-yellow-600"
          className="md:col-span-2 border border-accent/30 bg-accent/5"
          tooltip="افهم أسرار الصنعة كالمحترفين"
        />
      </div>
    </Section>
  );
};

// --- App Sneak Peek Section (New) ---
const AppSneakPeek = () => (
  <Section className="bg-[#030712] border-y border-white/5 relative overflow-hidden">
     <div className="text-center mb-12">
        <Badge text="حصرياً" />
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
          تسريب من داخل الأدوات والتطبيقات 🕵️‍♂️
        </h2>
        <p className="text-gray-400">نظرة سريعة على لوحة التحكم التي ستدير منها إمبراطوريتك</p>
     </div>
     <div className="max-w-5xl mx-auto relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-accent rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        
        {/* Video Player Placeholder */}
        <div className="relative aspect-video bg-gray-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center cursor-pointer hover:border-primary-500/30 transition-all">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
            
            {/* Animated Glow behind play button */}
            <div className="absolute w-32 h-32 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>

            {/* Play Button UI */}
            <div className="relative z-10 flex flex-col items-center gap-4 group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.4)] text-black">
                   <PlayCircle size={40} fill="currentColor" />
                </div>
                <div className="bg-black/50 backdrop-blur border border-white/10 px-4 py-2 rounded-full text-white font-bold text-sm">
                   اضغط لمشاهدة جولة في التطبيق (02:15)
                </div>
            </div>

            {/* Fake UI Elements for realism */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 opacity-50">
               <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-red-600"></div>
               </div>
               <div className="text-xs text-gray-400 font-mono">02:15</div>
            </div>
        </div>
     </div>
  </Section>
);

// --- Journey Section ---
const Journey = () => {
  const steps = [
    { title: 'تخصيص الباقة', desc: 'اختر التطبيقات وخدمة الجرافيك', icon: Box },
    { title: 'تفعيل لوحة التحكم', desc: 'احصل على كل الصلاحيات فوراً', icon: Layout },
    { title: 'استلام الـ Tech Packs', desc: 'احصل على ملفات المصانع جاهزة', icon: FileText },
    { title: 'إطلاق البراند', desc: 'متجر جاهز + خطة تسويق', icon: Rocket },
  ];

  return (
    <Section className="bg-[#030712]">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">كيف تبدأ الرحلة؟</h2>
        <p className="text-gray-400">4 خطوات تفصلك عن امتلاك براند احترافي</p>
      </div>

      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden md:block"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-800 border border-white/10 flex items-center justify-center mb-6 shadow-xl relative group hover:scale-110 transition-transform cursor-pointer">
                <step.icon className="text-primary-400 w-8 h-8" />
                <div className="absolute -inset-2 rounded-2xl bg-primary-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center border-4 border-[#030712]">{i+1}</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

// --- FAQ & Objections Section ---
const FAQObjections = () => {
  const faqs = [
     { q: "هل أحتاج خبرة سابقة في الملابس؟", a: "لا، تطبيق 'رحلة البراند' يعلمك كل شيء من الصفر، وملفات Tech Packs تغنيك عن الخبرة الفنية في التعامل مع المصانع." },
     { q: "هل التطبيقات تعمل على الموبايل؟", a: "نعم، جميع التطبيقات (الحسابات، الرحلة، الدعم النفسي) تعمل بكفاءة على هاتفك لتدير مشروعك من أي مكان." },
     { q: "ماذا لو لم أنجح؟", a: "لدينا ضمان استرداد أموال لمدة 30 يوم، وفريق دعم 24/7 يساعدك في حل أي مشكلة." },
     { q: "هل تصممون الملابس؟", a: "نحن نقدم خدمة 'جرافيك ديزاين' للطباعة والرسومات، ونوفر لك 'Tech Packs' (شيتات مواصفات) لأي موديل تريده." },
  ];

  return (
    <Section className="bg-gray-900/20">
      <div className="max-w-4xl mx-auto">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">أسئلة قد تدور في ذهنك</h2>
            <p className="text-gray-400">نكسر كل الشكوك لتبدأ بوضوح</p>
         </div>
         <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
               <div key={i} className="bg-gray-800/40 p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-colors">
                  <h4 className="text-white font-bold mb-2 flex gap-2"><HelpCircle size={18} className="text-primary-500 mt-1"/> {faq.q}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
               </div>
            ))}
         </div>
      </div>
    </Section>
  );
};

// --- Guarantee Section ---
const Guarantee = () => (
  <Section className="bg-[#030712]">
     <div className="max-w-4xl mx-auto bg-gradient-to-r from-gray-900 to-gray-800 p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="relative z-10 flex flex-col items-center">
           <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="text-accent w-10 h-10" />
           </div>
           <h2 className="text-3xl font-bold text-white mb-4">ضمان "راحة البال" الذهبي</h2>
           <p className="text-gray-300 max-w-2xl mb-8 leading-relaxed">
             نحن واثقون من نظامنا. إذا لم تشعر بفرق حقيقي في وضوح خطتك وقدرتك على التعامل مع المصانع خلال <strong className="text-white">30 يوماً</strong>، سنعيد لك اشتراكك بالكامل. بدون أسئلة معقدة.
           </p>
           <div className="flex gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
              <span>Risk Free</span> • <span>30 Days Money Back</span> • <span>Secure Payment</span>
           </div>
        </div>
     </div>
  </Section>
);

// --- Testimonials (Social Proof) ---
const Testimonials = () => {
  const reviews = [
    { name: 'أحمد كمال', role: 'مؤسس براند StreetWear', text: 'كنت تايه بين المصانع والمصممين. الـ Tech Packs اللي أخدتها من منجز أثر وفرت عليا شهور من العينات الغلط. المصنع فهم اللي أنا عايزه من أول مرة.', seed: 'Ahmed' },
    { name: 'سارة يوسف', role: 'مصممة عبايات', text: 'تطبيق المحاسب الذكي خلاني أعرف إن كنت بخسر في كل قطعة ببيعها بسبب مصاريف الإعلانات. ظبطت التسعير والآن أنا بكسب.', seed: 'Sara' },
    { name: 'كريم عز الدين', role: 'مؤسس منفرد', text: 'كنت خايف أبدأ لوحدي لأني مش بفهم في الإدارة، بس تطبيق OS المدير بيوجهني كل يوم أعمل ايه. فعلاً مساعد شخصي في جيبي.', seed: 'Karim' },
  ];

  return (
    <Section className="bg-[#030712]">
      <div className="text-center mb-16">
        <Badge text="قصص نجاح" />
        <h2 className="text-4xl font-bold text-white">ماذا يقول المؤسسون؟</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <div key={i} className="bg-gray-900/40 p-8 rounded-3xl border border-white/5 relative hover:bg-gray-800/60 transition-colors">
            <Quote className="absolute top-8 left-8 text-white/10 w-12 h-12" />
            <div className="flex items-center gap-4 mb-6">
              <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${review.seed}`} className="w-14 h-14 rounded-full bg-gray-800 border-2 border-white/10" alt={review.name} />
              <div>
                <div className="font-bold text-white">{review.name}</div>
                <div className="text-xs text-primary-400">{review.role}</div>
              </div>
            </div>
            <p className="text-gray-300 relative z-10 leading-relaxed">"{review.text}"</p>
            <div className="flex text-accent mt-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Decision Fork (The Closing) ---
const DecisionFork = () => (
  <Section className="bg-[#030712] !pb-0">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">أنت الآن عند مفترق طرق 🚦</h2>
        <p className="text-gray-400">لديك خياران لبناء مستقبلك في عالم الموضة</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* The Hard Way */}
        <div className="relative group p-8 rounded-3xl border border-red-500/20 bg-red-950/10 hover:bg-red-950/20 transition-all opacity-80 hover:opacity-100">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gray-900 rounded-full border border-red-500/30 flex items-center justify-center text-red-500">
             <AlertTriangle size={24} />
           </div>
           <h3 className="text-2xl font-bold text-white mb-4 text-center">الطريق التقليدي (الصعب)</h3>
           <ul className="space-y-4 text-gray-400 mb-8">
             <li className="flex gap-3"><X className="text-red-500 shrink-0" /> تضيع وقتك في البحث عن مصانع</li>
             <li className="flex gap-3"><X className="text-red-500 shrink-0" /> تخسر أموالك في عينات سيئة</li>
             <li className="flex gap-3"><X className="text-red-500 shrink-0" /> تسوق بدون خطة واضحة</li>
             <li className="flex gap-3"><X className="text-red-500 shrink-0" /> تشعر بالوحدة والضغط النفسي</li>
           </ul>
        </div>

        {/* The Smart Way */}
        <div className="relative group p-8 rounded-3xl border border-primary-500/50 bg-primary-900/10 hover:bg-primary-900/20 transition-all shadow-[0_0_50px_rgba(124,58,237,0.1)]">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary-600 rounded-full border border-white/20 flex items-center justify-center text-white shadow-lg shadow-primary-500/50">
             <Check size={24} />
           </div>
           <h3 className="text-2xl font-bold text-white mb-4 text-center">طريقة "منجز أثر" (الذكية)</h3>
           <ul className="space-y-4 text-gray-300 mb-8">
             <li className="flex gap-3"><Check className="text-green-400 shrink-0" /> ملفات Tech Packs جاهزة للتصنيع</li>
             <li className="flex gap-3"><Check className="text-green-400 shrink-0" /> متجر إلكتروني احترافي فوراً</li>
             <li className="flex gap-3"><Check className="text-green-400 shrink-0" /> مستشار شخصي وفريق دعم</li>
             <li className="flex gap-3"><Check className="text-green-400 shrink-0" /> ضمان استرداد الأموال 100%</li>
           </ul>
        </div>
      </div>

      <div className="mt-16 text-center pb-20">
         <PrimaryButton 
            glow 
            className="text-2xl py-6 px-16 w-full md:w-auto"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          >
            نعم، أريد الطريقة الذكية 🚀
         </PrimaryButton>
         <p className="text-gray-500 mt-4 text-sm">العرض متاح لفترة محدودة جداً</p>
      </div>
    </div>
  </Section>
);

// --- Footer ---
const Footer = () => (
  <footer className="bg-[#030712] border-t border-white/10 py-12 pb-32 md:pb-12">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-display font-bold text-white mb-4">منجز أثر</h3>
          <p className="text-gray-400 max-w-sm">
            نظام التشغيل المتكامل لبناء براندات الملابس. نساعدك تحول فكرتك لبراند حقيقي ومربح بأقل المخاطر.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-gray-400">
            <li><button onClick={() => window.scrollTo(0,0)} className="hover:text-primary-400">الرئيسية</button></li>
            <li><button onClick={() => document.getElementById('pricing')?.scrollIntoView()} className="hover:text-primary-400">الباقات</button></li>
            <li><a href="#" className="hover:text-primary-400">الشروط والأحكام</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
          <div className="flex gap-4">
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500 transition-colors"><Instagram size={20} className="text-white" /></a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500 transition-colors"><Twitter size={20} className="text-white" /></a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500 transition-colors"><Linkedin size={20} className="text-white" /></a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-600 text-sm border-t border-white/5 pt-8">
        © {new Date().getFullYear()} منجز أثر. جميع الحقوق محفوظة.
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden font-sans selection:bg-primary-500/30 selection:text-white">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#030712]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-2xl font-display font-bold text-white flex items-center gap-2">
            <Rocket className="text-primary-500" /> منجز أثر
          </div>
          <button 
             onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
             className="bg-accent hover:bg-yellow-400 text-black font-bold py-2 px-6 rounded-full text-sm shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all transform hover:scale-105"
          >
            ابدأ الآن 🚀
          </button>
        </div>
      </nav>

      <Hero />
      <LeadMagnet />
      <ProblemAgitation />
      <TheStory />
      <ProfitSimulator />
      <CorePillars />
      <AppSneakPeek />
      <Journey />
      <Testimonials />
      <FAQObjections />
      <Guarantee />
      
      {/* Pricing Section with Scroll Margin adjustment */}
      <div id="pricing" className="scroll-mt-24">
        <Section className="bg-[#030712]">
          <div className="text-center mb-16">
            <Badge text="باقات مرنة" />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              صمم باقتك بنفسك 🎛️
            </h2>
            <p className="text-gray-400">ادفع فقط مقابل الأدوات التي تحتاجها</p>
          </div>
          <PricingCalculator />
        </Section>
      </div>

      <DecisionFork />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
