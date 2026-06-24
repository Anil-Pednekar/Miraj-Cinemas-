import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Zap, Ticket, Gift, Bell, Star, QrCode } from 'lucide-react';

interface DownloadAppProps {
  theme: 'dark' | 'light';
}

export default function DownloadApp({ theme }: DownloadAppProps) {
  const isDark = theme === 'dark';

  const benefits = [
    {
      icon: Zap,
      title: 'Faster Ticket Booking',
      desc: 'Skip the queues and book premium recliner seats in just 3 taps.',
    },
    {
      icon: Gift,
      title: 'Exclusive App Offers',
      desc: 'Access app-only companion food deals and bogo ticket promotions.',
    },
    {
      icon: Ticket,
      title: 'Seamless Digital Tickets',
      desc: 'Scan secure QR codes directly at our gates - no physical printouts.',
    },
    {
      icon: Star,
      title: 'Miraj Club Reward Points',
      desc: 'Earn 10% cash value reward points on every transaction automatically.',
    },
    {
      icon: Bell,
      title: 'Instant Notifications',
      desc: 'Get immediate notices about upcoming blockbusters, pre-sales and showtimes.',
    },
  ];

  return (
    <section
      className={`relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 border-t border-b transition-all duration-300 ${
        isDark
          ? 'border-neutral-900 bg-black/60 text-white'
          : 'border-zinc-200 bg-zinc-50 text-zinc-900'
      }`}
      id="download-app-promo-section"
    >
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 h-[350px] w-[350px] rounded-full bg-amber-400/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Block: App Copy and Benefits */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-500 border border-amber-500/20">
                <Smartphone className="h-4 w-4" /> MIRAJ CINEMAS MOBILE APP
              </span>
              <h2 className="font-serif text-3xl font-black tracking-tight sm:text-5xl">
                Download the <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                  MIRAJ CINEMAS
                </span> App
              </h2>
              <p className={`text-sm md:text-base leading-relaxed max-w-xl ${
                isDark ? 'text-neutral-400' : 'text-zinc-600'
              }`}>
                Elevate your movie nights with our fully upgraded mobile application. Access faster booking engines, exclusive food combo offers, secure paperless tickets, and personalized movie recommendations.
              </p>
            </div>

            {/* Benefits List */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {benefits.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`flex gap-3.5 p-4 rounded-2xl border transition-all ${
                      isDark
                        ? 'border-neutral-800/80 bg-neutral-900/40 hover:border-amber-500/20'
                        : 'border-zinc-200/80 bg-white hover:border-amber-500/30 shadow-sm'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-tight">{b.title}</h4>
                      <p className={`mt-1 text-xs leading-relaxed ${
                        isDark ? 'text-neutral-400' : 'text-zinc-500'
                      }`}>
                        {b.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Block: Phone Mockup & App Store Badges */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-8">
            <div className="relative">
              {/* Outer Decorative Rings */}
              <div className="absolute inset-0 -m-8 rounded-full border border-amber-500/10 animate-[spin_40s_linear_infinite] pointer-events-none" />
              <div className="absolute inset-0 -m-16 rounded-full border border-dashed border-amber-500/5 animate-[spin_60s_linear_infinite] pointer-events-none" />

              {/* Phone Mockup Case */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                className={`relative w-72 h-[480px] rounded-[40px] border-4 p-3 shadow-2xl overflow-hidden ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 shadow-black/80'
                    : 'border-zinc-300 bg-white shadow-zinc-300/40'
                }`}
              >
                {/* Speaker Grill & Notch */}
                <div className={`absolute top-2 left-1/2 -translate-x-1/2 h-4 w-28 rounded-full z-20 flex items-center justify-center gap-1.5 ${
                  isDark ? 'bg-neutral-900' : 'bg-zinc-200'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-neutral-800' : 'bg-zinc-300'}`} />
                  <div className={`w-10 h-1 rounded-full ${isDark ? 'bg-neutral-800' : 'bg-zinc-300'}`} />
                </div>

                {/* Simulated Screen Interface */}
                <div className={`w-full h-full rounded-[30px] overflow-hidden p-4 relative flex flex-col justify-between ${
                  isDark ? 'bg-neutral-900' : 'bg-zinc-100'
                }`}>
                  {/* Top Bar */}
                  <div className="flex justify-between items-center text-[9px] font-bold text-neutral-500 pt-1">
                    <span>9:41 AM</span>
                    <span className="text-amber-500 font-serif">MIRAJ</span>
                    <div className="flex gap-1 items-center">
                      <div className="w-2.5 h-1.5 bg-neutral-500 rounded-sm" />
                    </div>
                  </div>

                  {/* App UI Elements */}
                  <div className="flex-1 flex flex-col justify-center items-center text-center py-6 space-y-4">
                    {/* Tiny Poster Carousel */}
                    <div className="relative w-36 h-48 rounded-2xl overflow-hidden border border-amber-500/20 shadow-md">
                      <img
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80"
                        alt="app screen"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-2.5 text-left">
                        <span className="text-[7px] font-bold uppercase tracking-wider text-amber-400">NOW SHOWING</span>
                        <p className="text-[9px] font-black text-white leading-tight mt-0.5">AETHERION</p>
                      </div>
                    </div>

                    {/* Quick Button */}
                    <div className="w-full max-w-[160px] rounded-xl bg-amber-500 py-2.5 px-3 shadow-lg shadow-amber-500/20 flex items-center justify-between text-[10px] font-black text-black">
                      <span>QUICK TICKET</span>
                      <Smartphone className="h-3 w-3" />
                    </div>
                  </div>

                  {/* App Navigation bar */}
                  <div className={`h-10 rounded-2xl px-4 flex justify-around items-center border ${
                    isDark ? 'bg-neutral-950 border-neutral-800/60' : 'bg-white border-zinc-200'
                  }`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                  </div>
                </div>

                {/* Ambient glow on phone */}
                <div className="absolute inset-0 -z-10 bg-amber-500/10 blur-[20px] pointer-events-none" />
              </motion.div>

              {/* Floating QR Code Plate */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.3 }}
                className={`absolute -bottom-6 -right-10 p-4 rounded-2xl border flex flex-col items-center gap-1.5 shadow-xl transition-all ${
                  isDark ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
                }`}
              >
                <div className="h-14 w-14 p-1 bg-white rounded-lg border border-neutral-200 flex items-center justify-center">
                  <QrCode className="h-full w-full text-black" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider text-amber-500">Scan to Download</span>
                <span className="text-[8px] text-neutral-400 text-center leading-none">Compatible iOS & Android</span>
              </motion.div>
            </div>

            {/* App Store Download buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm justify-center items-center">
              {/* Apple Store Button */}
              <button
                className={`flex items-center gap-3 rounded-2xl px-5 py-3 border transition-all active:scale-95 w-full sm:w-auto justify-center ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-900'
                    : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 shadow-sm'
                }`}
                id="app-store-apple"
              >
                <svg className="h-5 w-5 fill-current shrink-0 text-amber-500" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.1.03 1.03 1.05 2.82-1.33z" />
                </svg>
                <div className="text-left leading-none">
                  <p className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider">Download on the</p>
                  <p className="text-sm font-black mt-0.5">App Store</p>
                </div>
              </button>

              {/* Google Play Button */}
              <button
                className={`flex items-center gap-3 rounded-2xl px-5 py-3 border transition-all active:scale-95 w-full sm:w-auto justify-center ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-900'
                    : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 shadow-sm'
                }`}
                id="app-store-google"
              >
                <svg className="h-5 w-5 fill-current shrink-0 text-amber-500" viewBox="0 0 24 24">
                  <path d="M3.609 1.814L13.783 12 3.609 22.186A2.32 2.32 0 013 20.493V3.507c0-.666.223-1.258.609-1.693zm11.237 9.143l3.223-1.84c1.196-.682 1.196-1.8 0-2.482l-3.223-1.84L11.3 8.356l3.546 2.601zM4.682 1.077l10.158 5.797-2.617 1.921L4.682 1.077zM12.223 15.2l2.617 1.921L4.682 22.923l7.541-7.723z" />
                </svg>
                <div className="text-left leading-none">
                  <p className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider">Get it on</p>
                  <p className="text-sm font-black mt-0.5">Google Play</p>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
