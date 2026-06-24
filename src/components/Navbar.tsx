import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Search,
  User,
  Compass,
  Film,
  CreditCard,
  Sparkles,
  Popcorn,
  ChevronDown,
  Ticket,
  LogIn,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  onChangeTab: (tab: string) => void;
  selectedCity: string;
  selectedLocality: string;
  onOpenCityModal: () => void;
  onSearchQuery: (query: string) => void;
  ticketHistoryCount: number;
  onOpenTickets: () => void;
  user: { email?: string; phone?: string; name: string } | null;
  onOpenLoginModal: () => void;
  onLogout: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({
  activeTab,
  onChangeTab,
  selectedCity,
  selectedLocality,
  onOpenCityModal,
  onSearchQuery,
  ticketHistoryCount,
  onOpenTickets,
  user,
  onOpenLoginModal,
  onLogout,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'movies', label: 'Movies', icon: Film },
    { id: 'cinemas', label: 'Cinemas', icon: Sparkles },
    { id: 'offers', label: 'Offers', icon: CreditCard },
    { id: 'events', label: 'Events', icon: Ticket },
    { id: 'membership', label: 'Membership', icon: Sparkles },
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    onSearchQuery(val);
  };

  const isDark = theme === 'dark';

  return (
    <header className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
      isDark
        ? 'border-neutral-900 bg-black/60 backdrop-blur-md'
        : 'border-zinc-200 bg-white/80 backdrop-blur-md'
    }`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Left Side: Brand Logo - MIRAJ CINEMAS */}
        <div 
          onClick={() => onChangeTab('home')} 
          className="flex cursor-pointer items-center gap-2"
          id="navbar-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-600 to-amber-300 p-0.5 shadow-lg shadow-amber-500/10">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-neutral-950 font-serif text-lg font-bold text-amber-400">
              M
            </div>
            {/* Ambient pulse */}
            <div className="absolute -inset-1 -z-10 animate-pulse rounded-xl bg-amber-500/20 blur-sm" />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className={`font-sans text-lg font-black tracking-widest leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
              MIRAJ <span className="text-amber-500 font-bold">CINEMAS</span>
            </span>
          </div>
        </div>

        {/* Middle Section: Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'text-amber-500 bg-amber-500/10 font-bold'
                    : isDark
                      ? 'text-neutral-300 hover:text-white hover:bg-neutral-900/30'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
                id={`nav-tab-${item.id}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-amber-500 to-amber-300"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: Location Selector, Search, Theme, Profile */}
        <div className="flex items-center gap-3">
          
          {/* Location Selector (supports City + Locality area) */}
          <button
            onClick={onOpenCityModal}
            className={`group flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-amber-500/30 hover:text-white'
                : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-amber-500/30 hover:text-zinc-950 shadow-sm'
            }`}
            id="navbar-city-selector"
          >
            <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            <span className="max-w-[100px] truncate">
              {selectedLocality ? `${selectedCity} • ${selectedLocality}` : selectedCity}
            </span>
            <ChevronDown className="h-3 w-3 text-neutral-500 transition-transform group-hover:translate-y-0.5" />
          </button>

          {/* Search Trigger */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {showSearch && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 160, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search movies..."
                  value={searchVal}
                  onChange={handleSearchChange}
                  className={`rounded-full border py-1.5 pl-3 pr-8 text-xs outline-none transition focus:border-amber-500/40 focus:ring-0 sm:w-48 ${
                    isDark
                      ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-500'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-900 placeholder-zinc-400'
                  }`}
                  autoFocus
                  id="navbar-search-input"
                />
              )}
            </AnimatePresence>
            <button
              onClick={() => {
                setShowSearch(!showSearch);
                if (showSearch) {
                  setSearchVal('');
                  onSearchQuery('');
                }
              }}
              className={`rounded-full p-2 transition ${
                isDark ? 'text-neutral-400 hover:bg-neutral-900 hover:text-white' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
              id="navbar-search-btn"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Theme Switcher Toggle button */}
          <button
            onClick={onToggleTheme}
            className={`rounded-full p-2 transition-all ${
              isDark ? 'text-neutral-400 hover:bg-neutral-900 hover:text-amber-400' : 'text-zinc-500 hover:bg-zinc-100 hover:text-amber-500'
            }`}
            id="navbar-theme-toggle"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          {/* Ticket History Badge shortcut */}
          {ticketHistoryCount > 0 && (
            <button
              onClick={onOpenTickets}
              className={`relative rounded-full p-2 transition ${
                isDark ? 'text-amber-400 hover:bg-neutral-900' : 'text-amber-600 hover:bg-zinc-100'
              }`}
              id="navbar-tickets-btn"
            >
              <Ticket className="h-4.5 w-4.5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-black text-black">
                {ticketHistoryCount}
              </span>
            </button>
          )}

          {/* Profile Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${
                isDark
                  ? 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-amber-500/40 hover:text-white'
                  : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-amber-500/40 hover:text-zinc-950 shadow-sm'
              }`}
              id="navbar-profile-btn"
            >
              <User className="h-4.5 w-4.5" />
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className={`absolute right-0 mt-2 z-50 w-64 rounded-2xl border p-4 shadow-xl backdrop-blur-xl ${
                      isDark ? 'border-neutral-800 bg-neutral-950/95 text-white' : 'border-zinc-200 bg-white/95 text-zinc-900'
                    }`}
                  >
                    <div className="border-b border-neutral-900/10 dark:border-neutral-900 pb-3 mb-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Miraj Premium Club</p>
                      <p className="truncate text-xs font-bold mt-1">
                        {user ? (user.email || user.phone || 'Royal Guest') : 'Guest Cinephile'}
                      </p>
                      {user && <p className="text-[10px] text-amber-500 font-bold mt-0.5">⭐ Royal Gold Member</p>}
                    </div>
                    
                    <div className="space-y-1">
                      {user ? (
                        <>
                          <button
                            onClick={() => {
                              onChangeTab('profile');
                              setShowProfileMenu(false);
                            }}
                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                              isDark ? 'text-neutral-300 hover:bg-neutral-900 hover:text-white' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                            }`}
                          >
                            <User className="h-4 w-4 text-amber-500" />
                            My Profile & Settings
                          </button>
                          <button
                            onClick={() => {
                              onChangeTab('profile'); // Shows bookings inside profile tab!
                              setShowProfileMenu(false);
                            }}
                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold ${
                              isDark ? 'text-neutral-300 hover:bg-neutral-900 hover:text-white' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                            }`}
                          >
                            <Ticket className="h-4 w-4 text-amber-500" />
                            My Ticket Bookings
                          </button>
                          <button
                            onClick={() => {
                              onLogout();
                              setShowProfileMenu(false);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-rose-500 hover:bg-rose-500/10"
                          >
                            <LogOut className="h-4 w-4" />
                            Logout
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            onOpenLoginModal();
                            setShowProfileMenu(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-xl bg-amber-500 py-2.5 px-3.5 text-center text-xs font-black text-black justify-center tracking-wider hover:bg-amber-400 transition"
                        >
                          <LogIn className="h-4 w-4" />
                          LOGIN / SIGN IN
                        </button>
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Mobile Secondary Navigation Header */}
      <div className={`flex lg:hidden items-center justify-around border-t px-2 py-1 transition-all ${
        isDark ? 'border-neutral-950 bg-neutral-950/90' : 'border-zinc-200 bg-zinc-50'
      }`}>
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`flex flex-col items-center py-1 text-[10px] font-bold transition-all ${
                isActive ? 'text-amber-500' : isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-950'
              }`}
            >
              <span className="truncate max-w-[54px]">{item.label}</span>
              {isActive && <div className="mt-0.5 h-0.5 w-3 rounded-full bg-amber-500" />}
            </button>
          );
        })}
      </div>
    </header>
  );
}
