import React, { useState } from 'react';
import { Compass, Film, CreditCard, Sparkles, Popcorn, Mail, Phone, MapPin, ChevronDown, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onChangeTab: (tab: string) => void;
  theme: 'dark' | 'light';
}

export default function Footer({ onChangeTab, theme }: FooterProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const isDark = theme === 'dark';

  const faqs = [
    {
      q: 'Can I cancel or refund my Miraj Cinemas booking tickets?',
      a: 'Yes! Miraj Cinemas members can cancel tickets and obtain a full refund in their wallet up to 2 hours prior to the scheduled showtime. Zero fees are deducted.'
    },
    {
      q: 'What amenities does Miraj Cinemas offer?',
      a: 'Miraj Cinemas provides state-of-the-art auditoriums featuring fully-reclining plush chairs, Dolby Atmos spatial sound, crystal-clear projection, and an exquisite food concession menu.'
    },
    {
      q: 'Are outside food and drinks allowed in the theaters?',
      a: 'Outside food and drinks are not permitted due to hygiene and health compliance. However, we serve an exquisite, gourmet, chef-designed concession menu containing artisanal thin pizzas, caramel tubs, hazelnut cold lattes, and combos delivered straight to your recliners.'
    },
    {
      q: 'How does early ticket access work for loyalty club members?',
      a: 'Miraj Club members can book premium seats 12 hours ahead of the public, and Miraj Platinum members can book 48 hours ahead. Priority booking notifications are dispatched via email or SMS.'
    }
  ];

  const handleToggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <footer className={`relative pt-16 pb-12 transition-all duration-300 ${
      isDark
        ? 'border-t border-neutral-900 bg-neutral-950 text-white'
        : 'border-t border-zinc-200 bg-zinc-100 text-zinc-900'
    }`} id="main-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic FAQs Section inside Footer */}
        <div className="max-w-3xl mx-auto mb-16" id="faqs-accordion">
          <h3 className={`font-serif text-lg font-black text-center mb-6 uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            FREQUENTLY ASKED <span className="text-amber-500">QUESTIONS</span>
          </h3>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isExpanded = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden ${
                    isDark
                      ? 'border-neutral-900 bg-neutral-950'
                      : 'border-zinc-200 bg-white shadow-sm'
                  }`}
                >
                  <button
                    onClick={() => handleToggleFaq(idx)}
                    className={`flex w-full items-center justify-between p-4 text-left text-xs font-bold transition ${
                      isDark ? 'text-white hover:text-amber-400' : 'text-zinc-800 hover:text-amber-600'
                    }`}
                    id={`faq-btn-${idx}`}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-4 w-4 text-neutral-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                  {isExpanded && (
                    <div className={`p-4 pt-0 text-xs leading-relaxed border-t ${
                      isDark
                        ? 'text-neutral-400 border-neutral-900/50 bg-neutral-900/10'
                        : 'text-zinc-600 border-zinc-100 bg-zinc-50/50'
                    }`}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Links & Brand Grid */}
        <div className={`grid grid-cols-1 gap-8 md:grid-cols-4 border-t pt-12 ${
          isDark ? 'border-neutral-900' : 'border-zinc-200'
        }`}>
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-600 to-amber-300 p-0.5 shadow-md">
                <span className="font-serif text-sm font-bold text-black">M</span>
              </div>
              <span className={`font-sans text-sm font-black tracking-widest uppercase ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                MIRAJ<span className="text-amber-500 font-serif font-light">CINEMAS</span>
              </span>
            </div>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
              Experience movie nights in cinematic masterpieces. Miraj Cinemas blends state-of-the-art laser projection, Dolby Atmos sound, and premium reclining seats to create unforgettable memories.
            </p>

            {/* App download options */}
            <div className="space-y-2 pt-2">
              <span className={`text-[10px] uppercase font-bold tracking-widest block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>GET MIRAJ MOBILE APP</span>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#app-store"
                  className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 transition text-left ${
                    isDark ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-700' : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-sm'
                  }`}
                >
                  <svg className={`h-4 w-4 ${isDark ? 'text-white' : 'text-zinc-800'}`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.25.83C7.91,22,6.91,20.67,6.06,19.45,4.33,17,3,12.35,4.8,9.22c.88-1.55,2.47-2.53,4.2-2.56,1.31,0,2.54.91,3.35.91s2.26-1.12,3.81-.96a6.38,6.38,0,0,1,5,2.71,6.13,6.13,0,0,0-2.95,5.17c0,4.14,3.39,5.63,3.42,5.65A12.06,12.06,0,0,1,18.71,19.5ZM15.91,4.91a5.87,5.87,0,0,0,1.38-4.2A5.92,5.92,0,0,0,13.43,2.1,5.65,5.65,0,0,0,12,6.23,5.67,5.67,0,0,0,15.91,4.91Z" />
                  </svg>
                  <div className="leading-none">
                    <span className="block text-[8px] text-neutral-400 font-sans font-medium">Download on the</span>
                    <span className={`block text-xs font-black font-sans mt-0.5 ${isDark ? 'text-white' : 'text-zinc-850'}`}>App Store</span>
                  </div>
                </a>
                <a
                  href="#google-play"
                  className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 transition text-left ${
                    isDark ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-700' : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-sm'
                  }`}
                >
                  <svg className={`h-4 w-4 ${isDark ? 'text-white' : 'text-zinc-800'}`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,5.27V18.73L16.55,12L3,5.27M17.87,11.33L19.82,12.3L17.87,13.27L16.55,12L17.87,11.33M3,3.15L17.15,10.22L13.12,12L3,3.15M3,20.85L13.12,12L17.15,13.78L3,20.85Z" />
                  </svg>
                  <div className="leading-none">
                    <span className="block text-[8px] text-neutral-400 font-sans font-medium">GET IT ON</span>
                    <span className={`block text-xs font-black font-sans mt-0.5 ${isDark ? 'text-white' : 'text-zinc-850'}`}>Google Play</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social icons */}
            <div className="space-y-2 pt-2">
              <span className={`text-[10px] uppercase font-bold tracking-widest block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>FOLLOW THE MOVEMENT</span>
              <div className="flex gap-2">
                <a href="#instagram" className={`flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-amber-500 hover:text-amber-500 ${isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-400' : 'bg-white border-zinc-200 text-zinc-500 shadow-sm'}`}>
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#facebook" className={`flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-amber-500 hover:text-amber-500 ${isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-400' : 'bg-white border-zinc-200 text-zinc-500 shadow-sm'}`}>
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#twitter" className={`flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-amber-500 hover:text-amber-500 ${isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-400' : 'bg-white border-zinc-200 text-zinc-500 shadow-sm'}`}>
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#youtube" className={`flex h-8 w-8 items-center justify-center rounded-xl border transition hover:border-amber-500 hover:text-amber-500 ${isDark ? 'bg-neutral-900 border-neutral-800 text-neutral-400' : 'bg-white border-zinc-200 text-zinc-500 shadow-sm'}`}>
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="space-y-3 text-xs">
            <h4 className={`font-serif font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-800'}`}>Explore Miraj</h4>
            <ul className={`space-y-2 ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
              <li><button onClick={() => onChangeTab('movies')} className="hover:text-amber-500">Now Showing Movies</button></li>
              <li><button onClick={() => onChangeTab('cinemas')} className="hover:text-amber-500">Cinemas</button></li>
              <li><button onClick={() => onChangeTab('offers')} className="hover:text-amber-500">Partner Offers & Deals</button></li>
              <li><button onClick={() => onChangeTab('events')} className="hover:text-amber-500">Live Stage Events</button></li>
              <li><button onClick={() => onChangeTab('membership')} className="hover:text-amber-500">Miraj Membership Club</button></li>
            </ul>
          </div>

          {/* Legal/Corporate Col */}
          <div className="space-y-3 text-xs">
            <h4 className={`font-serif font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-800'}`}>Corporate Perks</h4>
            <ul className={`space-y-2 ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
              <li><a href="#about" className="hover:text-amber-500">About Miraj Labs</a></li>
              <li><a href="#careers" className="hover:text-amber-500">Careers & Casting</a></li>
              <li><a href="#privacy" className="hover:text-amber-500">Privacy & Terms Policy</a></li>
              <li><a href="#contact" className="hover:text-amber-500">Corporate & Bulk Bookings</a></li>
              <li><a href="#feedback" className="hover:text-amber-500">Feedback Helpdesk</a></li>
            </ul>
          </div>

          {/* Contact details Col */}
          <div className="space-y-3 text-xs">
            <h4 className={`font-serif font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-800'}`}>Concierge desk</h4>
            <div className={`space-y-2.5 ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <span>+1800-419-MIRAJ (Support)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <span>concierge@mirajcinemas.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                <span>Level 12, Miraj Royal Towers, Mumbai</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright info */}
        <div className={`border-t mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] ${
          isDark ? 'border-neutral-900 text-neutral-500' : 'border-zinc-200 text-zinc-400'
        }`}>
          <p>© 2026 Miraj Cinemas Private Limited. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-amber-500">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-amber-500">Terms of Use</a>
            <span>•</span>
            <a href="#cookies" className="hover:text-amber-500">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
