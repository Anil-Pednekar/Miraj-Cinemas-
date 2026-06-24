import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Tag, Copy, Sparkles, CreditCard, Smartphone, CheckCircle } from 'lucide-react';
import { OFFERS } from '../data';

interface OffersProps {
  theme?: 'dark' | 'light';
}

export default function Offers({ theme = 'dark' }: OffersProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isDark = theme === 'dark';

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className={`relative min-h-screen px-4 py-16 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="offers-page-view">
      {/* Background radial effects */}
      <div className="absolute top-10 left-10 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className={`border-b pb-6 mb-12 text-center max-w-2xl mx-auto ${
          isDark ? 'border-neutral-900' : 'border-zinc-200'
        }`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-500 dark:text-amber-400 mb-3">
            <Sparkles className="h-3 w-3 animate-pulse" />
            <span>Exclusive Cinephile Deals</span>
          </div>
          <h1 className={`font-serif text-3xl font-black tracking-tight sm:text-5xl ${
            isDark ? 'text-white' : 'text-zinc-900'
          }`}>
            Miraj Cinemas <span className="text-amber-500 dark:text-amber-400">Offers & Benefits</span>
          </h1>
          <p className={`mt-3 text-sm ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
            Enjoy premium cinematic discounts, credit card cashback treats, and special membership BOGO deals designed to elevate your visits.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {OFFERS.map((offer) => {
            let iconColor = 'text-amber-500 dark:text-amber-400 border-amber-500/20 bg-amber-500/5';
            let Icon = Tag;

            if (offer.type === 'card') {
              Icon = CreditCard;
              iconColor = 'text-blue-500 dark:text-blue-400 border-blue-500/20 bg-blue-500/5';
            } else if (offer.type === 'wallet') {
              Icon = Smartphone;
              iconColor = 'text-emerald-500 dark:text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
            }

            return (
              <motion.div
                key={offer.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`group relative overflow-hidden rounded-3xl border p-5 md:p-6 transition-all duration-300 ${
                  isDark
                    ? 'border-neutral-900 bg-neutral-950 hover:border-amber-500/35'
                    : 'border-zinc-200 bg-white hover:border-amber-500/50 shadow-sm hover:shadow-md'
                }`}
                id={`offer-card-${offer.id}`}
              >
                {/* Widescreen visual background glow inside card */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-amber-500/5 blur-3xl transition duration-500 group-hover:bg-amber-500/15" />

                <div className="flex flex-col sm:flex-row gap-5 h-full relative z-10">
                  {/* Left Side: Category Icon & image placeholder */}
                  <div className={`relative aspect-video w-full sm:w-[140px] shrink-0 overflow-hidden rounded-2xl ${
                    isDark ? 'bg-neutral-900' : 'bg-zinc-100'
                  }`}>
                    <img
                      src={offer.imageUrl}
                      alt={offer.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute inset-0 ${isDark ? 'bg-neutral-950/20' : 'bg-zinc-900/10'}`} />
                    <div className={`absolute top-2.5 left-2.5 rounded-lg border p-1.5 backdrop-blur-sm ${iconColor}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Right Side: Details & Copy Code */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500">
                        {offer.type === 'membership' ? 'GOLD CLASS MEMB' : offer.type.toUpperCase() + ' PARTNER'}
                      </span>
                      <h3 className={`font-serif text-base font-bold mt-1 leading-snug ${
                        isDark ? 'text-white' : 'text-zinc-900'
                      }`}>
                        {offer.title}
                      </h3>
                      <p className={`text-xs mt-2 leading-relaxed ${
                        isDark ? 'text-neutral-400' : 'text-zinc-600'
                      }`}>
                        {offer.description}
                      </p>
                    </div>

                    {/* Copy action field */}
                    <div className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border p-2 pl-3 ${
                      isDark ? 'border-neutral-900 bg-neutral-900/40' : 'border-zinc-200 bg-zinc-50'
                    }`}>
                      <span className={`font-mono text-xs font-black uppercase tracking-wider ${
                        isDark ? 'text-amber-400 font-black' : 'text-amber-600 font-extrabold'
                      }`}>
                        CODE: {offer.code}
                      </span>
                      <button
                        onClick={() => handleCopyCode(offer.id, offer.code)}
                        className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                          copiedId === offer.id
                            ? 'bg-emerald-500 text-white'
                            : 'bg-amber-500 text-black hover:bg-amber-400'
                        }`}
                        id={`offer-btn-copy-${offer.id}`}
                      >
                        {copiedId === offer.id ? (
                          <>
                            <CheckCircle className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
