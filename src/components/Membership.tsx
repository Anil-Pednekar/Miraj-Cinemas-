import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, Gift, Coffee, Flame, CheckCircle, Award } from 'lucide-react';

interface MembershipProps {
  theme?: 'dark' | 'light';
}

export default function Membership({ theme = 'dark' }: MembershipProps) {
  const [joinedPlan, setJoinedPlan] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const isDark = theme === 'dark';

  const tiers = [
    {
      id: 'silver',
      name: 'Silver Cinephile',
      price: 'Free',
      period: 'lifetime',
      description: 'Unlock standard booking perks, point collections, and digital tickets.',
      benefits: [
        'Collect 5% Loyalty points on all tickets',
        'Complimentary digital ticket sharing',
        'Standard customer assistance',
        'Exclusive cinema newsletters'
      ],
      cta: 'Join Silver Club',
      tag: 'CINEPHILE'
    },
    {
      id: 'gold',
      name: 'Miraj Gold Club',
      price: '₹999',
      period: 'yearly',
      description: 'Unleash elite cinema privileges, concession discounts, and special birthday treats.',
      benefits: [
        'Collect 10% loyalty points back',
        '1 Free Ticket on your Birthday',
        'Flat 10% off F&B Concessions',
        'Early ticket access (12 hours ahead)',
        'Dedicated hotline support'
      ],
      cta: 'Get Gold Access',
      tag: 'BEST VALUE',
      popular: true
    },
    {
      id: 'platinum',
      name: 'Miraj Platinum Luxe',
      price: '₹2,499',
      period: 'yearly',
      description: 'The ultimate royal status. Unlimited luxury loungers, butler alerts, and 0% booking fees.',
      benefits: [
        'Collect 15% loyalty points back',
        '1 Free Ticket EVERY MONTH',
        'Flat 20% off Gourmet Concessions',
        'early seat reserves (48 hours early)',
        'Zero convenience fees ever',
        'Access to Directors Cut lounges',
        'In-seat butler alert button'
      ],
      cta: 'Become Royal Elite',
      tag: 'ROYALTY'
    }
  ];

  const benefitsTimeline = [
    {
      title: 'Initiate Your Club Account',
      description: 'Establish your Royal profile in seconds. All standard details sync with booking histories.',
      icon: Shield
    },
    {
      title: 'Advance Reserve Tickets',
      description: 'Lock in premier recliners and VIP Suites 48 hours before the general public.',
      icon: Flame
    },
    {
      title: 'Savor Custom Gastronomy',
      description: 'Relish hand-delivered, hot gourmet popcorn, flatbreads, and freshly brewed coffees.',
      icon: Coffee
    },
    {
      title: 'Claim Special rewards',
      description: 'Sip complimentary luxury birthday bubbles and gather massive points for free viewings.',
      icon: Gift
    }
  ];

  const handleJoinPlan = (plan: string) => {
    setJoinedPlan(plan);
    setTimeout(() => {
      setJoinedPlan(null);
      setSuccessToast('Congratulations! You have successfully upgraded your Miraj Cinemas membership.');
      setTimeout(() => setSuccessToast(null), 4500);
    }, 2000);
  };

  return (
    <div className={`relative min-h-screen px-4 py-16 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="membership-page-view">
      
      {/* Decorative backdrop spotlight glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 h-[350px] w-[350px] rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className={`border-b pb-6 mb-12 text-center max-w-2xl mx-auto ${
          isDark ? 'border-neutral-900' : 'border-zinc-200'
        }`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 dark:text-amber-400 mb-3">
            <Award className="h-3.5 w-3.5 animate-pulse" />
            <span>Miraj Club Loyalty</span>
          </div>
          <h1 className={`font-serif text-3xl font-black tracking-tight sm:text-5xl ${
            isDark ? 'text-white' : 'text-zinc-900'
          }`}>
            Miraj Cinemas <span className="text-amber-500 dark:text-amber-400">Club Loyalty</span>
          </h1>
          <p className={`mt-3 text-sm ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
            A portal to extraordinary cinematic journeys. Elevate standard theater visits to luxurious getaways with our customized, high-tier membership plans.
          </p>
        </div>

        {/* Pricing Cards Comparison */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-6xl mx-auto mb-20">
          {tiers.map((tier) => {
            const isJoined = joinedPlan === tier.id;
            
            let cardColorClass = '';
            if (tier.id === 'silver') {
              cardColorClass = isDark
                ? 'border-neutral-800 bg-neutral-900/20 text-neutral-400'
                : 'border-zinc-200 bg-white text-zinc-600 shadow-sm';
            } else if (tier.id === 'gold') {
              cardColorClass = isDark
                ? 'border-amber-500/50 bg-amber-500/5 text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.1)]'
                : 'border-amber-400 bg-amber-500/5 text-amber-700 shadow-sm shadow-amber-500/5';
            } else {
              cardColorClass = isDark
                ? 'border-purple-500/50 bg-purple-500/5 text-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.1)]'
                : 'border-purple-400 bg-purple-500/5 text-purple-700 shadow-sm shadow-purple-500/5';
            }

            return (
              <motion.div
                key={tier.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 md:p-8 transition-all duration-300 ${cardColorClass}`}
                id={`membership-tier-${tier.id}`}
              >
                {/* Popular Corner Badge */}
                {tier.popular && (
                  <div className="absolute top-4 right-4 rounded-lg bg-amber-500 px-2.5 py-1 text-[9px] font-black uppercase text-black">
                    {tier.tag}
                  </div>
                )}
                {!tier.popular && (
                  <div className={`absolute top-4 right-4 rounded-lg px-2.5 py-1 text-[9px] font-bold uppercase ${
                    isDark ? 'bg-neutral-900 text-neutral-500' : 'bg-zinc-100 text-zinc-500'
                  }`}>
                    {tier.tag}
                  </div>
                )}

                <div>
                  <h3 className={`font-serif text-lg font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{tier.name}</h3>
                  <p className={`mt-2 text-xs line-clamp-2 leading-relaxed ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
                    {tier.description}
                  </p>

                  {/* Pricing Tag */}
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className={`font-serif text-4xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{tier.price}</span>
                    <span className="text-xs text-neutral-500">/ {tier.period}</span>
                  </div>

                  {/* Benefit Checkmarks */}
                  <ul className={`mt-8 space-y-3 border-t pt-6 text-xs ${
                    isDark ? 'border-neutral-900 text-neutral-300' : 'border-zinc-100 text-zinc-700'
                  }`}>
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <CheckCircle className={`h-4.5 w-4.5 shrink-0 ${tier.id === 'gold' ? 'text-amber-500' : tier.id === 'platinum' ? 'text-purple-500' : 'text-neutral-500'}`} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleJoinPlan(tier.id)}
                  disabled={isJoined}
                  className={`mt-8 w-full rounded-2xl py-3.5 text-xs font-black transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-black hover:scale-[1.02] active:scale-95 shadow-md shadow-amber-500/10'
                      : isDark
                        ? 'border border-neutral-800 bg-neutral-900/60 text-white hover:bg-neutral-800'
                        : 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100'
                  }`}
                  id={`membership-btn-${tier.id}`}
                >
                  {isJoined ? 'UPGRADING STATUS...' : tier.cta}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Benefits timeline block */}
        <div className={`max-w-4xl mx-auto pt-12 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
          <h2 className={`font-serif text-xl font-bold text-center mb-10 ${isDark ? 'text-white' : 'text-zinc-900'}`}>How Miraj Club Elevates Your Experience</h2>
          
          <div className={`relative border-l pl-6 sm:pl-8 space-y-8 max-w-2xl mx-auto ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
            {benefitsTimeline.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative">
                  {/* Timeline circular node */}
                  <div className={`absolute -left-[45px] top-1.5 flex h-9 w-9 items-center justify-center rounded-full border text-amber-500 ${
                    isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-white border-zinc-200 shadow-sm'
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className={`text-sm font-bold font-serif ${isDark ? 'text-white' : 'text-zinc-900'}`}>{item.title}</h3>
                    <p className={`mt-1.5 text-xs leading-relaxed ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Elegant Toast Alert */}
      {successToast && (
        <div className={`fixed top-24 left-1/2 z-50 -translate-x-1/2 rounded-2xl border px-6 py-4 text-xs font-bold shadow-[0_0_30px_rgba(212,175,55,0.25)] backdrop-blur-md flex items-center gap-3 animate-bounce ${
          isDark ? 'border-amber-500/30 bg-neutral-900/90 text-white' : 'border-amber-500/50 bg-white/95 text-zinc-900'
        }`}>
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-black">
            <CheckCircle className="h-4 w-4" />
          </div>
          <span className="tracking-wide">{successToast}</span>
        </div>
      )}

    </div>
  );
}
