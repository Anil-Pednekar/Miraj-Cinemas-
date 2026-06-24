import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Tag, Ticket, MapPin, Layers, Coffee, CreditCard, CheckCircle, ArrowLeft, RefreshCw, Smartphone, QrCode, ChevronDown, ChevronUp, Gift } from 'lucide-react';
import { Movie, Cinema, Showtime, Seat, Snack, Offer } from '../types';
import { OFFERS } from '../data';

interface BankOffer {
  id: string;
  name: string;
  bank: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxDiscount?: number;
  minAmount: number;
}

const BANK_OFFERS: BankOffer[] = [
  {
    id: 'bo1',
    name: 'HDFC Instant Discount',
    bank: 'HDFC Bank',
    description: '10% Instant Discount on HDFC Bank Cards',
    discountType: 'percentage',
    discountValue: 10,
    maxDiscount: 150,
    minAmount: 500
  },
  {
    id: 'bo2',
    name: 'ICICI Cashback Offer',
    bank: 'ICICI Bank',
    description: '₹250 Cashback on ICICI Credit Cards',
    discountType: 'fixed',
    discountValue: 250,
    minAmount: 1000
  },
  {
    id: 'bo3',
    name: 'SBI Card Special',
    bank: 'SBI Card',
    description: '15% Cashback with SBI Cards',
    discountType: 'percentage',
    discountValue: 15,
    maxDiscount: 200,
    minAmount: 600
  },
  {
    id: 'bo4',
    name: 'UPI Cashback Delight',
    bank: 'UPI',
    description: 'Instant ₹50 UPI Cashback',
    discountType: 'fixed',
    discountValue: 50,
    minAmount: 300
  },
  {
    id: 'bo5',
    name: 'Miraj Wallet Discount',
    bank: 'Miraj Wallet',
    description: '₹75 Wallet discount',
    discountType: 'fixed',
    discountValue: 75,
    minAmount: 400
  },
  {
    id: 'bo6',
    name: 'HDFC EMI Offer',
    bank: 'HDFC EMI',
    description: 'Flat ₹100 instant discount on Easy EMI',
    discountType: 'fixed',
    discountValue: 100,
    minAmount: 800
  }
];

interface CheckoutProps {
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  selectedSeats: Seat[];
  selectedSnacks: { snack: Snack; quantity: number }[];
  onBack: () => void;
  onBookingSuccess: (bookingDetails: any) => void;
  theme?: 'dark' | 'light';
  user: { email?: string; phone?: string; name: string; avatarUrl?: string } | null;
  onRequireLogin: () => void;
}

