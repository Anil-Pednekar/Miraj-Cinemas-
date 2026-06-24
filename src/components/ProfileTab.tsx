import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Ticket,
  Bell,
  Mail,
  MessageSquare,
  Sparkles,
  Volume2,
  Accessibility,
  Grid,
  QrCode,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Flame,
  CheckCircle2,
  Edit3,
  HelpCircle,
  Phone,
  Camera,
  Save,
  X,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  FileText,
  AlertTriangle,
  Lock,
  Eye,
  Download,
  Award,
  Share2,
} from 'lucide-react';

interface ProfileTabProps {
  user: { email?: string; phone?: string; name: string; avatarUrl?: string; membershipPlan?: string } | null;
  onLogout: () => void;
  onOpenLoginModal: () => void;
  onUpdateUser?: (updated: { email?: string; phone?: string; name: string; avatarUrl?: string; membershipPlan?: string }) => void;
  ticketHistory: any[];
  settings: {
    notifications: boolean;
    emailAlerts: boolean;
    smsAlerts: boolean;
    motionEffects: boolean;
    soundEffects: boolean;
    accessibilityMode: boolean;
    compactView: boolean;
  };
  onToggleSetting: (key: keyof ProfileTabProps['settings']) => void;
  theme: 'dark' | 'light';
  onShareTicket?: (ticketData: any) => void;
}

type ProfileTabSection = 'overview' | 'edit' | 'bookings' | 'help';

const FAQ_ITEMS = [
  { q: 'How do I cancel or modify my booking?', a: 'Cancellations can be made up to 2 hours before showtime. Go to My Bookings, select the booking, and tap "Cancel Booking". Modifications are not available; please cancel and rebook.' },
  { q: 'How do I download my ticket?', a: 'After a confirmed booking, click the "Download Ticket" button from the booking confirmation screen or from My Bookings. The ticket will download as a file you can save or print.' },
  { q: 'What formats are available at Miraj Cinemas?', a: 'We offer IMAX 3D, IMAX 2D, 4DX, GOLD CLASS, 3D, and standard 2D formats. Availability varies by cinema location and movie.' },
  { q: 'How do I apply a coupon code?', a: 'During checkout, expand the "Promo Codes & Coupons" section and enter your code. Valid codes include MIRAJBOGO, IMPSIG20, PRIMECASH, and WEEKEND300.' },
  { q: 'Can I book food in advance?', a: 'Yes! During the booking flow you can pre-order from our curated concessions menu. Your food will be delivered to your seat before the film begins.' },
  { q: 'Is there a Miraj membership program?', a: 'Yes! Our Miraj Elite Gold membership gives you BOGO offers, priority booking, exclusive screenings, and reward points redeemable on future bookings.' },
];

