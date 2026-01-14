
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Zap, ArrowRight, CheckCircle2, Star, 
  Briefcase, MessageCircle, Clock, ChevronDown, 
  Award, Sparkles, Target, TrendingUp, Quote, Landmark, CreditCard,
  FileText, Plane, MapPin, Scale, Wallet, Smartphone, Info, ListChecks,
  UserCheck
} from 'lucide-react';

const FORM_URL = "https://forms.gle/c8QVUR98JK7usCox6";

const FeatureCard = ({ icon: Icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) => (
  <div className="glass-card p-8 rounded-[2.5rem] group hover:border-emerald-500/40 transition-all duration-500">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${color}`}>
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const ValueItem = ({ title, desc }: { title: string, desc: string }) => (
  <div className="flex gap-4 group">
    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
      <CheckCircle2 size={16} className="text-emerald-400 group-hover:text-black transition-colors" />
    </div>
    <div>
      <h4 className="text-white font-bold text-lg mb-1">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

const TestimonialCard = ({ name, role, content }: { name: string, role: string, content: string }) => (
  <div className="glass-card p-8 rounded-[2rem] border-white/5 relative h-full">
    <Quote size={40} className="text-emerald-500/10 absolute top-4 right-6" />
    <div className="flex text-amber-400 gap-1 mb-4">
      {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
    </div>
    <p className="text-slate-300 mb-6 italic leading-relaxed text-base">"{content}"</p>
    <div className="flex items-center gap-4 border-t border-white/5 pt-4">
      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 font-bold uppercase text-xs">
        {name[0]}
      </div>
      <div>
        <p className="text-white font-bold text-sm">{name}</p>
        <p className="text-slate-500 text-[10px] uppercase font-black tracking-wider">{role}</p>
      </div>
    </div>
  </div>
);

export default function App() {
  const [salesCount, setSalesCount] = useState(1356);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const recentActivities = [
    "আরিফ হোসেন (রিয়াদ) এইমাত্র বইটি কিনেছেন",
    "মো: আবদুল্লাহ (ঢাকা) গাইডটি ডাউনলোড করেছেন",
    "সোহেল রানা (মক্কা) প্যাকটি সংগ্রহ করেছেন",
    "জসিম উদ্দিন (জেদ্দা) অর্ডার সম্পন্ন করেছেন",
    "হাসান আলী (দাম্মাম) গাইডটি সংগ্রহ করেছেন",
    "তানভীর আহমেদ (মদিনা) এইমাত্র পেমেন্ট করেছেন",
    "কামরুল ইসলাম (চট্টগ্রাম) বইটি ডাউনলোড করেছেন",
    "রিয়াজ মাহমুদ (মক্কা) এইমাত্র বইটি কিনেছেন",
    "শরিফুল ইসলাম (আল-খোবার) প্যাকটি নিয়েছেন",
    "সাইফুল ইসলাম (সিলেট) গাইডটি সংগ্রহ করেছেন",
    "মোস্তফা কামাল (জুবেল) অর্ডার সম্পন্ন করেছেন",
    "ইকবাল হোসেন (রিয়াদ) এইমাত্র পেমেন্ট করেছেন",
    "আবু বক্কর (কুমিল্লা) গাইডটি ডাউনলোড করেছেন",
    "জাকির হোসেন (তায়েফ) প্যাকটি সংগ্রহ করেছেন",
    "মিজানুর রহমান (খামিস মুশাইত) বইটি কিনেছেন",
    "রাশেদ খান (বরিশাল) গাইডটি নিয়েছেন",
    "মাসুম বিল্লাহ (জেদ্দা) এইমাত্র অর্ডার করেছেন",
    "মনির হোসেন (নাজরান) প্যাকটি সংগ্রহ করেছেন",
    "হুমায়ুন কবির (রংপুর) বইটি ডাউনলোড করেছেন",
    "ফারুক আহমেদ (তাবুক) গাইডটি সংগ্রহ করেছেন",
    "শামীম রেজা (ঢাকা) এইমাত্র পেমেন্ট করেছেন",
    "আতিকুর রহমান (রিয়াদ) প্যাকটি নিয়েছেন",
    "বোরহান উদ্দিন (মদিনা) গাইডটি সংগ্রহ করেছেন",
    "রাসেল আহমেদ (ফেনী) অর্ডার সম্পন্ন করেছেন",
    "জাহিদ হাসান (মক্কা) এইমাত্র বইটি কিনেছেন",
    "শাহিন আলম (জেদ্দা) গাইডটি ডাউনলোড করেছেন",
    "নাসির উদ্দিন (নোয়াখালী) প্যাকটি সংগ্রহ করেছেন",
    "জুবায়ের হোসেন (বুরাইদাহ) বইটির অর্ডার দিয়েছেন",
    "মাহমুদুল হাসান (রিয়াদ) গাইডটি সংগ্রহ করেছেন",
    "শফিকুর রহমান (যশোর) পেমেন্ট সম্পন্ন করেছেন",
    "আল-আমিন (হাফার আল-বাতিন) বইটি কিনেছেন",
    "রুহুল আমিন (গাজীপুর) গাইডটি ডাউনলোড করেছেন",
    "নুরুন্নবী (মক্কা) প্যাকটি সংগ্রহ করেছেন",
    "তারেক আজিজ (আভহা) অর্ডার সম্পন্ন করেছেন",
    "ওমর ফারুক (রিয়াদ) এইমাত্র গাইডটি নিয়েছেন",
    "ইসমাইল হোসেন (পাবনা) বইটি সংগ্রহ করেছেন",
    "বেলাল হোসেন (জিজান) পেমেন্ট করেছেন",
    "মাইনুল ইসলাম (জেদ্দা) গাইডটি ডাউনলোড করেছেন",
    "আশরাফুল ইসলাম (ময়মনসিংহ) প্যাকটি নিয়েছেন",
    "তৌহিদুল ইসলাম (মদিনা) এইমাত্র অর্ডার করেছেন",
    "কাসেম আলী (আল-খারজ) গাইডটি সংগ্রহ করেছেন",
    "রহমত উল্লাহ (বগুড়া) বইটি কিনেছেন",
    "খোরশেদ আলম (দাম্মাম) গাইডটি ডাউনলোড করেছেন",
    "সাদ্দাম হোসেন (কুষ্টিয়া) প্যাকটি সংগ্রহ করেছেন",
    "আরমান মালিক (রিয়াদ) অর্ডার সম্পন্ন করেছেন",
    "শাহাদাত হোসেন (মক্কা) এইমাত্র পেমেন্ট করেছেন",
    "লিটন মিয়া (টাঙ্গাইল) গাইডটি সংগ্রহ করেছেন",
    "মোশারফ হোসেন (আল-কাসিম) প্যাকটি নিয়েছেন",
    "রফিকুল ইসলাম (ঢাকা) বইটি ডাউনলোড করেছেন",
    "সুমন আহমেদ (জেদ্দা) এইমাত্র বইটি কিনেছেন"
  ];

  useEffect(() => {
    const triggerToast = () => {
      setSalesCount(prev => prev + 1);
      const randomActivity = recentActivities[Math.floor(Math.random() * recentActivities.length)];
      setToastMessage(randomActivity);
      setShowToast(true);
      
      // ৩০ সেকেন্ড পর হাইড হবে
      setTimeout(() => setShowToast(false), 30000);
    };

    // প্রথম বার ট্রিগার
    triggerToast();

    // প্রতি ৪০ সেকেন্ড পর নতুন টোস্ট আসবে (৩০ সেকেন্ড দেখাবে + ১০ সেকেন্ড অফ)
    const interval = setInterval(triggerToast, 40000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen selection:bg-emerald-500 selection:text-black">
      {/* Unique Social Proof Toast */}
      {showToast && (
        <div className="fixed top-28 left-6 z-[100] toast-slide pointer-events-none sm:pointer-events-auto">
          <div className="glass-card overflow-hidden rounded-2xl border-emerald-500/40 p-0 shadow-[0_0_30px_rgba(16,185,129,0.15)] max-w-[340px] w-full">
            <div className="flex items-center gap-4 p-5 pr-8 bg-slate-900/40">
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white shadow-lg">
                  <UserCheck size={24} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <ShieldCheck size={12} className="text-emerald-500" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-0.5">
                  <span className="text-emerald-400 text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 px-1.5 py-0.5 rounded">Verified Purchase</span>
                  <span className="text-slate-500 text-[9px] font-bold">Just now</span>
                </div>
                <p className="text-white text-[13px] font-bold leading-tight">{toastMessage}</p>
              </div>
            </div>
            {/* Animated Progress Bar */}
            <div className="h-1 bg-slate-800 w-full overflow-hidden">
              <div className="h-full bg-emerald-500 toast-progress" style={{ animationDuration: '30s' }} />
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between glass-card px-6 py-3 rounded-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="text-white" size={18} />
            </div>
            <span className="text-white font-black text-sm hidden sm:block uppercase tracking-tight">KSA Starter Pack</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-[10px] uppercase font-black text-emerald-400 tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Live: {salesCount} Students
            </div>
            <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2 rounded-full font-black text-xs transition-all active:scale-95 shadow-lg shadow-emerald-500/20">
              অর্ডার করুন
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-32 px-6">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto mb-40 text-center lg:text-left">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 space-y-10">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-bold uppercase tracking-widest">
                <Sparkles size={14} className="text-amber-400" />
                ২০২৫ সালের প্রিমিয়াম ডিজিটাল গাইড
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.2] text-glow">
                ভুল পথে নয়, শুরু হোক <br/>
                <span className="text-emerald-500">স্মার্ট ক্যারিয়ার</span>
              </h1>
              
              <p className="text-slate-400 text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                ভিসা, ইকামা থেকে শুরু করে বাজেট ম্যানেজমেন্ট — সৌদি আরবে আপনার প্রথম দিন থেকেই আত্মবিশ্বাসের পূর্ণাঙ্গ গাইড।
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-6">
                <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-premium px-12 py-6 rounded-2xl text-black font-black text-xl flex items-center justify-center gap-3 transition-transform active:scale-95">
                  সংগ্রহ করুন — ৳৫০
                  <ArrowRight size={24} />
                </a>
                <div className="flex items-center justify-center gap-4 px-8 py-4 rounded-2xl glass-card border-white/10">
                  <Landmark className="text-emerald-400" size={32} />
                  <div className="text-left">
                    <span className="text-white font-black text-lg block">রকেট ও ব্যাংক</span>
                    <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Payment Accepted</span>
                  </div>
                </div>
              </div>

              {/* Updated Trust Section (Removed Faces) */}
              <div className="flex items-center justify-center lg:justify-start pt-8 border-t border-white/5">
                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-amber-400/10 border border-amber-400/20 shadow-[0_0_20px_rgba(251,191,36,0.1)]">
                  <Award size={18} className="text-amber-400" />
                  <div className="flex text-amber-400 gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <div className="h-4 w-px bg-amber-400/30 mx-2" />
                  <span className="text-amber-400 text-[11px] font-black uppercase tracking-[0.15em]">Verified 5.0 Rating</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative floating">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-emerald-500/20 blur-[100px] rounded-full" />
                <div className="w-[300px] md:w-[420px] aspect-[3.2/4] glass-card rounded-[3rem] p-4 shadow-2xl relative z-10 border-white/20">
                  <div className="w-full h-full rounded-[2.5rem] overflow-hidden">
                    <img 
                      src="https://i.ibb.co/G4cVt57K/cover.png" 
                      alt="Guide Cover" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition / What's Inside */}
        <section className="max-w-7xl mx-auto mb-40">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-12">
              <div className="text-left">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">বইটিতে যা যা আছে</h2>
                <p className="text-slate-400 text-lg leading-relaxed">এই গাইডটি শুধুমাত্র কিছু তথ্য নয়, বরং আপনার প্রবাস জীবনের জন্য একটি কমপ্লিট ম্যাপ।</p>
              </div>
              <div className="grid sm:grid-cols-1 gap-8">
                <ValueItem 
                  title="১. ভিসা ও ডকুমেন্ট গাইড" 
                  desc="ভিসা স্ট্যাম্পিং থেকে শুরু করে বিএমইটি (BMET) কার্ড করার সঠিক নিয়ম।" 
                />
                <ValueItem 
                  title="২. এয়ারপোর্ট ও ইমিগ্রেশন" 
                  desc="এয়ারপোর্টে কী কী কাগজ লাগে এবং ইমিগ্রেশন পার হওয়ার সহজ কৌশল।" 
                />
                <ValueItem 
                  title="৩. পৌঁছানোর পরের কাজ" 
                  desc="সৌদি আরবে নামার পর প্রথম ৩ দিনে কী কী করতে হবে তার স্পষ্ট তালিকা।" 
                />
                <ValueItem 
                  title="৪. ইকামা ও শ্রম আইন" 
                  desc="ইকামা নবায়ন, কাফালা সিস্টেম এবং আপনার আইনি অধিকারের পূর্ণাঙ্গ ব্যাখ্যা।" 
                />
                <ValueItem 
                  title="৫. ব্যাংক ও রেমিট্যান্স" 
                  desc="নিজ নামে ব্যাংক অ্যাকাউন্ট খোলা এবং কম খরচে টাকা পাঠানোর স্মার্ট উপায়।" 
                />
                <ValueItem 
                  title="৬. খরচ কমানোর টিপস" 
                  desc="অল্প বেতনেও কীভাবে প্রতি মাসে মোটা অংকের টাকা সঞ্চয় করবেন তার গোপন টিপস।" 
                />
              </div>
            </div>
            
            <div className="glass-card p-10 md:p-16 rounded-[3rem] border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Award size={120} className="text-emerald-500" />
              </div>
              <h3 className="text-2xl font-black text-emerald-400 mb-8 flex items-center gap-3">
                <Info size={24} /> কেন এই গাইডটি সংগ্রহ করবেন?
              </h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="leading-relaxed"><strong className="text-white">দালাল থেকে সুরক্ষা:</strong> গাইডটি পড়লে আপনি নিজেই সব জানবেন, ফলে কেউ আপনাকে ঠকাতে পারবে না।</span>
                </li>
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="leading-relaxed"><strong className="text-white">সময় সাশ্রয়:</strong> বিভিন্ন অফিসে দৌড়াদৌড়ি না করে এক জায়গাতেই সব তথ্য পাবেন।</span>
                </li>
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="leading-relaxed"><strong className="text-white">আত্মবিশ্বাস:</strong> নতুন দেশে অজানা ভয় কাটিয়ে আপনি প্রথম দিন থেকেই আত্মবিশ্বাসী থাকবেন।</span>
                </li>
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span className="leading-relaxed"><strong className="text-white">আজীবন এক্সেস:</strong> একবার সংগ্রহ করলে ২০২৫ এর সকল আপডেট এবং প্রয়োজনীয় টিপস আজীবন আপনার কাছে থাকবে।</span>
                </li>
              </ul>
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <ListChecks size={24} />
                  </div>
                  <p className="text-slate-400 text-sm font-bold">৫০+ প্র্যাকটিক্যাল টিপস এবং জরুরি কন্টাক্ট লিস্ট সহ।</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="max-w-7xl mx-auto mb-40">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Target} 
              title="ভিসা ও ট্রাভেল" 
              desc="ভিসা স্ট্যাম্পিং থেকে শুরু করে বিএমইটি কার্ড এবং ট্রাভেল চেকলিস্ট।"
              color="bg-blue-500/10 text-blue-400"
            />
            <FeatureCard 
              icon={Briefcase} 
              title="কর্মক্ষেত্রের নিয়ম" 
              desc="সৌদি লেবার ল এবং কাজের পরিবেশ নিয়ে সম্পূর্ণ তথ্যবহুল আলোচনা।"
              color="bg-emerald-500/10 text-emerald-400"
            />
            <FeatureCard 
              icon={TrendingUp} 
              title="বাজেট ম্যানেজমেন্ট" 
              desc="অল্প বেতনেও কীভাবে স্মার্টলি সঞ্চয় করবেন তার গোপন কৌশল।"
              color="bg-amber-500/10 text-amber-400"
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="আইনি সচেতনতা" 
              desc="বিদেশে নিজের অধিকার রক্ষা করার জন্য প্রয়োজনীয় সকল আইনি টিপস।"
              color="bg-purple-500/10 text-purple-400"
            />
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto mb-40">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">সফল প্রবাসীদের অভিজ্ঞতা</h2>
            <p className="text-slate-500 font-medium">যারা এই গাইডটির মাধ্যমে উপকৃত হয়েছেন</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="কামরুল হাসান" 
              role="রিয়াদে নতুন প্রবাসী" 
              content="গাইডটি পড়ে আমি আগেভাগেই জানতে পেরেছি ওখানে গিয়ে কী কী করতে হবে। ব্যাংক অ্যাকাউন্ট খোলার প্রসেসটা খুব সহজ লেগেছে।" 
            />
            <TestimonialCard 
              name="সোহাগ রহমান" 
              role="জিদ্দা প্রবাসী" 
              content="৫০ টাকায় এমন গোছানো তথ্য পাওয়া অসম্ভব। রকেটে পেমেন্ট করার ১০ মিনিটের মধ্যেই গাইডটি পেয়েছি।" 
            />
            <TestimonialCard 
              name="মোঃ আবদুল্লাহ" 
              role="দাম্মাম প্রবাসী" 
              content="নতুন যারা সৌদি আসছেন, তাদের জন্য এটি একটি জীবন রক্ষাকারী গাইড। অনেক ভুল সিদ্ধান্ত থেকে বাঁচাবে।" 
            />
          </div>
        </section>

        {/* Offer Banner */}
        <section className="max-w-5xl mx-auto mb-40">
          <div className="glass-card relative p-12 md:p-24 rounded-[4rem] border-emerald-500/30 overflow-hidden text-center">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Landmark size={200} className="text-emerald-500" />
            </div>
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-black mb-12">
                <CreditCard size={16} /> ৫০% স্পেশাল ডিসকাউন্ট!
              </div>
              <h2 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight">৫০ টাকা বিনিয়োগ করুন!</h2>
              <div className="flex items-center justify-center gap-6 mb-12">
                <span className="text-slate-500 text-3xl md:text-5xl line-through decoration-emerald-500/50">৳১০০</span>
                <span className="text-white text-8xl md:text-[10rem] font-black leading-none tracking-tighter">৳৫০</span>
              </div>
              <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="btn-premium inline-flex items-center gap-6 px-16 py-8 rounded-[2.5rem] text-black font-black text-3xl shadow-2xl group transition-transform active:scale-95">
                এখনই নিন
                <Zap size={32} fill="currentColor" className="group-hover:scale-125 transition-transform" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto mb-40">
          <h2 className="text-3xl font-black text-white mb-12 text-center leading-tight">জিজ্ঞাসিত কিছু প্রশ্ন</h2>
          <div className="space-y-4">
            {[
              { q: "পেমেন্ট কীভাবে করব?", a: "আমাদের ফর্মের ভেতরে একটি রকেট নাম্বার এবং একটি ব্যাংক অ্যাকাউন্ট ডিটেইলস দেওয়া আছে। আপনি যেকোনো মাধ্যমে ৫০ টাকা পাঠিয়ে ট্রানজেকশন আইডি বা স্ক্রিনশট দিলেই হবে।" },
              { q: "গাইডটি কীভাবে পাব?", a: "পেমেন্ট কনফার্ম হওয়ার পর আপনার দেওয়া হোয়াটসঅ্যাপ বা ইমেইলে সরাসরি ডাউনলোড লিংক পাঠানো হবে।" },
              { q: "বিকাশ বা নগদ দিয়ে কি পেমেন্ট করা যাবে না?", a: "দুঃখিত, বর্তমানে আমরা শুধুমাত্র রকেট এবং সরাসরি ব্যাংক ট্রান্সফার গ্রহণ করছি।" },
              { q: "গাইডটিতে কী কী ফাইল থাকবে?", a: "এটি একটি হাই-রেজোলিউশন PDF গাইড যা যেকোনো ডিভাইসে অনায়াসে পড়া যায়।" },
              { q: "যদি গাইডটি না পাই তবে কী হবে?", a: "চিন্তার কোনো কারণ নেই। আমাদের ইমেইলে যোগাযোগ করলে আমরা ১৫ মিনিটের মধ্যে সমাধান করে দেব।" },
              { q: "এটি কি সব দেশের প্রবাসীদের জন্য?", a: "বর্তমানে এটি শুধুমাত্র সৌদি আরব (KSA) প্রবাসীদের জন্য বিশেষভাবে তৈরি করা হয়েছে।" }
            ].map((item, i) => (
              <details key={i} className="glass-card rounded-[2rem] group transition-all">
                <summary className="p-8 cursor-pointer flex justify-between items-center font-bold text-white list-none group-open:text-emerald-400">
                  {item.q}
                  <ChevronDown className="group-open:rotate-180 transition-transform text-slate-500" />
                </summary>
                <div className="px-8 pb-8 text-slate-400 font-medium leading-relaxed border-t border-white/5 pt-6">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-10 mb-12">
            <MessageCircle className="text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer" size={28} />
            <Landmark className="text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer" size={28} />
            <ShieldCheck className="text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer" size={28} />
          </div>
          <p className="text-slate-400 text-lg mb-4">যেকোনো সহায়তায়: <span className="text-white font-bold">athaurrahman110@gmail.com</span></p>
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em]">© ২০২৫ KSA WORK HELPER | অল রাইটস রিজার্ভড</p>
        </div>
      </footer>

      {/* Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:hidden z-50 bg-slate-950/80 backdrop-blur-3xl border-t border-white/10">
        <div className="flex items-center gap-4 max-w-sm mx-auto">
          <div className="flex-1">
            <div className="text-white font-black text-2xl">৳৫০ <span className="text-slate-500 text-sm font-normal line-through">৳১০০</span></div>
          </div>
          <a href={FORM_URL} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-400 text-black px-8 py-4 rounded-2xl font-black flex items-center gap-2 shadow-lg active:scale-95 transition-all">
            এখনই নিন <Zap size={18} fill="currentColor" />
          </a>
        </div>
      </div>
    </div>
  );
}