export default function Checkout({
  movie,
  cinema,
  showtime,
  selectedSeats,
  selectedSnacks,
  onBack,
  onBookingSuccess,
  theme = 'dark',
  user,
  onRequireLogin
}: CheckoutProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Offer | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  
  const [selectedBankOffer, setSelectedBankOffer] = useState<BankOffer | null>(null);
  const [couponsExpanded, setCouponsExpanded] = useState(true);
  const [bankOffersExpanded, setBankOffersExpanded] = useState(false);
  const [bankOfferError, setBankOfferError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'wallet'>('card');
  const [paying, setPaying] = useState(false);
  const [cardNo, setCardNo] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const isDark = theme === 'dark';

  // Math totals
  const ticketSubtotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const snackSubtotal = selectedSnacks.reduce((acc, item) => acc + item.snack.price * item.quantity, 0);
  const baseSubtotal = ticketSubtotal + snackSubtotal;

  // Convenience fees: ₹30 per ticket, GST 18% on convenience fee
  const convFeePerTicket = 30;
  const totalConvFee = selectedSeats.length * convFeePerTicket;
  const convGST = Math.round(totalConvFee * 0.18);
  
  // Concession GST: 5% on food
  const snackGST = Math.round(snackSubtotal * 0.05);

  const rawTotal = baseSubtotal + totalConvFee + convGST + snackGST;

  // Coupon application logic
  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    setBankOfferError('');
    
    const offer = OFFERS.find(o => o.code.toUpperCase() === couponCode.trim().toUpperCase());
    
    if (!offer) {
      setCouponError('Invalid coupon code. Try MIRAJBOGO, IMPSIG20, or PRIMECASH.');
      setAppliedCoupon(null);
      return;
    }

    if (rawTotal < offer.minAmount) {
      setCouponError(`Minimum transaction amount of ₹${offer.minAmount} is required for this coupon.`);
      setAppliedCoupon(null);
      return;
    }

    // Special verification rules:
    if ((offer.code === 'AURABOGO' || offer.code === 'MIRAJBOGO') && selectedSeats.length < 2) {
      setCouponError('Buy 1 Get 1 free requires selecting at least 2 seats.');
      setAppliedCoupon(null);
      return;
    }

    if (offer.code === 'WEEKEND300' && selectedSeats.length < 3) {
      setCouponError('WEEKEND300 discount requires booking at least 3 seats.');
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon(offer);
    setSelectedBankOffer(null); // Mutually exclusive
    setCouponSuccess(`Success! Coupon "${offer.code}" applied.`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponSuccess('');
    setCouponError('');
  };

  const handleSelectBankOffer = (offer: BankOffer) => {
    setCouponError('');
    setCouponSuccess('');
    setBankOfferError('');

    if (rawTotal < offer.minAmount) {
      setBankOfferError(`Minimum transaction amount of ₹${offer.minAmount} is required for the "${offer.name}" offer.`);
      return;
    }

    setSelectedBankOffer(offer);
    setAppliedCoupon(null); // Mutually exclusive
  };

  const handleRemoveBankOffer = () => {
    setSelectedBankOffer(null);
    setBankOfferError('');
  };

  // Calculate discount value
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === 'AURABOGO' || appliedCoupon.code === 'MIRAJBOGO') {
      // Free second ticket up to ₹400
      const seatPrices = selectedSeats.map(s => s.price);
      seatPrices.sort((a, b) => a - b);
      const cheapestSeat = seatPrices[0] || 0;
      discountAmount = Math.min(cheapestSeat, appliedCoupon.discountValue);
    } else {
      if (appliedCoupon.discountType === 'percentage') {
        discountAmount = Math.min(Math.round(baseSubtotal * (appliedCoupon.discountValue / 100)), 250);
      } else {
        discountAmount = appliedCoupon.discountValue;
      }
    }
  } else if (selectedBankOffer) {
    if (selectedBankOffer.discountType === 'percentage') {
      const calculated = Math.round(baseSubtotal * (selectedBankOffer.discountValue / 100));
      discountAmount = selectedBankOffer.maxDiscount ? Math.min(calculated, selectedBankOffer.maxDiscount) : calculated;
    } else {
      discountAmount = selectedBankOffer.discountValue;
    }
  }

  const finalTotal = Math.max(0, rawTotal - discountAmount);

  // Trigger Pay Action
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onRequireLogin();
      return;
    }
    setPaying(true);

    // Simulate authorization processing
    setTimeout(() => {
      const bookingId = `AURA-${Math.floor(1000000 + Math.random() * 9000000)}`;
      onBookingSuccess({
        bookingId,
        movie,
        cinema,
        showtime,
        selectedSeats,
        selectedSnacks,
        appliedCoupon,
        discountAmount,
        finalTotal,
        paymentMethod
      });
      setPaying(false);
    }, 2000);
  };

  return (
    <div className={`relative min-h-screen pb-20 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="checkout-view">
      
      {/* Mini upper billing title banner */}
      <div className={`border-b py-5 ${isDark ? 'border-neutral-900 bg-neutral-900/40' : 'border-zinc-200 bg-white shadow-sm'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className={`rounded-xl border p-2.5 transition ${
                isDark
                  ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
              }`}
              id="checkout-back-btn"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 font-sans">Booking Step 4 of 4</span>
              <h1 className={`font-serif text-lg font-black sm:text-xl ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                Payment Gate & Billing Details
              </h1>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
                Review your booking summary below and complete your transaction.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Transaction billing form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Improved Coupon & Bank Offer Experience */}
            <div className="space-y-4">
              
              {/* Promo coupons application section - Collapsible */}
              <div className={`rounded-2xl border p-5 shadow-lg transition-all ${
                isDark ? 'border-neutral-900 bg-neutral-950 shadow-black/40' : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-sm'
              }`}>
                <button
                  type="button"
                  onClick={() => setCouponsExpanded(!couponsExpanded)}
                  className={`w-full flex items-center justify-between border-b pb-3 mb-4 text-left ${
                    isDark ? 'border-neutral-900' : 'border-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Tag className="h-5 w-5 text-amber-500" />
                    <h3 className={`font-serif text-base font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Promo Codes & Coupons</h3>
                    {appliedCoupon && (
                      <span className="ml-2 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500 border border-emerald-500/20">
                        Applied
                      </span>
                    )}
                  </div>
                  {couponsExpanded ? (
                    <ChevronUp className="h-4 w-4 text-neutral-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-neutral-400" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {couponsExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden space-y-4"
                    >
                      {appliedCoupon ? (
                        <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-xs text-emerald-500">
                          <div>
                            <span className="font-bold">CONGRATS! Coupon applied successfully:</span>
                            <p className="font-mono font-bold mt-1 uppercase">Code: {appliedCoupon.code} (-₹{discountAmount})</p>
                            <p className={`text-[11px] mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{appliedCoupon.description}</p>
                          </div>
                          <button
                            onClick={handleRemoveCoupon}
                            className={`rounded-lg border px-3 py-1.5 text-[10px] font-bold transition ${
                              isDark
                                ? 'border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800'
                                : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                            }`}
                            id="remove-coupon-btn"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Enter promo code (e.g. AURABOGO, IMPSIG20)..."
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              className={`flex-1 rounded-xl border px-4 py-2.5 text-xs outline-none focus:border-amber-500/50 ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-500'
                                  : 'border-zinc-250 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                              }`}
                              id="coupon-input"
                            />
                            <button
                              onClick={handleApplyCoupon}
                              className="rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-black hover:bg-amber-400 transition"
                              id="apply-coupon-btn"
                            >
                              Apply
                            </button>
                          </div>
                          {couponError && <p className="text-[11px] text-rose-500 font-semibold">{couponError}</p>}
                          {couponSuccess && <p className="text-[11px] text-emerald-400 font-semibold">{couponSuccess}</p>}
                          
                          {/* Suggestive Promo List */}
                          <div className={`pt-2 border-t ${isDark ? 'border-neutral-900/60' : 'border-zinc-150'}`}>
                            <span className="block text-[10px] font-semibold text-neutral-500 uppercase mb-3 font-sans">Available Coupons:</span>
                            <div className="grid grid-cols-1 gap-2.5">
                              {OFFERS.map(o => (
                                <div
                                  key={o.id}
                                  onClick={() => {
                                    setCouponCode(o.code);
                                    setCouponError('');
                                    setCouponSuccess('');
                                  }}
                                  className={`group flex items-start justify-between rounded-xl border p-3 transition cursor-pointer ${
                                    isDark
                                      ? 'border-neutral-900 bg-neutral-900/40 hover:border-amber-500/25 hover:bg-neutral-900/20'
                                      : 'border-zinc-150 bg-zinc-50 hover:border-amber-500/35 hover:bg-zinc-100 shadow-sm'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className={`rounded px-2 py-0.5 text-[10px] font-mono font-bold text-amber-500 border ${
                                        isDark ? 'bg-neutral-900 border-neutral-800 group-hover:border-amber-500/30' : 'bg-white border-zinc-200 group-hover:border-amber-500/40'
                                      }`}>
                                        {o.code}
                                      </span>
                                      <span className={`text-[11px] font-bold font-sans ${isDark ? 'text-white' : 'text-zinc-800'}`}>
                                        {o.discountType === 'percentage' ? `${o.discountValue}% OFF` : `₹${o.discountValue} OFF`}
                                      </span>
                                    </div>
                                    <p className={`text-[10px] mt-1 font-sans ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{o.description}</p>
                                    <p className={`text-[9px] mt-0.5 font-sans ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Min. Transaction: ₹{o.minAmount}</p>
                                    {o.eligibility && (
                                      <p className={`text-[9px] mt-0.5 font-sans ${isDark ? 'text-amber-500/80' : 'text-amber-600/80'}`}>
                                        Eligibility: {o.eligibility}
                                      </p>
                                    )}
                                    {o.expiryDate && (
                                      <p className={`text-[9px] mt-0.5 font-sans ${isDark ? 'text-neutral-500' : 'text-neutral-400'}`}>
                                        Expires: {o.expiryDate}
                                      </p>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCouponCode(o.code);
                                      // Apply coupon immediately
                                      setTimeout(() => {
                                        const btn = document.getElementById('apply-coupon-btn');
                                        if (btn) btn.click();
                                      }, 50);
                                    }}
                                    className="rounded bg-amber-500/10 hover:bg-amber-500 px-2.5 py-1 text-[9px] font-black text-amber-500 hover:text-black transition font-sans"
                                  >
                                    Use Code
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dedicated Bank Offers Section - Collapsible */}
              <div className={`rounded-2xl border p-5 shadow-lg transition-all ${
                isDark ? 'border-neutral-900 bg-neutral-950 shadow-black/40' : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-sm'
              }`}>
                <button
                  type="button"
                  onClick={() => setBankOffersExpanded(!bankOffersExpanded)}
                  className={`w-full flex items-center justify-between border-b pb-3 mb-4 text-left ${
                    isDark ? 'border-neutral-900' : 'border-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Gift className="h-5 w-5 text-amber-500" />
                    <h3 className={`font-serif text-base font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Exclusive Bank Offers</h3>
                    {selectedBankOffer && (
                      <span className="ml-2 rounded bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-550 border border-amber-500/25">
                        {selectedBankOffer.bank} Applied
                      </span>
                    )}
                  </div>
                  {bankOffersExpanded ? (
                    <ChevronUp className="h-4 w-4 text-neutral-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-neutral-400" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {bankOffersExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden space-y-4"
                    >
                      {selectedBankOffer ? (
                        <div className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs text-amber-500">
                          <div>
                            <span className="font-bold text-neutral-400 uppercase font-sans">Bank Offer Applied:</span>
                            <p className="font-serif font-black mt-1">{selectedBankOffer.name} (-₹{discountAmount})</p>
                            <p className="text-[11px] text-neutral-300 mt-0.5 font-sans">{selectedBankOffer.description}</p>
                          </div>
                          <button
                            onClick={handleRemoveBankOffer}
                            className={`rounded-lg border px-3 py-1.5 text-[10px] font-bold transition ${
                              isDark
                                ? 'border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800'
                                : 'border-zinc-200 bg-zinc-150 text-zinc-700 hover:bg-zinc-200'
                            }`}
                            id="remove-bankoffer-btn"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className={`text-[11px] leading-relaxed font-sans ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>
                            Pay with your partner credit card, debit card, or preferred wallet to unlock spectacular savings! Only one discount channel can be applied per order.
                          </p>
                          
                          {bankOfferError && <p className="text-[11px] text-rose-500 font-semibold font-sans">{bankOfferError}</p>}

                          <div className="grid grid-cols-1 gap-2.5">
                            {BANK_OFFERS.map(offer => {
                              const isEligible = rawTotal >= offer.minAmount;
                              return (
                                <div
                                  key={offer.id}
                                  onClick={() => isEligible && handleSelectBankOffer(offer)}
                                  className={`flex items-start justify-between rounded-xl border p-3 transition ${
                                    isEligible
                                      ? isDark
                                        ? 'border-neutral-900 bg-neutral-950 hover:border-amber-500/20 hover:bg-neutral-900/20 cursor-pointer'
                                        : 'border-zinc-200 bg-zinc-50 hover:border-amber-500/30 hover:bg-amber-500/5 cursor-pointer shadow-sm'
                                      : 'border-neutral-900/40 bg-neutral-950/40 opacity-50 cursor-not-allowed'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className={`rounded px-2 py-0.5 text-[9px] font-extrabold uppercase border font-sans ${
                                        isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-zinc-200 text-zinc-800'
                                      }`}>
                                        {offer.bank}
                                      </span>
                                      <span className="text-[11px] font-bold text-amber-500 font-sans">
                                        {offer.discountType === 'percentage' ? `${offer.discountValue}% OFF` : `₹${offer.discountValue} Cashback`}
                                      </span>
                                    </div>
                                    <p className={`text-[10px] mt-1 font-sans ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>{offer.description}</p>
                                    <p className={`text-[9px] mt-0.5 font-sans ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>
                                      Min. Amount: ₹{offer.minAmount} {offer.maxDiscount ? `• Max Savings: ₹${offer.maxDiscount}` : ''}
                                    </p>
                                  </div>
                                  {isEligible ? (
                                    <button
                                      type="button"
                                      className="rounded bg-amber-500/10 hover:bg-amber-500 px-2.5 py-1 text-[9px] font-black text-amber-550 dark:text-amber-500 hover:text-black transition font-sans"
                                    >
                                      Claim Offer
                                    </button>
                                  ) : (
                                    <span className="text-[9px] font-bold text-neutral-600 uppercase font-sans">Below Min</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Payment forms section */}
            <div className={`rounded-2xl border p-5 shadow-lg transition-all ${
              isDark ? 'border-neutral-900 bg-neutral-950 shadow-black/40' : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-sm'
            }`}>
              <div className={`flex items-center gap-2 border-b pb-3 mb-4 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <CreditCard className="h-5 w-5 text-amber-500" />
                <h3 className={`font-serif text-base font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Select Payment Channel</h3>
              </div>

              {/* Channel buttons */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                    paymentMethod === 'card'
                      ? 'border-amber-500 bg-amber-500/5 text-amber-500 dark:text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
                      : isDark
                        ? 'border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="pay-method-card"
                >
                  <CreditCard className="h-5 w-5 mb-1" />
                  <span className="text-[10px] font-bold">Credit/Debit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                    paymentMethod === 'upi'
                      ? 'border-amber-500 bg-amber-500/5 text-amber-500 dark:text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
                      : isDark
                        ? 'border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="pay-method-upi"
                >
                  <Smartphone className="h-5 w-5 mb-1" />
                  <span className="text-[10px] font-bold">BHIM UPI QR</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('wallet')}
                  className={`flex flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                    paymentMethod === 'wallet'
                      ? 'border-amber-500 bg-amber-500/5 text-amber-500 dark:text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]'
                      : isDark
                        ? 'border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="pay-method-wallet"
                >
                  <Smartphone className="h-5 w-5 mb-1" />
                  <span className="text-[10px] font-bold">Luxe Wallet / Net</span>
                </button>
              </div>

              {/* Forms */}
              {paymentMethod === 'card' && (
                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className={`text-[10px] font-bold uppercase tracking-wider block ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Card Number</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      value={cardNo}
                      onChange={(e) => setCardNo(e.target.value)}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs outline-none focus:border-amber-500/50 ${
                        isDark
                          ? 'border-neutral-900 bg-neutral-950 text-white placeholder-neutral-600'
                          : 'border-zinc-250 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                      }`}
                      required
                      id="card-no"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className={`text-[10px] font-bold uppercase tracking-wider block ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Cardholder Full Name</label>
                    <input
                      type="text"
                      placeholder="JOHN DOE"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className={`w-full rounded-xl border px-4 py-2.5 text-xs outline-none focus:border-amber-500/50 ${
                        isDark
                          ? 'border-neutral-900 bg-neutral-950 text-white placeholder-neutral-600'
                          : 'border-zinc-250 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                      }`}
                      required
                      id="card-name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className={`text-[10px] font-bold uppercase tracking-wider block ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Expiration Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-xs outline-none focus:border-amber-500/50 ${
                          isDark
                            ? 'border-neutral-900 bg-neutral-950 text-white placeholder-neutral-600'
                            : 'border-zinc-250 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                        }`}
                        required
                        id="card-expiry"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className={`text-[10px] font-bold uppercase tracking-wider block ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Security Code (CVV)</label>
                      <input
                        type="password"
                        placeholder="123"
                        maxLength={3}
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value)}
                        className={`w-full rounded-xl border px-4 py-2.5 text-xs outline-none focus:border-amber-500/50 ${
                          isDark
                            ? 'border-neutral-900 bg-neutral-950 text-white placeholder-neutral-600'
                            : 'border-zinc-250 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                        }`}
                        required
                        id="card-cvv"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={paying}
                      className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-sm font-black text-black shadow-lg shadow-amber-500/15 hover:scale-[1.02] active:scale-95 disabled:opacity-50 font-sans"
                      id="checkout-pay-btn"
                    >
                      {paying ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>AUTHORIZING TRANSACTION...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4" />
                          <span>PAY SECURELY ₹{finalTotal.toLocaleString('en-IN')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {paymentMethod === 'upi' && (
                <div className="text-center py-6 space-y-4">
                  <div className={`mx-auto flex h-36 w-36 items-center justify-center rounded-2xl border border-dashed p-2 ${
                    isDark ? 'border-amber-500/40 bg-neutral-900/60' : 'border-amber-500/60 bg-amber-500/5'
                  }`}>
                    {/* Placeholder simulated QR */}
                    <div className="grid grid-cols-6 gap-1 h-full w-full">
                      {Array.from({ length: 36 }).map((_, i) => (
                        <div key={i} className={`rounded-sm ${(i % 3 === 0 || i % 4 === 0) ? (isDark ? 'bg-white' : 'bg-neutral-800') : 'bg-transparent'}`} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Scan BHIM UPI QR Code</h4>
                    <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Scan using GPay, PhonePe, Paytm, or BHIM. Transaction auto-closes once verified.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePaymentSubmit}
                    disabled={paying}
                    className="w-full max-w-sm mx-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-sm font-black text-black"
                    id="upi-payment-btn"
                  >
                    {paying ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>VERIFYING TRANSFER...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>I HAVE PAID ₹{finalTotal.toLocaleString('en-IN')}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="space-y-4 text-center py-6">
                  <div className={`rounded-xl border p-4 max-w-sm mx-auto ${isDark ? 'border-neutral-900 bg-neutral-900/30' : 'border-zinc-200 bg-zinc-50 shadow-sm'}`}>
                    <span className={`block text-xs uppercase font-semibold ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Available Wallet Balance</span>
                    <span className="block font-mono text-2xl font-black text-amber-550 dark:text-amber-400 mt-1">₹1,250.00</span>
                  </div>
                  <button
                    type="button"
                    onClick={handlePaymentSubmit}
                    disabled={paying}
                    className="w-full max-w-sm mx-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-sm font-black text-black"
                    id="wallet-payment-btn"
                  >
                    {paying ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>DEBITING WALLET...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>PAY USING WALLET BALANCE</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Sticky invoice summary */}
          <div className="lg:col-span-5">
            <div className={`sticky top-24 space-y-5 rounded-3xl border p-5 shadow-xl transition-all ${
              isDark
                ? 'border-neutral-900 bg-neutral-950 shadow-black/40'
                : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-md'
            }`}>
              <h3 className={`font-serif text-base font-bold border-b pb-3 ${isDark ? 'border-neutral-900 text-white' : 'border-zinc-200 text-zinc-900'}`}>
                Booking Summary Invoice
              </h3>

              {/* Movie info thumbnail */}
              <div className="flex gap-4">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className={`h-20 w-14 rounded-lg object-cover shrink-0 border ${
                    isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-zinc-100 border-zinc-200'
                  }`}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className={`text-sm font-bold font-serif line-clamp-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>{movie.title}</h4>
                  <p className={`text-[11px] mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>{showtime.format} • {movie.languages[0]}</p>
                  <p className="text-[11px] font-bold text-amber-500 mt-0.5">{cinema.name}</p>
                </div>
              </div>

              {/* Ticket, Show details */}
              <div className={`space-y-2.5 border-t pt-3 text-xs ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className={`truncate ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>{cinema.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Ticket className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className={isDark ? 'text-neutral-300' : 'text-zinc-600'}>Seats: <span className={`font-mono font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{selectedSeats.map(s => s.id).join(', ')}</span> ({selectedSeats.length} Tickets)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className={isDark ? 'text-neutral-300' : 'text-zinc-650'}>Audi: <span className={`font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>SCREEN LUXE 3</span></span>
                </div>
              </div>

              {/* Snacks Summary */}
              {selectedSnacks.length > 0 && (
                <div className={`border-t pt-3 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                  <div className={`flex items-center gap-2 mb-2 text-xs font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                    <Coffee className="h-4 w-4 text-amber-500" />
                    <span>Concession Add-ons</span>
                  </div>
                  <div className={`space-y-1.5 pl-6 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                    {selectedSnacks.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{item.snack.name} <span className={`font-mono font-bold ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>x{item.quantity}</span></span>
                        <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{item.snack.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pricing breakdown ledger */}
              <div className={`border-t pt-3 space-y-2.5 text-xs ${
                isDark ? 'border-neutral-900 text-neutral-400' : 'border-zinc-200 text-zinc-550'
              }`}>
                <div className="flex justify-between">
                  <span>Tickets Subtotal</span>
                  <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{ticketSubtotal}</span>
                </div>
                {selectedSnacks.length > 0 && (
                  <div className="flex justify-between">
                    <span>Gourmet Concessions</span>
                    <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{snackSubtotal}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Miraj Convenience Fees</span>
                  <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{totalConvFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Convenience Fee GST (18%)</span>
                  <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{convGST}</span>
                </div>
                {selectedSnacks.length > 0 && (
                  <div className="flex justify-between">
                    <span>Concessions GST (5%)</span>
                    <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{snackGST}</span>
                  </div>
                )}

                {/* Applied Discount Line */}
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-500 font-bold font-sans">
                    <span>Discount Applied (Coupon: {appliedCoupon.code})</span>
                    <span className="font-mono">-₹{discountAmount}</span>
                  </div>
                )}
                {selectedBankOffer && (
                  <div className="flex justify-between text-amber-500 font-bold font-sans">
                    <span>Discount Applied (Bank: {selectedBankOffer.bank})</span>
                    <span className="font-mono">-₹{discountAmount}</span>
                  </div>
                )}

                {/* Show Original vs Saved details if an offer is applied */}
                {(appliedCoupon || selectedBankOffer) && (
                  <div className={`border-t pt-2 space-y-1.5 text-[11px] font-sans ${isDark ? 'border-neutral-900/60 text-neutral-500' : 'border-zinc-150 text-zinc-400'}`}>
                    <div className="flex justify-between">
                      <span>Original Amount</span>
                      <span>₹{rawTotal}</span>
                    </div>
                    <div className="flex justify-between text-emerald-500">
                      <span>Total Savings</span>
                      <span>-₹{discountAmount}</span>
                    </div>
                  </div>
                )}

                {/* Grand total */}
                <div className={`flex justify-between border-t pt-3 text-sm font-bold font-sans ${
                  isDark ? 'text-white border-neutral-900' : 'text-zinc-900 border-zinc-200'
                }`}>
                  <span>Final Payable Amount</span>
                  <span className="font-mono text-amber-550 dark:text-amber-400 text-base font-black">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className={`rounded-xl border p-3 text-[10px] leading-relaxed text-center ${
                isDark ? 'border-amber-500/10 bg-amber-500/5 text-neutral-400' : 'border-amber-500/20 bg-amber-500/5 text-zinc-600'
              }`}>
                🔒 Secured with enterprise-grade 256-bit encryption. Refundable up to 2 hours before the movie screening.
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