function downloadTicketFile(receipt: any) {
  const seatStr = receipt.selectedSeats.map((s: any) => s.id).join(', ');
  const snackStr = receipt.selectedSnacks?.length
    ? receipt.selectedSnacks.map((item: any) => `${item.snack.name} x${item.quantity}`).join(', ')
    : 'None';
  const content = `
╔══════════════════════════════════════════════╗
        MIRAJ CINEMAS — DIGITAL TICKET
╚══════════════════════════════════════════════╝

Booking ID   : ${receipt.bookingId}
Customer     : ${receipt.userName || 'Guest'}
Movie        : ${receipt.movie?.title || 'N/A'}
Cinema       : ${receipt.cinema?.name || 'N/A'}
Date & Time  : ${receipt.date || 'N/A'} • ${receipt.showtime?.time || 'N/A'}
Format       : ${receipt.showtime?.format || 'N/A'}
Seats        : ${seatStr}
Concessions  : ${snackStr}

──────────────────────────────────────────────
Total Paid   : ₹${(receipt.finalTotal || 0).toLocaleString('en-IN')}
Status       : ✅ CONFIRMED
──────────────────────────────────────────────

QR Code (Placeholder):
┌─────────────────┐
│  ██  ██  ██  ██ │
│  ██        ██   │
│     ██  ██      │
│  ██  ██  ██  ██ │
└─────────────────┘

Present this ticket at the cinema entry gate.
Miraj Cinemas — Experience the Extraordinary.
  `.trim();

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `MIRAJ-TICKET-${receipt.bookingId}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function ProfileTab({
  user,
  onLogout,
  onOpenLoginModal,
  onUpdateUser,
  ticketHistory,
  settings,
  onToggleSetting,
  theme,
  onShareTicket,
}: ProfileTabProps) {
  const isDark = theme === 'dark';
  const [activeSection, setActiveSection] = useState<ProfileTabSection>('overview');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [expandedReceipt, setExpandedReceipt] = useState<string | null>(null);

  // Edit profile form state
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAvatar, setEditAvatar] = useState(user?.avatarUrl || '');
  const [editSaved, setEditSaved] = useState(false);
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});

  const handleSaveProfile = () => {
    const errors: Record<string, string> = {};
    if (!editName.trim()) errors.name = 'Name is required';
    if (editEmail && !/^[^@]+@[^@]+\.[^@]+$/.test(editEmail)) errors.email = 'Enter a valid email address';
    if (editPhone && !/^\+?[\d\s-]{7,15}$/.test(editPhone)) errors.phone = 'Enter a valid phone number';
    if (Object.keys(errors).length > 0) { setEditErrors(errors); return; }
    setEditErrors({});
    onUpdateUser?.({ name: editName.trim(), email: editEmail.trim() || undefined, phone: editPhone.trim() || undefined, avatarUrl: editAvatar.trim() || undefined });
    setEditSaved(true);
    setTimeout(() => setEditSaved(false), 3000);
  };

  const toggleItems = [
    { key: 'notifications' as const, label: 'App Push Notifications', desc: 'Receive booking alerts and entry notifications on your screen.', icon: Bell },
    { key: 'emailAlerts' as const, label: 'Email Campaigns', desc: 'Get upcoming movie previews, receipt invoices, and custom discounts.', icon: Mail },
    { key: 'smsAlerts' as const, label: 'SMS Alerts', desc: 'Get fast OTP verifications and critical booking adjustments.', icon: MessageSquare },
    { key: 'motionEffects' as const, label: 'Motion Transitions', desc: 'Enable premium hardware-accelerated fluid visual motions.', icon: Flame },
    { key: 'soundEffects' as const, label: 'Sound Effects', desc: 'Play crisp micro-audio soundscapes on interaction.', icon: Volume2 },
    { key: 'accessibilityMode' as const, label: 'Accessibility Mode', desc: 'Optimize typography scale and screen reader alignment.', icon: Accessibility },
    { key: 'compactView' as const, label: 'Compact Card Layout', desc: 'Adjust sizing scales to display more tickets in fewer spaces.', icon: Grid },
  ];

  const tabItems: { id: ProfileTabSection; label: string; icon: typeof User }[] = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'edit', label: 'Edit Profile', icon: Edit3 },
    { id: 'bookings', label: 'My Bookings', icon: Ticket },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  const sectionBg = isDark
    ? 'border-neutral-900 bg-neutral-950 shadow-xl'
    : 'border-zinc-200 bg-white shadow-md';

  return (
    <div className="mx-auto max-w-7xl" id="profile-and-settings-view">
      {/* Tab Header */}
      <div className={`border-b pb-5 mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
        <div>
          <h1 className={`font-serif text-3xl font-black sm:text-4xl ${isDark ? 'text-white' : 'text-zinc-900'}`}>
            My <span className="text-amber-400">Account</span>
          </h1>
          <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
            Manage your profile, bookings, preferences, and support.
          </p>
        </div>
        {user && (
          <button
            onClick={onLogout}
            className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all uppercase tracking-wider ${
              isDark
                ? 'border-rose-500/30 bg-rose-500/5 text-rose-400 hover:bg-rose-500/20'
                : 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'
            }`}
            id="profile-logout-btn"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        )}
      </div>

      {!user ? (
        /* Empty/Login Prompt State */
        <div className={`rounded-3xl border p-8 md:p-12 text-center max-w-2xl mx-auto space-y-6 ${
          isDark ? 'border-neutral-800 bg-neutral-950/60' : 'border-zinc-200 bg-white shadow-lg'
        }`}>
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-pulse">
            <User className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">Access Your Premium Dashboard</h3>
            <p className={`mt-2 text-xs max-w-sm mx-auto ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
              Sign in to manage your profile, view bookings, download tickets, and customize your preferences.
            </p>
          </div>
          <button
            onClick={onOpenLoginModal}
            className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-8 py-3.5 text-xs font-black uppercase tracking-wider text-black shadow-lg shadow-amber-500/20 hover:bg-amber-400 active:scale-95 transition"
            id="profile-prompt-login-btn"
          >
            <span>Sign In to Continue</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div>
          {/* Sub-Navigation Tabs */}
          <div className={`flex gap-1 p-1 rounded-2xl mb-8 overflow-x-auto ${isDark ? 'bg-neutral-900' : 'bg-zinc-100'}`}>
            {tabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-all flex-1 justify-center ${
                    isActive
                      ? 'bg-amber-500 text-black shadow-md'
                      : isDark
                        ? 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-white'
                  }`}
                  id={`profile-tab-${tab.id}`}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >

              {/* ── OVERVIEW ── */}
              {activeSection === 'overview' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-6">
                    {/* Profile Card */}
                    <div className={`rounded-3xl border p-6 overflow-hidden relative ${sectionBg}`}>
                      <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-amber-500/[0.03] blur-3xl" />
                      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                        <div className="relative flex-shrink-0">
                          {user.avatarUrl ? (
                            <img src={user.avatarUrl} alt={user.name} className="h-16 w-16 rounded-2xl object-cover border-2 border-amber-500/30" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-300 text-black font-black text-2xl shadow-lg">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-amber-500 border border-amber-500/20">
                            <Sparkles className="h-3 w-3" /> ROYAL PLATINUM MEMBER
                          </span>
                          <h3 className={`mt-1 text-lg font-black tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>{user.name}</h3>
                          <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                            {user.email || user.phone || 'Authenticated Guest Account'}
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveSection('edit')}
                          className={`self-start flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                            isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-amber-400 hover:border-amber-500/30' : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-amber-500'
                          }`}
                        >
                          <Edit3 className="h-3.5 w-3.5" /> Edit
                        </button>
                      </div>
                      <div className={`grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-dashed text-center ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                        <div>
                          <p className={`text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Club Points</p>
                          <p className="text-lg font-black text-amber-500 mt-1">4,850</p>
                        </div>
                        <div className={`border-l ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                          <p className={`text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Bookings</p>
                          <p className={`text-lg font-black mt-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>{ticketHistory.length}</p>
                        </div>
                        <div className={`border-l ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                          <p className={`text-xs font-medium ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Rank Tier</p>
                          <p className="text-xs font-black text-amber-400 uppercase tracking-widest mt-2">Elite Gold</p>
                        </div>
                      </div>
                    </div>

                    {/* Settings Toggles */}
                    <div className={`rounded-3xl border p-6 space-y-5 ${sectionBg}`}>
                      <div>
                        <h3 className={`font-serif text-lg font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          Interactive <span className="text-amber-400">Settings Toggles</span>
                        </h3>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Customize notification preferences and visual behaviors.</p>
                      </div>
                      <div className={`divide-y space-y-4 ${isDark ? 'divide-neutral-900' : 'divide-zinc-100'}`}>
                        {toggleItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = settings[item.key];
                          return (
                            <div key={item.key} className="flex items-center justify-between pt-4 first:pt-0 gap-4">
                              <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/10 mt-0.5">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <h4 className={`text-sm font-bold tracking-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>{item.label}</h4>
                                  <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{item.desc}</p>
                                </div>
                              </div>
                              <button
                                onClick={() => onToggleSetting(item.key)}
                                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ${
                                  isActive ? 'bg-amber-500' : isDark ? 'bg-neutral-800' : 'bg-zinc-300'
                                }`}
                                id={`toggle-${item.key}`}
                              >
                                <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-300 ${isActive ? 'translate-x-5' : 'translate-x-0'}`} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Premium Membership and Recent Bookings */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Premium Membership Card */}
                    <div className={`rounded-3xl border p-6 relative overflow-hidden transition-all duration-300 ${
                      isDark
                        ? 'border-amber-500/20 bg-gradient-to-br from-neutral-900 via-neutral-950 to-amber-950/20 text-white'
                        : 'border-amber-500/30 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/20 text-zinc-900 shadow-sm'
                    }`}>
                      {/* Hologram card glow */}
                      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-amber-500/[0.06] blur-3xl pointer-events-none" />
                      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-400/[0.04] blur-2xl pointer-events-none" />

                      <div className="flex items-center justify-between relative z-10">
                        <div className="flex items-center gap-2">
                          <Award className="h-5 w-5 text-amber-500" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">Aura Privilege Club</span>
                        </div>
                        <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          isDark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                        }`}>
                          Active
                        </span>
                      </div>

                      <div className="mt-5 relative z-10">
                        <span className={`text-[10px] font-semibold uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>Current Plan</span>
                        <h4 className="font-serif text-2xl font-black text-amber-500 mt-0.5 tracking-wide uppercase">
                          {user?.membershipPlan || 'Gold'} Tier
                        </h4>
                      </div>

                      {/* Benefits summary list */}
                      <div className="mt-4 space-y-2.5 border-t border-dashed border-neutral-900/10 dark:border-neutral-900/50 pt-4 relative z-10">
                        <span className={`text-[9px] uppercase font-bold tracking-wider block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Tier Benefits Summary:</span>
                        <ul className="space-y-1.5 text-xs">
                          {[
                            'Buy 1 Get 1 Ticket Free on IMAX & Gold Class showtimes',
                            '15% discount on all food & concessions orders',
                            'Earn 2x Club Points on every seat reservation',
                            'Priority lounge entry and queue-free admission pass'
                          ].map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span className={isDark ? 'text-neutral-300' : 'text-zinc-650'}>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Expiry / renewal details */}
                      <div className="mt-5 flex items-center justify-between border-t border-neutral-900/10 dark:border-neutral-900/40 pt-4 text-xs relative z-10">
                        <div>
                          <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-450'}`}>Renewal Date</span>
                          <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>December 31, 2026</p>
                        </div>
                        {(!user?.membershipPlan || user?.membershipPlan !== 'Platinum') && (
                          <button
                            onClick={() => {
                              onUpdateUser?.({
                                ...user,
                                membershipPlan: 'Platinum'
                              });
                              alert('Congratulations! Your plan has been upgraded to Premium Platinum Tier.');
                            }}
                            className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-xs font-black text-black hover:scale-[1.02] active:scale-95 transition-all shadow-md shadow-amber-500/10"
                          >
                            UPGRADE PLAN
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Quick Bookings Preview */}
                    <div className={`rounded-3xl border p-6 ${sectionBg}`}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className={`font-serif text-lg font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                          Recent <span className="text-amber-400">Bookings</span>
                        </h3>
                        <button
                          onClick={() => setActiveSection('bookings')}
                          className="text-xs font-bold text-amber-500 hover:text-amber-400 transition"
                        >
                          View All →
                        </button>
                      </div>
                      {ticketHistory.length > 0 ? (
                        <div className="space-y-4">
                          {ticketHistory.slice(0, 2).map((receipt, idx) => (
                            <div key={idx} className={`rounded-2xl border p-4 ${isDark ? 'border-amber-500/20 bg-neutral-950/80' : 'border-zinc-200 bg-zinc-50'}`}>
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-mono text-[9px] text-amber-500 font-bold">ID: {receipt.bookingId}</span>
                                <span className={`rounded px-2 py-0.5 text-[8px] font-bold border ${isDark ? 'bg-neutral-900 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>CONFIRMED</span>
                              </div>
                              <h4 className={`font-serif text-sm font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{receipt.movie?.title}</h4>
                              <p className="text-xs text-amber-500 font-bold mt-0.5">{receipt.cinema?.name}</p>
                              <div className="flex items-center justify-between mt-3">
                                <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{receipt.date} • {receipt.showtime?.time}</p>
                                <div className="flex gap-1.5">
                                  <button
                                    onClick={() => downloadTicketFile(receipt)}
                                    className="flex items-center gap-1 rounded-lg bg-amber-500/10 hover:bg-amber-500 px-2 py-1 text-[10px] font-bold text-amber-500 hover:text-black transition"
                                    title="Download Ticket"
                                  >
                                    <Download className="h-3 w-3" />
                                  </button>
                                  <button
                                    onClick={() => onShareTicket && onShareTicket({
                                      movieTitle: receipt.movie?.title,
                                      cinemaName: receipt.cinema?.name,
                                      dateTime: `${receipt.date} • ${receipt.showtime?.time}`,
                                      seats: receipt.selectedSeats.map((s: any) => s.id),
                                      bookingId: receipt.bookingId,
                                      posterUrl: receipt.movie?.posterUrl
                                    })}
                                    className="flex items-center gap-1 rounded-lg bg-amber-500/10 hover:bg-amber-500 px-2 py-1 text-[10px] font-bold text-amber-500 hover:text-black transition"
                                    title="Share Ticket"
                                    id={`share-overview-ticket-${receipt.bookingId}`}
                                  >
                                    <Share2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-10 text-center">
                          <Ticket className={`h-10 w-10 mx-auto mb-3 ${isDark ? 'text-neutral-700' : 'text-zinc-300'}`} />
                          <p className={`text-xs font-semibold ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>No bookings yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* ── EDIT PROFILE ── */}
              {activeSection === 'edit' && (
                <div className="max-w-2xl mx-auto">
                  <div className={`rounded-3xl border p-6 md:p-8 ${sectionBg}`}>
                    <div className={`flex items-center gap-3 border-b pb-5 mb-6 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                        <Edit3 className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className={`font-serif text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>Edit Profile</h2>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Update your personal information below.</p>
                      </div>
                    </div>

                    {/* Profile Picture Preview */}
                    <div className="flex items-center gap-4 mb-6">
                      {editAvatar ? (
                        <img src={editAvatar} alt="avatar" className="h-16 w-16 rounded-2xl object-cover border-2 border-amber-500/30" referrerPolicy="no-referrer" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl font-black text-2xl ${isDark ? 'bg-neutral-800 text-amber-400' : 'bg-zinc-100 text-amber-500'}`}>
                          {editName.charAt(0).toUpperCase() || '?'}
                        </div>
                      )}
                      <div className="flex-1">
                        <label className={`block text-[10px] font-black tracking-widest uppercase mb-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Profile Picture URL
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            value={editAvatar}
                            onChange={(e) => setEditAvatar(e.target.value)}
                            placeholder="https://example.com/photo.jpg"
                            className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none focus:border-amber-500/50 ${isDark ? 'border-neutral-800 bg-neutral-900 text-white placeholder-neutral-600' : 'border-zinc-200 bg-zinc-50 text-zinc-800 placeholder-zinc-400'}`}
                            id="edit-avatar-url"
                          />
                          {editAvatar && (
                            <button onClick={() => setEditAvatar('')} className="rounded-xl border border-rose-500/30 px-2 text-rose-400 hover:bg-rose-500/10 transition">
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-5">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className={`block text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Your full name"
                          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-amber-500/50 transition ${
                            editErrors.name
                              ? 'border-rose-500 bg-rose-500/5'
                              : isDark
                                ? 'border-neutral-800 bg-neutral-900 text-white placeholder-neutral-600'
                                : 'border-zinc-200 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                          }`}
                          id="edit-name"
                        />
                        {editErrors.name && <p className="text-[11px] text-rose-500 font-semibold">{editErrors.name}</p>}
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className={`block text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                          <input
                            type="email"
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            placeholder="you@example.com"
                            className={`w-full rounded-xl border pl-10 pr-4 py-3 text-sm outline-none focus:border-amber-500/50 transition ${
                              editErrors.email
                                ? 'border-rose-500 bg-rose-500/5'
                                : isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-white placeholder-neutral-600'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                            }`}
                            id="edit-email"
                          />
                        </div>
                        {editErrors.email && <p className="text-[11px] text-rose-500 font-semibold">{editErrors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className={`block text-[10px] font-black tracking-widest uppercase ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                          <input
                            type="tel"
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className={`w-full rounded-xl border pl-10 pr-4 py-3 text-sm outline-none focus:border-amber-500/50 transition ${
                              editErrors.phone
                                ? 'border-rose-500 bg-rose-500/5'
                                : isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-white placeholder-neutral-600'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 placeholder-zinc-400'
                            }`}
                            id="edit-phone"
                          />
                        </div>
                        {editErrors.phone && <p className="text-[11px] text-rose-500 font-semibold">{editErrors.phone}</p>}
                      </div>

                      {/* Save Button */}
                      <div className="pt-2">
                        <button
                          onClick={handleSaveProfile}
                          className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-sm font-black text-black shadow-lg shadow-amber-500/20 hover:scale-[1.02] active:scale-95 transition"
                          id="save-profile-btn"
                        >
                          <Save className="h-4 w-4" />
                          Save Changes
                        </button>
                        <AnimatePresence>
                          {editSaved && (
                            <motion.div
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-500"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Profile updated successfully!
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── MY BOOKINGS ── */}
              {activeSection === 'bookings' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className={`font-serif text-2xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                        My <span className="text-amber-400">Bookings</span>
                      </h2>
                      <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{ticketHistory.length} booking{ticketHistory.length !== 1 ? 's' : ''} found</p>
                    </div>
                  </div>

                  {ticketHistory.length > 0 ? (
                    <div className="space-y-5">
                      {ticketHistory.map((receipt, idx) => {
                        const isExpanded = expandedReceipt === receipt.bookingId;
                        return (
                          <div
                            key={idx}
                            className={`rounded-3xl border overflow-hidden transition-all ${
                              isDark ? 'border-neutral-800 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
                            }`}
                            id={`booking-card-${receipt.bookingId}`}
                          >
                            {/* Main booking row */}
                            <div className="flex flex-col sm:flex-row gap-4 p-5">
                              {/* Movie Poster */}
                              <div className="flex-shrink-0">
                                <img
                                  src={receipt.movie?.posterUrl}
                                  alt={receipt.movie?.title}
                                  className="h-24 w-16 sm:h-28 sm:w-20 rounded-xl object-cover border border-neutral-800"
                                  referrerPolicy="no-referrer"
                                />
                              </div>

                              {/* Details */}
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                  <div>
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="font-mono text-[9px] text-amber-500 font-bold">#{receipt.bookingId}</span>
                                      <span className={`rounded px-2 py-0.5 text-[8px] font-bold border ${isDark ? 'bg-neutral-900 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
                                        ✓ CONFIRMED
                                      </span>
                                    </div>
                                    <h3 className={`font-serif text-base font-black line-clamp-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>{receipt.movie?.title}</h3>
                                    <p className="text-xs text-amber-500 font-bold mt-0.5 line-clamp-1">{receipt.cinema?.name}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-xs">
                                  <div>
                                    <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Date</span>
                                    <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.date}</p>
                                  </div>
                                  <div>
                                    <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Show Time</span>
                                    <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.showtime?.time}</p>
                                  </div>
                                  <div>
                                    <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Seats</span>
                                    <p className={`font-mono font-bold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>
                                      {receipt.selectedSeats?.slice(0, 3).map((s: any) => s.id).join(', ')}
                                      {receipt.selectedSeats?.length > 3 && ` +${receipt.selectedSeats.length - 3}`}
                                    </p>
                                  </div>
                                  <div>
                                    <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Total Paid</span>
                                    <p className="font-black text-amber-500 mt-0.5">₹{(receipt.finalTotal || 0).toLocaleString('en-IN')}</p>
                                  </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-900/10 dark:border-neutral-900">
                                  <button
                                    onClick={() => downloadTicketFile({ ...receipt, userName: user?.name || 'Guest' })}
                                    className="flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-black text-black transition shadow-sm"
                                    id={`download-ticket-${receipt.bookingId}`}
                                  >
                                    <Download className="h-3.5 w-3.5" />
                                    Download Ticket
                                  </button>
                                  <button
                                    onClick={() => onShareTicket && onShareTicket({
                                      movieTitle: receipt.movie?.title,
                                      cinemaName: receipt.cinema?.name,
                                      dateTime: `${receipt.date} • ${receipt.showtime?.time}`,
                                      seats: receipt.selectedSeats.map((s: any) => s.id),
                                      bookingId: receipt.bookingId,
                                      posterUrl: receipt.movie?.posterUrl
                                    })}
                                    className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                                      isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-350 hover:text-white' : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900'
                                    }`}
                                    id={`share-ticket-${receipt.bookingId}`}
                                  >
                                    <Share2 className="h-3.5 w-3.5" />
                                    Share Ticket
                                  </button>
                                  <button
                                    onClick={() => setExpandedReceipt(isExpanded ? null : receipt.bookingId)}
                                    className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition ${
                                      isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white' : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900'
                                    }`}
                                    id={`view-ticket-${receipt.bookingId}`}
                                  >
                                    <Eye className="h-3.5 w-3.5" />
                                    {isExpanded ? 'Hide Details' : 'View Ticket'}
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Expanded Ticket Details */}
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className={`border-t px-5 py-5 ${isDark ? 'border-neutral-800 bg-neutral-900/40' : 'border-zinc-200 bg-zinc-50'}`}>
                                    <div className="flex items-center justify-between mb-4">
                                      <h4 className={`font-serif text-sm font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>Digital Ticket</h4>
                                      <div className={`h-14 w-14 rounded-lg p-1 ${isDark ? 'bg-white' : 'bg-white border border-zinc-200 shadow-sm'}`}>
                                        <QrCode className="h-full w-full text-black" />
                                      </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                      <div>
                                        <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Cinema</span>
                                        <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.cinema?.name}</p>
                                      </div>
                                      <div>
                                        <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Format</span>
                                        <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.showtime?.format}</p>
                                      </div>
                                      <div>
                                        <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>All Seats</span>
                                        <p className={`font-mono font-bold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.selectedSeats?.map((s: any) => s.id).join(', ')}</p>
                                      </div>
                                      <div>
                                        <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Payment Status</span>
                                        <p className="font-bold text-emerald-500 mt-0.5">Paid ✓</p>
                                      </div>
                                      {receipt.selectedSnacks?.length > 0 && (
                                        <div className="col-span-2">
                                          <span className={`text-[9px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Concessions</span>
                                          <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>
                                            {receipt.selectedSnacks.map((item: any) => `${item.snack.name} ×${item.quantity}`).join(', ')}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                    <p className={`text-[10px] mt-4 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>
                                      Present this QR code at the cinema entry gate for fast-track admission.
                                    </p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className={`rounded-3xl border p-12 text-center ${isDark ? 'border-neutral-800 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'}`}>
                      <Ticket className={`h-12 w-12 mx-auto mb-4 ${isDark ? 'text-neutral-700' : 'text-zinc-300'}`} />
                      <h3 className={`text-sm font-bold ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>No bookings found</h3>
                      <p className={`text-xs mt-1 ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>Book your first movie and your tickets will appear here.</p>
                    </div>
                  )}
                </div>
              )}

              {/* ── HELP & SUPPORT ── */}
              {activeSection === 'help' && (
                <div className="max-w-4xl mx-auto space-y-6">
                  <div className={`rounded-3xl border p-6 md:p-8 ${sectionBg}`}>
                    <div className={`flex items-center gap-3 border-b pb-5 mb-6 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                        <HelpCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className={`font-serif text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>Help & Support Center</h2>
                        <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Find answers, contact us, or report an issue.</p>
                      </div>
                    </div>

                    {/* Contact Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                      {[
                        { icon: MessageCircle, label: 'Live Chat', desc: 'Chat with support now', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', action: 'Start Chat (Placeholder)' },
                        { icon: Mail, label: 'Email Support', desc: 'support@mirajcinemas.in', color: 'text-blue-500 bg-blue-500/10 border-blue-500/20', action: 'Send Email' },
                        { icon: Phone, label: 'Phone Support', desc: '1800-MIRAJ-247', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20', action: 'Call Now' },
                      ].map(({ icon: Icon, label, desc, color, action }) => (
                        <div
                          key={label}
                          className={`rounded-2xl border p-4 text-center space-y-2 cursor-pointer transition hover:scale-[1.02] ${
                            isDark ? 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-700' : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 shadow-sm'
                          }`}
                        >
                          <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl border ${color}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <h4 className={`text-sm font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{label}</h4>
                          <p className={`text-[11px] ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{desc}</p>
                          <span className={`inline-block text-[10px] font-bold px-3 py-1 rounded-full border ${color}`}>{action}</span>
                        </div>
                      ))}
                    </div>

                    {/* Report Issue */}
                    <div className={`rounded-2xl border p-4 mb-8 flex items-center gap-4 ${isDark ? 'border-amber-500/20 bg-amber-500/5' : 'border-amber-200 bg-amber-50'}`}>
                      <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
                      <div className="flex-1">
                        <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Report an Issue</p>
                        <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>Experiencing a problem with your booking or our app? Let us know.</p>
                      </div>
                      <button className="flex-shrink-0 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-black text-black transition">
                        Report
                      </button>
                    </div>

                    {/* FAQ Accordion */}
                    <div>
                      <h3 className={`font-serif text-lg font-black mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                        Frequently Asked <span className="text-amber-400">Questions</span>
                      </h3>
                      <div className="space-y-3">
                        {FAQ_ITEMS.map((item, idx) => {
                          const isOpen = expandedFaq === idx;
                          return (
                            <div
                              key={idx}
                              className={`rounded-2xl border overflow-hidden transition-all ${
                                isOpen
                                  ? isDark ? 'border-amber-500/30 bg-amber-500/5' : 'border-amber-300 bg-amber-50'
                                  : isDark ? 'border-neutral-800 bg-neutral-900/40' : 'border-zinc-200 bg-zinc-50'
                              }`}
                            >
                              <button
                                onClick={() => setExpandedFaq(isOpen ? null : idx)}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                              >
                                <span className={`text-sm font-semibold ${isOpen ? 'text-amber-500' : isDark ? 'text-white' : 'text-zinc-800'}`}>
                                  {item.q}
                                </span>
                                {isOpen ? (
                                  <ChevronUp className="h-4 w-4 text-amber-500 flex-shrink-0" />
                                ) : (
                                  <ChevronDown className={`h-4 w-4 flex-shrink-0 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                                )}
                              </button>
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className={`border-t px-5 py-4 ${isDark ? 'border-amber-500/20' : 'border-amber-200'}`}>
                                      <p className={`text-xs leading-relaxed ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>{item.a}</p>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Legal Links */}
                    <div className={`mt-8 pt-6 border-t flex flex-wrap gap-4 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                      {[
                        { icon: FileText, label: 'Terms & Conditions' },
                        { icon: Lock, label: 'Privacy Policy' },
                        { icon: ShieldCheck, label: 'Refund Policy' },
                      ].map(({ icon: Icon, label }) => (
                        <button
                          key={label}
                          className={`flex items-center gap-2 text-xs font-semibold transition hover:text-amber-500 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}
                        >
                          <Icon className="h-4 w-4" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
