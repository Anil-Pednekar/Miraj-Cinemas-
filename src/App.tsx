import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, MapPin, Ticket, QrCode, Calendar, Info, Clock, Play, Search, Star, Award, CheckCircle, SlidersHorizontal, RotateCcw, Tag, CreditCard, Smartphone, Download, Filter, Eye, Share2, ArrowLeft } from 'lucide-react';

// Data & Types
import { MOVIES, CINEMAS, SNACKS, getCinemasForLocation, getMoviesForCinema, OFFERS, getShowtimesForMovieAndCinema } from './data';
import { Movie, Cinema, Showtime, Seat, Snack } from './types';

// Components
import Navbar from './components/Navbar';
import CityModal from './components/CityModal';
import Hero from './components/Hero';
import NowShowing from './components/NowShowing';
import ComingSoon from './components/ComingSoon';
import MovieDetails from './components/MovieDetails';
import ShowtimeSelector from './components/ShowtimeSelector';
import SeatSelector from './components/SeatSelector';
import FoodOrdering from './components/FoodOrdering';
import Checkout from './components/Checkout';
import Offers from './components/Offers';
import Events from './components/Events';
import Membership from './components/Membership';
import Footer from './components/Footer';

// New Components
import AuthModal from './components/AuthModal';
import ProfileTab from './components/ProfileTab';
import SidebarFilter, { FilterState } from './components/SidebarFilter';
import ShareTicketModal from './components/ShareTicketModal';

export default function App() {
  // Core Navigation & Location State
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [selectedLocality, setSelectedLocality] = useState('Andheri');
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Homepage Movie Filter States
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedFormat, setSelectedFormat] = useState('All');
  const [selectedRating, setSelectedRating] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [copiedHomeOfferId, setCopiedHomeOfferId] = useState<string | null>(null);

  // Active Exploratory States
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Active Sequential Booking Workflow States
  const [bookingMovie, setBookingMovie] = useState<Movie | null>(null);
  const [bookingCinema, setBookingCinema] = useState<Cinema | null>(null);
  const [bookingShowtime, setBookingShowtime] = useState<Showtime | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [selectedSnacks, setSelectedSnacks] = useState<{ snack: Snack; quantity: number }[]>([]);
  const [foodStepCompleted, setFoodStepCompleted] = useState(false);
  const [cinemaBookingSelection, setCinemaBookingSelection] = useState<Cinema | null>(null);
  const [isCinemaLoading, setIsCinemaLoading] = useState(false);
  const [cinemaLoadError, setCinemaLoadError] = useState<string | null>(null);
  const [shareModalData, setShareModalData] = useState<{
    movieTitle: string;
    cinemaName: string;
    dateTime: string;
    seats: string[];
    bookingId: string;
    posterUrl: string;
  } | null>(null);

  // Concession Page Standalone Cart State
  const [standaloneCart, setStandaloneCart] = useState<Record<string, { snack: Snack; quantity: number }>>({});

  // Auth & Settings State — always starts as Guest (null)
  const [user, setUser] = useState<{ email?: string; phone?: string; name: string; avatarUrl?: string } | null>(null);

  // Sidebar Filter State
  const [sidebarFilters, setSidebarFilters] = useState<FilterState>({
    genres: [],
    languages: [],
    formats: [],
    ageRatings: [],
    status: 'all',
    minRating: 0,
  });
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState<string | undefined>(undefined);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const stored = localStorage.getItem('miraj-theme');
      return (stored === 'light' || stored === 'dark') ? stored : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem('miraj-settings');
      if (stored) return JSON.parse(stored);
    } catch {}
    return {
      notifications: true,
      emailAlerts: true,
      smsAlerts: false,
      motionEffects: true,
      soundEffects: true,
      accessibilityMode: false,
      compactView: false,
    };
  });

  // Ticket History — starts empty for guests
  const [ticketHistory, setTicketHistory] = useState<any[]>([]);
  const [showTicketsDrawer, setShowTicketsDrawer] = useState(false);
  const [activeSuccessReceipt, setActiveSuccessReceipt] = useState<any | null>(null);
  const [ticketMenuOpen, setTicketMenuOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('miraj-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('miraj-settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('miraj-user', JSON.stringify(user));
      } else {
        localStorage.removeItem('miraj-user');
      }
    } catch {}
  }, [user]);

  useEffect(() => {
    if (cinemaBookingSelection) {
      setIsCinemaLoading(true);
      setCinemaLoadError(null);
      const timer = setTimeout(() => {
        setIsCinemaLoading(false);
        try {
          if (!cinemaBookingSelection.id || !cinemaBookingSelection.name) {
            throw new Error("Missing cinema details");
          }
          const movies = getMoviesForCinema(cinemaBookingSelection.id);
          if (!movies || movies.length === 0) {
            throw new Error("No movies available at this location");
          }
        } catch (err: any) {
          setCinemaLoadError(err.message || "Unable to load movies for this cinema. Please try again.");
        }
      }, 700); // Simulated fetch for premium loading skeleton feel
      return () => clearTimeout(timer);
    } else {
      setIsCinemaLoading(false);
      setCinemaLoadError(null);
    }
  }, [cinemaBookingSelection]);

  // Handle setting toggles
  const handleToggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      // Play a nice click audio feedback if sound effects are enabled
      if (updated.soundEffects) {
        try {
          const context = new (window.AudioContext || (window as any).webkitAudioContext)();
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(key === 'accessibilityMode' ? 600 : 450, context.currentTime);
          gain.gain.setValueAtTime(0.04, context.currentTime);
          osc.connect(gain);
          gain.connect(context.destination);
          osc.start();
          osc.stop(context.currentTime + 0.1);
        } catch {}
      }
      return updated;
    });
  };

  // Get all cinemas and available movies for the selected location
  const locationCinemas = getCinemasForLocation(selectedCity, selectedLocality);
  const locationMovieIds = new Set<string>();
  locationCinemas.forEach(cinema => {
    getMoviesForCinema(cinema.id).forEach(movie => {
      locationMovieIds.add(movie.id);
    });
  });

  // Filter base movies list to include only those playing at selected location
  const locationMovies = MOVIES.filter(m => locationMovieIds.has(m.id));

  // Filter base movies list based on Search Query and Dropdown Filters + Sidebar Filters
  const filteredMovies = locationMovies.filter(movie => {
    // 1. Search Query Filter
    const matchesSearch = searchQuery === '' || 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));
      
    // 2. Top-bar Genre Filter (legacy)
    const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
    
    // 3. Language Filter
    const matchesLanguage = selectedLanguage === 'All' || movie.languages.includes(selectedLanguage);
    
    // 4. Format Filter
    const matchesFormat = selectedFormat === 'All' || movie.formats.includes(selectedFormat);
    
    // 5. Rating Filter
    const matchesRating = selectedRating === 'All' || movie.rating === selectedRating;
    
    // 6. Status Filter
    const matchesStatus = selectedStatus === 'All' || movie.status === selectedStatus;

    // 7. Sidebar Filters
    const matchesSidebarGenre = sidebarFilters.genres.length === 0 || sidebarFilters.genres.some(g => movie.genre.includes(g));
    const matchesSidebarLang = sidebarFilters.languages.length === 0 || sidebarFilters.languages.some(l => movie.languages.includes(l));
    const matchesSidebarFormat = sidebarFilters.formats.length === 0 || sidebarFilters.formats.some(f => movie.formats.includes(f));
    const matchesSidebarRating = sidebarFilters.ageRatings.length === 0 || sidebarFilters.ageRatings.includes(movie.rating);
    const matchesSidebarStatus = sidebarFilters.status === 'all' || movie.status === sidebarFilters.status;
    const matchesSidebarScore = sidebarFilters.minRating === 0 || movie.ratingScore >= sidebarFilters.minRating;
    
    return matchesSearch && matchesGenre && matchesLanguage && matchesFormat && matchesRating && matchesStatus
      && matchesSidebarGenre && matchesSidebarLang && matchesSidebarFormat && matchesSidebarRating && matchesSidebarStatus && matchesSidebarScore;
  });

  // Group movies for simplified browsing (No complicated filtering inputs!)
  const trendingMovies = filteredMovies.filter(m => m.ratingScore >= 9.2);
  const nowShowingMovies = filteredMovies.filter(m => m.status === 'now-showing');
  const comingSoonMovies = filteredMovies.filter(m => m.status === 'coming-soon');
  const recommendedMovies = filteredMovies.filter(m => m.ratingScore >= 8.9);

  // Reset booking workflow completely
  const resetBookingWorkflow = () => {
    setBookingMovie(null);
    setBookingCinema(null);
    setBookingShowtime(null);
    setSelectedSeats([]);
    setSelectedSnacks([]);
    setFoodStepCompleted(false);
  };

  const handleShowtimeSelectorBack = () => {
    if (cinemaBookingSelection) {
      setBookingMovie(null);
      setBookingCinema(null);
    } else {
      resetBookingWorkflow();
    }
  };

  // Handle successful ticket transaction completion
  const handleBookingSuccess = (bookingDetails: any) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const newReceipt = {
      ...bookingDetails,
      userName: user?.name || 'Guest',
      date: dateStr,
      bookingTime: timeStr,
    };
    setTicketHistory([newReceipt, ...ticketHistory]);
    setActiveSuccessReceipt(newReceipt);
    resetBookingWorkflow();
    setCinemaBookingSelection(null);
  };

  // Download ticket as text file
  const downloadTicket = (receipt: any) => {
    const seatStr = receipt.selectedSeats?.map((s: any) => s.id).join(', ') || 'N/A';
    const snackStr = receipt.selectedSnacks?.length
      ? receipt.selectedSnacks.map((item: any) => `${item.snack.name} x${item.quantity}`).join(', ')
      : 'None';
    const content = [
      '╔══════════════════════════════════════════════╗',
      '        MIRAJ CINEMAS — DIGITAL TICKET',
      '╚══════════════════════════════════════════════╝',
      '',
      `Booking ID   : ${receipt.bookingId}`,
      `Customer     : ${receipt.userName || 'Guest'}`,
      `Movie        : ${receipt.movie?.title || 'N/A'}`,
      `Cinema       : ${receipt.cinema?.name || 'N/A'}`,
      `Date & Time  : ${receipt.date || 'N/A'} • ${receipt.showtime?.time || 'N/A'}`,
      `Format       : ${receipt.showtime?.format || 'N/A'}`,
      `Seats        : ${seatStr}`,
      `Concessions  : ${snackStr}`,
      '',
      '──────────────────────────────────────────────',
      `Total Paid   : ₹${(receipt.finalTotal || 0).toLocaleString('en-IN')}`,
      'Status       : ✅ CONFIRMED',
      '──────────────────────────────────────────────',
      '',
      'QR Code (Placeholder):',
      '┌─────────────────┐',
      '│  ██  ██  ██  ██ │',
      '│  ██        ██   │',
      '│     ██  ██      │',
      '│  ██  ██  ██  ██ │',
      '└─────────────────┘',
      '',
      'Present this ticket at the cinema entry gate.',
      'Miraj Cinemas — Experience the Extraordinary.',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MIRAJ-TICKET-${receipt.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-all duration-300 font-sans selection:bg-amber-500 selection:text-black ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="miraj-root-container">
      
      {/* Decorative gradient light overlays */}
      <div className={`fixed top-0 left-1/4 -z-10 h-[500px] w-[500px] rounded-full blur-[150px] pointer-events-none transition-opacity duration-300 ${
        isDark ? 'bg-amber-500/[0.02]' : 'bg-amber-500/[0.04]'
      }`} />
      <div className={`fixed bottom-0 right-1/4 -z-10 h-[500px] w-[500px] rounded-full blur-[150px] pointer-events-none transition-opacity duration-300 ${
        isDark ? 'bg-amber-500/[0.015]' : 'bg-amber-500/[0.03]'
      }`} />

      {/* Persistent Sticky Navbar */}
      <Navbar
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          // Auto scroll to top
          window.scrollTo({ top: 0, behavior: 'smooth' });
          // Reset other active detail overlays to avoid visual overlaps
          setSelectedMovie(null);
          resetBookingWorkflow();
          setCinemaBookingSelection(null);
        }}
        selectedCity={selectedCity}
        selectedLocality={selectedLocality}
        onOpenCityModal={() => setCityModalOpen(true)}
        onSearchQuery={setSearchQuery}
        ticketHistoryCount={ticketHistory.length}
        onOpenTickets={() => setShowTicketsDrawer(true)}
        user={user}
        onOpenLoginModal={() => { setAuthModalMessage(undefined); setAuthModalOpen(true); }}
        onLogout={() => setUser(null)}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
      />

      {/* Main Dynamic Workspace Area */}
      <main className="relative z-10 min-h-[60vh]" id="app-workspace">
        
        {/* If user is active in booking workflow */}
        {bookingMovie && (
          <div>
            {/* Step 1: Select Showtime (No showtime chosen yet) */}
            {!bookingShowtime && (
              <ShowtimeSelector
                movie={bookingMovie}
                selectedCity={selectedCity}
                selectedLocality={selectedLocality}
                onBack={handleShowtimeSelectorBack}
                onSelectShowtime={(cinema, showtime) => {
                  setBookingCinema(cinema);
                  setBookingShowtime(showtime);
                }}
                cinemaRestriction={cinemaBookingSelection}
                theme={theme}
              />
            )}

            {/* Step 2: Interactive Seat Selection Map */}
            {bookingShowtime && bookingCinema && selectedSeats.length === 0 && (
              <SeatSelector
                movie={bookingMovie}
                cinema={bookingCinema}
                showtime={bookingShowtime}
                onBack={() => {
                  setBookingShowtime(null);
                  if (!cinemaBookingSelection) {
                    setBookingCinema(null);
                  }
                }}
                onConfirmSeats={(seats) => {
                  setSelectedSeats(seats);
                }}
                theme={theme}
              />
            )}

            {/* Step 3: Food Concession Connoisseur Menu */}
            {bookingShowtime && bookingCinema && selectedSeats.length > 0 && !foodStepCompleted && (
              <FoodOrdering
                movie={bookingMovie}
                cinema={bookingCinema}
                showtime={bookingShowtime}
                onBack={() => {
                  setSelectedSeats([]);
                }}
                onConfirmSnacks={(snacks) => {
                  setSelectedSnacks(snacks || []);
                  setFoodStepCompleted(true);
                }}
                theme={theme}
              />
            )}

            {/* Step 4: Final Invoice & Payment Gateway */}
            {bookingShowtime && bookingCinema && selectedSeats.length > 0 && foodStepCompleted && (
              <Checkout
                movie={bookingMovie}
                cinema={bookingCinema}
                showtime={bookingShowtime}
                selectedSeats={selectedSeats}
                selectedSnacks={selectedSnacks}
                onBack={() => {
                  setFoodStepCompleted(false);
                }}
                onBookingSuccess={handleBookingSuccess}
                theme={theme}
                user={user}
                onRequireLogin={() => {
                  setAuthModalMessage("Please log in to continue with your booking and complete the payment.");
                  setAuthModalOpen(true);
                }}
              />
            )}
          </div>
        )}

        {/* If user clicked to inspect Movie Details Page */}
        {!bookingMovie && selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            onBack={() => setSelectedMovie(null)}
            onBookMovie={(movie) => {
              setSelectedMovie(null);
              setBookingMovie(movie);
              if (cinemaBookingSelection) {
                setBookingCinema(cinemaBookingSelection);
              }
            }}
            theme={theme}
          />
        )}

        {/* Otherwise, standard tabbed workspace */}
        {!bookingMovie && !selectedMovie && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Home Tab */}
              {activeTab === 'home' && (
                <div>
                  <Hero
                    movies={filteredMovies}
                    onBookMovie={(movie) => setBookingMovie(movie)}
                    onSelectMovie={(movie) => setSelectedMovie(movie)}
                  />

                  {/* Luxury Filter Interface */}
                  <div className={`py-8 border-y transition-all ${
                    isDark 
                      ? 'border-neutral-900 bg-neutral-950/60' 
                      : 'border-zinc-200 bg-white shadow-sm'
                  }`}>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <SlidersHorizontal className="h-5 w-5 text-amber-500 animate-pulse" />
                            <div>
                              <h3 className={`font-serif text-lg font-black tracking-wide uppercase ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                                Refine <span className="text-amber-500">Selection</span>
                              </h3>
                              <p className={`text-[11px] mt-0.5 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>
                                Customize format, language, or age restrictions for premium auditoriums
                              </p>
                            </div>
                          </div>

                          {/* Reset Filters - Mobile only */}
                          {(selectedGenre !== 'All' || selectedLanguage !== 'All' || selectedFormat !== 'All' || selectedRating !== 'All' || selectedStatus !== 'All') && (
                            <button
                              onClick={() => {
                                setSelectedGenre('All');
                                setSelectedLanguage('All');
                                setSelectedFormat('All');
                                setSelectedRating('All');
                                setSelectedStatus('All');
                              }}
                              className="lg:hidden flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-amber-500 hover:text-amber-600 transition"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              <span>RESET</span>
                            </button>
                          )}
                        </div>

                        {/* Dropdown Filters Grid */}
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 flex-1 max-w-4xl">
                          {/* 1. Genre */}
                          <div className="space-y-1.5">
                            <label className={`block text-[10px] font-black tracking-widest ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              GENRE
                            </label>
                            <select
                              value={selectedGenre}
                              onChange={(e) => setSelectedGenre(e.target.value)}
                              className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none focus:border-amber-500/50 transition cursor-pointer ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-neutral-200'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm'
                              }`}
                            >
                              {['All', 'Sci-Fi', 'Action', 'Adventure', 'Thriller', 'Fantasy', 'Drama', 'Comedy', 'Horror', 'Romance'].map(g => (
                                <option key={g} value={g} className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>{g}</option>
                              ))}
                            </select>
                          </div>

                          {/* 2. Language */}
                          <div className="space-y-1.5">
                            <label className={`block text-[10px] font-black tracking-widest ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              LANGUAGE
                            </label>
                            <select
                              value={selectedLanguage}
                              onChange={(e) => setSelectedLanguage(e.target.value)}
                              className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none focus:border-amber-500/50 transition cursor-pointer ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-neutral-200'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm'
                              }`}
                            >
                              {['All', 'English', 'Hindi', 'Tamil', 'Telugu', 'Japanese'].map(l => (
                                <option key={l} value={l} className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>{l}</option>
                              ))}
                            </select>
                          </div>

                          {/* 3. Format */}
                          <div className="space-y-1.5">
                            <label className={`block text-[10px] font-black tracking-widest ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              FORMAT
                            </label>
                            <select
                              value={selectedFormat}
                              onChange={(e) => setSelectedFormat(e.target.value)}
                              className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none focus:border-amber-500/50 transition cursor-pointer ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-neutral-200'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm'
                              }`}
                            >
                              {['All', '2D', '3D', 'IMAX 3D', '4DX', 'IMAX 2D'].map(f => (
                                <option key={f} value={f} className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>{f}</option>
                              ))}
                            </select>
                          </div>

                          {/* 4. Age Rating */}
                          <div className="space-y-1.5">
                            <label className={`block text-[10px] font-black tracking-widest ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              RATING
                            </label>
                            <select
                              value={selectedRating}
                              onChange={(e) => setSelectedRating(e.target.value)}
                              className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none focus:border-amber-500/50 transition cursor-pointer ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-neutral-200'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm'
                              }`}
                            >
                              {['All', 'U', 'UA', 'A'].map(r => (
                                <option key={r} value={r} className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>{r}</option>
                              ))}
                            </select>
                          </div>

                          {/* 5. Show Status */}
                          <div className="space-y-1.5 col-span-2 sm:col-span-1">
                            <label className={`block text-[10px] font-black tracking-widest ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                              STATUS
                            </label>
                            <select
                              value={selectedStatus}
                              onChange={(e) => setSelectedStatus(e.target.value)}
                              className={`w-full text-xs font-semibold py-2.5 px-3 rounded-xl border outline-none focus:border-amber-500/50 transition cursor-pointer ${
                                isDark
                                  ? 'border-neutral-800 bg-neutral-900 text-neutral-200'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm'
                              }`}
                            >
                              <option value="All" className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>All Statuses</option>
                              <option value="now-showing" className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>Now Showing</option>
                              <option value="coming-soon" className={isDark ? 'bg-neutral-950 text-white' : 'bg-white text-zinc-900'}>Coming Soon</option>
                            </select>
                          </div>
                        </div>

                        {/* Reset Filters Button - Desktop only */}
                        {(selectedGenre !== 'All' || selectedLanguage !== 'All' || selectedFormat !== 'All' || selectedRating !== 'All' || selectedStatus !== 'All') && (
                          <button
                            onClick={() => {
                              setSelectedGenre('All');
                              setSelectedLanguage('All');
                              setSelectedFormat('All');
                              setSelectedRating('All');
                              setSelectedStatus('All');
                            }}
                            className="hidden lg:flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/5 px-4 py-3.5 text-xs font-bold text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/50 transition"
                          >
                            <RotateCcw className="h-4 w-4" />
                            <span>RESET ALL FILTERS</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Mobile filter button */}
                  <div className="lg:hidden px-4 mb-4">
                    <button
                      onClick={() => setSidebarMobileOpen(true)}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white' : 'border-zinc-200 bg-white text-zinc-700 shadow-sm'}`}
                    >
                      <Filter className="h-4 w-4 text-amber-500" />
                      Filters
                      {(sidebarFilters.genres.length + sidebarFilters.languages.length + sidebarFilters.formats.length + sidebarFilters.ageRatings.length + (sidebarFilters.status !== 'all' ? 1 : 0) + (sidebarFilters.minRating > 0 ? 1 : 0)) > 0 && (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[8px] font-black text-black">
                          {sidebarFilters.genres.length + sidebarFilters.languages.length + sidebarFilters.formats.length + sidebarFilters.ageRatings.length + (sidebarFilters.status !== 'all' ? 1 : 0) + (sidebarFilters.minRating > 0 ? 1 : 0)}
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Sidebar + Content layout */}
                  <div className="flex gap-6 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SidebarFilter
                      filters={sidebarFilters}
                      onFiltersChange={setSidebarFilters}
                      theme={theme}
                      isMobileOpen={sidebarMobileOpen}
                      onCloseMobile={() => setSidebarMobileOpen(false)}
                    />
                    <div className="flex-1 min-w-0">
                      <NowShowing
                        movies={filteredMovies}
                        onBookMovie={(movie) => setBookingMovie(movie)}
                        onSelectMovie={(movie) => setSelectedMovie(movie)}
                        theme={theme}
                      />
                      <ComingSoon
                        movies={filteredMovies}
                        theme={theme}
                        onSelectMovie={(movie) => setSelectedMovie(movie)}
                      />
                    </div>
                  </div>

                  {/* Dedicated Offers Section on Home Page */}
                  <div className={`py-16 transition-all border-t ${
                    isDark ? 'bg-neutral-950 text-white border-neutral-900/60' : 'bg-zinc-50 text-zinc-900 border-zinc-200'
                  }`}>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                      {/* Section Header */}
                      <div className={`flex items-center justify-between border-b pb-4 mb-8 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                        <div className="flex items-center gap-2.5">
                          <Tag className="h-5 w-5 text-amber-500" />
                          <h2 className={`font-serif text-xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                            Exclusive <span className="text-amber-500">Offers & Deals</span>
                          </h2>
                        </div>
                        <button
                          onClick={() => {
                            setActiveTab('offers');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-xs font-bold text-amber-500 hover:text-amber-600 tracking-wide uppercase transition-all"
                        >
                          View All Offers →
                        </button>
                      </div>

                      {/* Horizontal Scrollable Offers Carousel */}
                      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-amber-500/20 scrollbar-track-transparent">
                        {OFFERS.slice(0, 3).map((offer) => {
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
                            <div
                              key={offer.id}
                              className={`group min-w-[310px] md:min-w-[400px] flex-1 max-w-md relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 ${
                                isDark
                                  ? 'border-neutral-900 bg-neutral-950/40 hover:border-amber-500/35'
                                  : 'border-zinc-200 bg-white hover:border-amber-500/50 shadow-sm hover:shadow-md'
                              }`}
                            >
                              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-amber-500/5 blur-2xl transition duration-500 group-hover:bg-amber-500/10" />

                              <div className="flex gap-4 relative z-10">
                                {/* Thumbnail */}
                                <div className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl ${
                                  isDark ? 'bg-neutral-900' : 'bg-zinc-100'
                                }`}>
                                  <img
                                    src={offer.imageUrl}
                                    alt={offer.title}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className={`absolute inset-0 ${isDark ? 'bg-neutral-950/20' : 'bg-zinc-900/10'}`} />
                                  <div className={`absolute top-1.5 left-1.5 rounded-md border p-1 backdrop-blur-sm ${iconColor}`}>
                                    <Icon className="h-3 w-3" />
                                  </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 flex flex-col justify-between min-w-0">
                                  <div>
                                    <span className="text-[9px] uppercase font-bold tracking-widest text-amber-500">
                                      {offer.type === 'membership' ? 'GOLD CLASS' : offer.type.toUpperCase() + ' PARTNER'}
                                    </span>
                                    <h3 className={`font-serif text-sm font-bold mt-0.5 leading-snug truncate ${
                                      isDark ? 'text-white' : 'text-zinc-900'
                                    }`}>
                                      {offer.title}
                                    </h3>
                                    <p className={`text-[11px] line-clamp-2 mt-1 leading-relaxed ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>
                                      {offer.description}
                                    </p>
                                  </div>

                                  <div className="mt-3 flex items-center justify-between border-t border-dashed border-neutral-900/10 dark:border-neutral-900/50 pt-2.5">
                                    <span className="text-[10px] font-mono font-bold text-amber-500">CODE: {offer.code}</span>
                                    <button
                                      onClick={() => {
                                        navigator.clipboard.writeText(offer.code);
                                        setCopiedHomeOfferId(offer.id);
                                        setTimeout(() => setCopiedHomeOfferId(null), 2000);
                                      }}
                                      className={`text-[10px] font-bold px-2.5 py-1 rounded-lg transition ${
                                        copiedHomeOfferId === offer.id
                                          ? 'bg-emerald-500 text-white'
                                          : isDark
                                            ? 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                                            : 'bg-zinc-100 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200'
                                      }`}
                                    >
                                      {copiedHomeOfferId === offer.id ? 'Copied!' : 'Copy Code'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Movies Tab (Curated simplified showcase with search bar) */}
              {activeTab === 'movies' && (
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="movies-explorer-tab">
                  {/* Tab Title & Description */}
                  <div className="border-b border-neutral-900/10 dark:border-neutral-900 pb-5 mb-10 text-center max-w-3xl mx-auto">
                    <h1 className={`font-serif text-3xl font-black sm:text-5xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                      Experience <span className="text-amber-500">Blockbusters</span>
                    </h1>
                    <p className={`text-sm mt-3 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                      Explore our stellar portfolio of curated IMAX, 4DX, and Gold Class cinematic marvels showing at Miraj Cinemas.
                    </p>

                    {/* Integrated Search Box */}
                    <div className="mt-8 max-w-xl mx-auto relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search blockbuster movies by title, cast or genre..."
                        className={`w-full rounded-2xl border py-4 pl-12 pr-4 text-sm outline-none transition focus:border-amber-500/50 focus:ring-0 ${
                          isDark
                            ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-500'
                            : 'border-zinc-200 bg-white text-zinc-900 placeholder-zinc-400 shadow-sm'
                        }`}
                        id="movies-tab-search-input"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* If user searched */}
                  {searchQuery ? (
                    <div>
                      <h2 className={`font-serif text-xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                        <span className="h-1.5 w-5 rounded-full bg-amber-500" />
                        Search Results ({filteredMovies.length})
                      </h2>
                      {filteredMovies.length > 0 ? (
                        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                          {filteredMovies.map((movie) => (
                            <MovieGridCard
                              key={movie.id}
                              movie={movie}
                              isDark={isDark}
                              onSelect={() => setSelectedMovie(movie)}
                              onBook={() => setBookingMovie(movie)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="py-20 text-center text-neutral-500">
                          <p className="text-sm">No movies found matching &quot;{searchQuery}&quot;.</p>
                          <button
                            onClick={() => setSearchQuery('')}
                            className="mt-4 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2 text-xs font-semibold text-white"
                          >
                            Clear Query
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Show original requested categories */
                    <div className="space-y-16">
                      
                      {/* 1. Trending Movies Section */}
                      {trendingMovies.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 border-b border-neutral-900/10 dark:border-neutral-900 pb-3 mb-6">
                            <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" />
                            <h2 className={`font-serif text-xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                              Trending <span className="text-amber-500">Movies</span>
                            </h2>
                          </div>
                          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {trendingMovies.map((movie) => (
                              <MovieGridCard
                                key={movie.id}
                                movie={movie}
                                isDark={isDark}
                                onSelect={() => setSelectedMovie(movie)}
                                onBook={() => setBookingMovie(movie)}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. Now Showing Section */}
                      {nowShowingMovies.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 border-b border-neutral-900/10 dark:border-neutral-900 pb-3 mb-6">
                            <span className="h-1.5 w-5 rounded-full bg-emerald-500" />
                            <h2 className={`font-serif text-xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                              Now <span className="text-emerald-500">Showing</span>
                            </h2>
                          </div>
                          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {nowShowingMovies.map((movie) => (
                              <MovieGridCard
                                key={movie.id}
                                movie={movie}
                                isDark={isDark}
                                onSelect={() => setSelectedMovie(movie)}
                                onBook={() => setBookingMovie(movie)}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 3. Coming Soon Section */}
                      {comingSoonMovies.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 border-b border-neutral-900/10 dark:border-neutral-900 pb-3 mb-6">
                            <span className="h-1.5 w-5 rounded-full bg-amber-500" />
                            <h2 className={`font-serif text-xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                              Coming <span className="text-amber-500">Soon</span>
                            </h2>
                          </div>
                          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {comingSoonMovies.map((movie) => (
                              <MovieGridCard
                                key={movie.id}
                                movie={movie}
                                isDark={isDark}
                                onSelect={() => setSelectedMovie(movie)}
                                onBook={() => setBookingMovie(movie)}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 4. Recommended Movies Section */}
                      {recommendedMovies.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 border-b border-neutral-900/10 dark:border-neutral-900 pb-3 mb-6">
                            <span className="h-1.5 w-5 rounded-full bg-amber-500" />
                            <h2 className={`font-serif text-xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                              Recommended <span className="text-amber-500">Movies</span>
                            </h2>
                          </div>
                          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {recommendedMovies.map((movie) => (
                              <MovieGridCard
                                key={movie.id}
                                movie={movie}
                                isDark={isDark}
                                onSelect={() => setSelectedMovie(movie)}
                                onBook={() => setBookingMovie(movie)}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              )}

              {/* Cinemas Tab (Venues Explorer) */}
              {activeTab === 'cinemas' && (
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="cinemas-explorer-tab">
                  {cinemaBookingSelection ? (
                    /* Cinema-first: Movie selector list playing at this cinema */
                    <div id="cinema-movie-selector">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-900/10 dark:border-neutral-900 pb-5 mb-8">
                        <div>
                          <button
                            onClick={() => setCinemaBookingSelection(null)}
                            className={`flex items-center gap-1 text-xs font-bold transition mb-2 ${
                              isDark ? 'text-amber-500 hover:text-amber-400' : 'text-amber-600 hover:text-amber-700'
                            }`}
                            id="cinema-movies-back-btn"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Back to Cinemas</span>
                          </button>
                          <h1 className={`font-serif text-2xl font-black sm:text-3xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                            Now Playing at <span className="text-amber-500">{cinemaBookingSelection.name}</span>
                          </h1>
                          <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>
                            {cinemaBookingSelection.location}
                          </p>
                        </div>
                        <span className="rounded-lg bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 text-xs font-bold text-amber-500 self-start sm:self-center">
                          ★ {cinemaBookingSelection.rating}
                        </span>
                      </div>

                      {isCinemaLoading ? (
                        /* Branded Loading Skeleton Grid */
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
                          {Array.from({ length: 3 }).map((_, idx) => (
                            <div
                              key={idx}
                              className={`rounded-3xl border p-5 h-[340px] flex flex-col justify-between ${
                                isDark ? 'border-neutral-900 bg-neutral-950/40' : 'border-zinc-200 bg-white shadow-sm'
                              }`}
                            >
                              <div className="flex gap-4">
                                <div className={`h-36 w-24 rounded-xl shrink-0 ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                                <div className="space-y-3 flex-1 mt-2">
                                  <div className={`h-4 w-3/4 rounded ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                                  <div className={`h-3 w-1/2 rounded ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                                  <div className={`h-3 w-5/6 rounded ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                                </div>
                              </div>
                              <div className={`h-12 w-full rounded-xl mt-4 ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                              <div className="flex gap-2 mt-4">
                                <div className={`h-9 flex-1 rounded-xl ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                                <div className={`h-9 flex-1 rounded-xl ${isDark ? 'bg-neutral-900' : 'bg-zinc-200'}`} />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : cinemaLoadError ? (
                        /* Friendly Error State */
                        <div className="py-20 text-center max-w-md mx-auto space-y-4">
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                            <X className="h-6 w-6" />
                          </div>
                          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Unable to load movies</h3>
                          <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>{cinemaLoadError}</p>
                          <div className="flex justify-center gap-3 pt-2">
                            <button
                              onClick={() => {
                                setIsCinemaLoading(true);
                                setCinemaLoadError(null);
                                setTimeout(() => {
                                  try {
                                    const movies = getMoviesForCinema(cinemaBookingSelection.id);
                                    if (!movies || movies.length === 0) {
                                      throw new Error("No movies available at this location");
                                    }
                                    setIsCinemaLoading(false);
                                  } catch (err: any) {
                                    setIsCinemaLoading(false);
                                    setCinemaLoadError(err.message || "Unable to load movies for this cinema. Please try again.");
                                  }
                                }, 600);
                              }}
                              className="rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-xs font-black text-black transition"
                            >
                              Retry
                            </button>
                            <button
                              onClick={() => setCinemaBookingSelection(null)}
                              className={`rounded-xl border px-5 py-2.5 text-xs font-bold transition ${
                                isDark ? 'border-neutral-800 text-neutral-300' : 'border-zinc-250 text-zinc-650'
                              }`}
                            >
                              Back to Cinemas
                            </button>
                          </div>
                        </div>
                      ) : getMoviesForCinema(cinemaBookingSelection.id).length > 0 ? (
                        /* Actual Movie Grid playing at this Cinema */
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                          {getMoviesForCinema(cinemaBookingSelection.id).map((movie) => {
                            const showtimes = getShowtimesForMovieAndCinema(movie.id, cinemaBookingSelection.id);
                            return (
                              <div
                                key={movie.id}
                                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border p-4 transition-all hover:border-amber-500/25 ${
                                  isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
                                }`}
                                id={`cinema-movie-card-${movie.id}`}
                              >
                                <div className="flex gap-4">
                                  {/* Movie Poster */}
                                  <div
                                    onClick={() => setSelectedMovie(movie)}
                                    className="relative h-36 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-neutral-900 cursor-pointer shadow-md"
                                  >
                                    <img
                                      src={movie.posterUrl}
                                      alt={movie.title}
                                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    <span className="absolute top-1.5 left-1.5 rounded bg-amber-500/90 backdrop-blur-sm px-1.5 py-0.5 text-[7px] font-black text-black uppercase">
                                      {movie.rating}
                                    </span>
                                  </div>

                                  {/* Movie Details Info */}
                                  <div className="flex-1 min-w-0">
                                    <h3
                                      onClick={() => setSelectedMovie(movie)}
                                      className={`font-serif text-sm font-bold transition cursor-pointer line-clamp-1 hover:text-amber-500 ${
                                        isDark ? 'text-white hover:text-amber-400' : 'text-zinc-900 hover:text-amber-500'
                                      }`}
                                    >
                                      {movie.title}
                                    </h3>
                                    <p className={`text-[10px] mt-1 line-clamp-1 ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>
                                      {movie.genre.join(', ')} • {movie.duration}
                                    </p>
                                    <div className="flex items-center gap-1.5 mt-2">
                                      <span className="text-[10px] font-bold text-amber-500">★ {movie.ratingScore}/10</span>
                                      <span className={`text-[9px] ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>({movie.votes})</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1 mt-2.5">
                                      {movie.languages.slice(0, 2).map((lang, idx) => (
                                        <span key={idx} className={`rounded px-1.5 py-0.5 text-[8px] font-semibold ${
                                          isDark ? 'bg-neutral-900 text-neutral-400' : 'bg-zinc-100 text-zinc-650'
                                        }`}>
                                          {lang}
                                        </span>
                                      ))}
                                      {movie.formats.slice(0, 2).map((fmt, idx) => (
                                        <span key={idx} className="rounded bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 text-[8px] text-amber-500 font-bold uppercase">
                                          {fmt}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {/* Available Showtimes timings */}
                                <div className="mt-4 pt-3 border-t border-neutral-900/10 dark:border-neutral-900">
                                  <span className="text-[9px] uppercase font-bold text-neutral-500 block mb-2">Available Showtimes</span>
                                  {showtimes.length > 0 ? (
                                    <div className="flex flex-wrap gap-1.5">
                                      {showtimes.map((st) => (
                                        <button
                                          key={st.id}
                                          onClick={() => {
                                            setBookingCinema(cinemaBookingSelection);
                                            setBookingMovie(movie);
                                            setBookingShowtime(st);
                                            setSelectedSeats([]);
                                          }}
                                          className={`rounded-lg px-2.5 py-1 text-center transition hover:scale-[1.02] active:scale-95 ${
                                            isDark
                                              ? 'border border-neutral-800 bg-neutral-900/40 text-neutral-250 hover:bg-neutral-800 hover:text-white'
                                              : 'border border-zinc-200 bg-zinc-50 text-zinc-755 hover:bg-zinc-150 hover:text-zinc-950 shadow-sm'
                                          }`}
                                          id={`cinema-showtime-chip-${st.id}`}
                                        >
                                          <span className="text-[10px] font-bold block">{st.time}</span>
                                          <span className="text-[7px] text-neutral-500 block">{st.format} • ₹{st.price}</span>
                                        </button>
                                      ))}
                                    </div>
                                  ) : (
                                    <span className="text-[10px] text-neutral-500 italic">No showtimes today.</span>
                                  )}
                                </div>

                                {/* Book Now & Details Buttons */}
                                <div className="mt-4 pt-3 border-t border-neutral-900/10 dark:border-neutral-900 flex gap-2">
                                  <button
                                    onClick={() => setSelectedMovie(movie)}
                                    className={`flex-1 rounded-xl border py-2 text-xs font-bold transition ${
                                      isDark
                                        ? 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:text-white'
                                        : 'border-zinc-200 bg-zinc-50 text-zinc-650 hover:bg-zinc-100 hover:text-zinc-900 shadow-sm'
                                    }`}
                                  >
                                    Details
                                  </button>
                                  {movie.status === 'now-showing' && (
                                    <button
                                      onClick={() => {
                                        setBookingCinema(cinemaBookingSelection);
                                        setBookingMovie(movie);
                                      }}
                                      className="flex-1 rounded-xl bg-amber-500 py-2 text-xs font-black text-black hover:bg-amber-400 transition shadow-md shadow-amber-500/10"
                                      id={`cinema-book-btn-${movie.id}`}
                                    >
                                      Book Now
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="py-20 text-center">
                          <Ticket className="mx-auto h-12 w-12 text-neutral-500 animate-bounce mb-4" />
                          <p className="text-sm font-bold text-neutral-400">No movies currently playing at this venue.</p>
                          <p className="text-xs text-neutral-500 mt-1">Please browse another luxury cinema.</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Default: List of all cinemas */
                    <div>
                      <div className="border-b border-neutral-900/10 dark:border-neutral-900 pb-5 mb-8">
                        <h1 className={`font-serif text-3xl font-black sm:text-4xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                          Our Luxury <span className="text-amber-550 dark:text-amber-400">Cinemas</span>
                        </h1>
                        <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Discover world-class premium auditoriums near you featuring recliners, gourmet counters, and kids play areas.</p>
                      </div>

                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {locationCinemas.map((cinema) => (
                          <div
                            key={cinema.id}
                            className={`rounded-3xl border p-6 shadow-xl flex flex-col justify-between ${
                              isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white'
                            }`}
                            id={`cinemas-tab-card-${cinema.id}`}
                          >
                            <div className="space-y-4">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className={`font-serif text-lg font-bold hover:text-amber-550 transition cursor-pointer ${isDark ? 'text-white' : 'text-zinc-900'}`}>{cinema.name}</h3>
                                  <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{cinema.location} • <span className="text-amber-500 font-semibold">{cinema.distance}</span></p>
                                </div>
                                <span className="rounded-lg bg-amber-500/10 border border-amber-500/25 px-2.5 py-1 text-xs font-bold text-amber-500">
                                  ★ {cinema.rating}
                                </span>
                              </div>

                              <div className="space-y-3">
                                <div>
                                  <span className="text-[9px] uppercase font-bold text-neutral-500 block">Screens & Formats</span>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {cinema.formats.map((fmt, idx) => (
                                      <span key={idx} className="rounded bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-[9px] text-amber-500 font-bold uppercase">
                                        {fmt}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-[9px] uppercase font-bold text-neutral-500 block">Featured Amenities</span>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {cinema.amenities.map((amenity, idx) => (
                                      <span key={idx} className={`rounded border px-2 py-0.5 text-[9px] font-medium ${
                                        isDark ? 'bg-neutral-900/40 border-neutral-800 text-neutral-400' : 'bg-zinc-100 border-zinc-200 text-zinc-650'
                                      }`}>
                                        {amenity}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Quick action: browse movies */}
                            <div className={`mt-8 pt-4 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-100'}`}>
                              <button
                                onClick={() => {
                                  setCinemaBookingSelection(cinema);
                                }}
                                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 py-3 text-xs font-black text-black transition shadow-md"
                                id={`book-tickets-at-cinema-${cinema.id}`}
                              >
                                <Ticket className="h-4 w-4" />
                                <span>BOOK TICKETS AT THIS CINEMA</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Concessions / Food Tab (Standalone browsable) */}
              {activeTab === 'food' && (
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="food-standalone-tab">
                  <div className="border-b border-neutral-900/10 dark:border-neutral-900 pb-5 mb-8">
                    <h1 className={`font-serif text-3xl font-black sm:text-4xl ${isDark ? 'text-white' : 'text-zinc-950'}`}>
                      Miraj Cinemas <span className="text-amber-500">Concessions</span>
                    </h1>
                    <p className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Browse our hand-crafted culinary menus. Hot loaded nachos, gourmet popcorn, fresh pizzas, and mocktails.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {SNACKS.map((snack) => {
                      const qty = standaloneCart[snack.id]?.quantity || 0;
                      return (
                        <div
                          key={snack.id}
                          className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3.5 transition hover:border-amber-500/25 ${
                            isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
                          }`}
                          id={`food-card-standalone-${snack.id}`}
                        >
                          <div>
                            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-900">
                              <img
                                src={snack.imageUrl}
                                alt={snack.name}
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="mt-4">
                              <h3 className={`font-serif text-sm font-bold leading-tight group-hover:text-amber-500 transition ${isDark ? 'text-white' : 'text-zinc-800'}`}>{snack.name}</h3>
                              <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{snack.description}</p>
                            </div>
                          </div>

                          <div className={`mt-6 flex items-center justify-between border-t pt-3 ${isDark ? 'border-neutral-900' : 'border-zinc-100'}`}>
                            <span className={`font-mono text-sm font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>₹{snack.price}</span>
                            
                            {/* Simple inline add */}
                            {qty > 0 ? (
                              <div className="flex items-center gap-2 rounded-lg bg-neutral-900 px-2 py-1 text-xs">
                                <button
                                  onClick={() => {
                                    setStandaloneCart(prev => {
                                      const existing = prev[snack.id];
                                      if (existing.quantity === 1) {
                                        const copy = { ...prev };
                                        delete copy[snack.id];
                                        return copy;
                                      }
                                      return { ...prev, [snack.id]: { snack, quantity: existing.quantity - 1 } };
                                    });
                                  }}
                                  className="text-neutral-400 hover:text-white"
                                >
                                  -
                                </button>
                                <span className="font-bold text-amber-500">{qty}</span>
                                <button
                                  onClick={() => {
                                    setStandaloneCart(prev => ({ ...prev, [snack.id]: { snack, quantity: (prev[snack.id]?.quantity || 0) + 1 } }));
                                  }}
                                  className="text-neutral-400 hover:text-white"
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  setStandaloneCart(prev => ({ ...prev, [snack.id]: { snack, quantity: 1 } }));
                                }}
                                className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-500 hover:bg-amber-500/20 transition-all cursor-pointer"
                              >
                                Add item
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Standalone Concession Floating cart summary if items added */}
                  {Object.values(standaloneCart).length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="fixed bottom-6 right-6 z-30"
                    >
                      <div className="rounded-2xl border border-amber-500/30 bg-neutral-900 p-4 shadow-xl shadow-black max-w-sm">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-white">Concessions Cart</span>
                          <button
                            onClick={() => setStandaloneCart({})}
                            className="text-xs text-neutral-400 hover:text-white"
                          >
                            Clear
                          </button>
                        </div>
                        <p className="text-xs text-neutral-400 leading-relaxed">You have selected {(Object.values(standaloneCart) as { snack: Snack; quantity: number }[]).reduce((acc, i) => acc + i.quantity, 0)} concessions. Reserve movie showtime tickets to include these in your in-theater seat delivery service.</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Offers Tab */}
              {activeTab === 'offers' && <Offers theme={theme} />}

              {/* Events Tab */}
              {activeTab === 'events' && <Events theme={theme} />}

              {/* Membership Tab */}
              {activeTab === 'membership' && <Membership theme={theme} />}

              {/* My Profile & Settings Tab (ProfileTab) */}
              {activeTab === 'profile' && (
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                  <ProfileTab
                    user={user}
                    onLogout={() => {
                      setUser(null);
                      setActiveTab('home');
                    }}
                    onOpenLoginModal={() => { setAuthModalMessage(undefined); setAuthModalOpen(true); }}
                    onUpdateUser={(updated) => setUser(updated)}
                    ticketHistory={ticketHistory}
                    settings={settings}
                    onToggleSetting={handleToggleSetting}
                    theme={theme}
                    onShareTicket={(ticketData) => setShareModalData(ticketData)}
                  />
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        )}

      </main>

      {/* Download App is placed on Homepage only */}

      {/* Global Page Footer */}
      <Footer
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setSelectedMovie(null);
          resetBookingWorkflow();
        }}
        theme={theme}
      />

      {/* City & Locality Picker Overlay Modal */}
      <CityModal
        isOpen={cityModalOpen}
        onClose={() => setCityModalOpen(false)}
        selectedCity={selectedCity}
        selectedLocality={selectedLocality}
        onSelectCityAndLocality={(city, locality) => {
          setSelectedCity(city);
          setSelectedLocality(locality);
          setCityModalOpen(false);
          // Set active view to home when location shifts
          setActiveTab('home');
          setSelectedMovie(null);
          resetBookingWorkflow();
        }}
        theme={theme}
      />

      {/* OTP Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        theme={theme}
        message={authModalMessage}
        onLoginSuccess={(userData) => {
          setUser(userData);
          setAuthModalOpen(false);
        }}
      />

      {/* Ticket History / Booked Receipts Drawer Modal */}
      <AnimatePresence>
        {showTicketsDrawer && (
          <div className="fixed inset-0 z-50 flex items-center justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTicketsDrawer(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Slideout Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`relative h-full w-full max-w-md border-l p-6 shadow-2xl overflow-y-auto ${
                isDark ? 'border-neutral-900 bg-neutral-950 text-white' : 'border-zinc-200 bg-white text-zinc-900'
              }`}
            >
              <div className={`flex items-center justify-between border-b pb-4 mb-6 ${isDark ? 'border-neutral-900' : 'border-zinc-100'}`}>
                <div>
                  <h3 className={`font-serif text-lg font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>Your Bookings</h3>
                  <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>All booked tickets are saved below.</p>
                </div>
                <button
                  onClick={() => setShowTicketsDrawer(false)}
                  className={`rounded-full p-2 transition ${
                    isDark ? 'bg-neutral-900 text-neutral-400 hover:text-white' : 'bg-zinc-100 text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {ticketHistory.length > 0 ? (
                <div className="space-y-6">
                  {ticketHistory.map((receipt, idx) => (
                    <div
                      key={idx}
                      className={`rounded-3xl border p-5 relative overflow-hidden ${
                        isDark ? 'border-amber-500/25 bg-neutral-950' : 'border-amber-500/40 bg-zinc-50/50 shadow-sm shadow-zinc-100'
                      }`}
                      id={`receipt-${receipt.bookingId}`}
                    >
                      {/* Ticket Jagged Dividers */}
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-[length:12px_8px] repeat-x ${
                        isDark 
                          ? 'bg-[radial-gradient(circle_at_bottom,#0a0a0a_4px,transparent_5px)]' 
                          : 'bg-[radial-gradient(circle_at_bottom,#ffffff_4px,transparent_5px)]'
                      }`} />
                      
                      {/* Booking Tag ID */}
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-mono text-[10px] text-amber-500 font-bold uppercase">ID: {receipt.bookingId}</span>
                        <span className={`rounded px-2 py-0.5 text-[9px] font-bold uppercase border ${
                          isDark 
                            ? 'bg-neutral-900 text-emerald-400 border-emerald-500/20' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                        }`}>CONFIRMED</span>
                      </div>

                      <h4 className={`font-serif text-base font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{receipt.movie.title}</h4>
                      <p className="text-xs text-amber-550 dark:text-amber-400 font-semibold mt-1">{receipt.cinema.name}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                        <div>
                          <span className={`text-[9px] uppercase font-bold ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Date & Time</span>
                          <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.date} • {receipt.showtime.time}</p>
                        </div>
                        <div>
                          <span className={`text-[9px] uppercase font-bold ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Row & Seats</span>
                          <p className={`font-mono font-bold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{receipt.selectedSeats.map((s: any) => s.id).join(', ')}</p>
                        </div>
                      </div>

                      {/* QR Barcode placeholder */}
                      <div className={`mt-5 border-t border-dashed pt-4 flex items-center justify-between gap-4 ${
                        isDark ? 'border-neutral-900' : 'border-zinc-200'
                      }`}>
                        <div>
                          <p className={`text-[10px] ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Please present this secure QR pass at the auditorium entry scanner gate.</p>
                          <p className="text-[10px] font-bold text-amber-500 mt-2">⭐ Miraj Cinemas priority access enabled</p>
                        </div>
                        <div className={`h-16 w-16 shrink-0 rounded-lg p-1 ${isDark ? 'bg-white' : 'bg-white border border-zinc-200 shadow-sm'}`}>
                          <QrCode className="h-full w-full text-black" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-24 text-center">
                  <Ticket className={`mx-auto h-12 w-12 animate-pulse mb-4 ${isDark ? 'text-neutral-800' : 'text-zinc-300'}`} />
                  <p className={`text-sm ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>No ticket bookings detected.</p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>Select a movie block and showtime to buy passes.</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Success Popup Modal */}
      <AnimatePresence>
        {activeSuccessReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSuccessReceipt(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Glowing Ticket Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className={`relative w-full max-w-lg overflow-hidden rounded-[32px] border p-6 md:p-8 transition-colors duration-350 ${
                isDark
                  ? 'border-amber-500/35 bg-neutral-900 shadow-[0_0_50px_rgba(245,158,11,0.25)]'
                  : 'border-zinc-200 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.06)]'
              }`}
              id="success-receipt-card"
            >
              {/* Confetti decoration circles */}
              <div className={`absolute top-0 left-0 h-32 w-32 rounded-full blur-[40px] pointer-events-none ${
                isDark ? 'bg-amber-500/10' : 'bg-amber-400/5'
              }`} />
              <div className={`absolute bottom-0 right-0 h-32 w-32 rounded-full blur-[40px] pointer-events-none ${
                isDark ? 'bg-amber-500/5' : 'bg-amber-400/5'
              }`} />

              {/* Success Badge with interactive dropdown */}
              <div className="text-center pb-6 relative flex flex-col items-center">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setTicketMenuOpen(!ticketMenuOpen)}
                    className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 cursor-pointer hover:bg-emerald-500/20 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] animate-bounce"
                    id="success-ticket-icon-btn"
                    title="Click for ticket options"
                  >
                    <Ticket className="h-7 w-7 text-emerald-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {ticketMenuOpen && (
                    <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 w-48 rounded-2xl border border-neutral-800 bg-neutral-900 p-2 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                      <button
                        type="button"
                        onClick={() => {
                          setTicketMenuOpen(false);
                          setShowTicketsDrawer(true);
                        }}
                        className="w-full text-left rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition flex items-center gap-2"
                      >
                        <Eye className="h-3.5 w-3.5 text-amber-500" />
                        <span>View Ticket</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTicketMenuOpen(false);
                          downloadTicket({ ...activeSuccessReceipt, userName: user?.name || 'Guest' });
                        }}
                        className="w-full text-left rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition flex items-center gap-2"
                      >
                        <Download className="h-3.5 w-3.5 text-amber-500" />
                        <span>Download Ticket</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTicketMenuOpen(false);
                          setShareModalData({
                            movieTitle: activeSuccessReceipt.movie.title,
                            cinemaName: activeSuccessReceipt.cinema.name,
                            dateTime: `${activeSuccessReceipt.date} • ${activeSuccessReceipt.showtime.time}`,
                            seats: activeSuccessReceipt.selectedSeats.map((s: any) => s.id),
                            bookingId: activeSuccessReceipt.bookingId,
                            posterUrl: activeSuccessReceipt.movie.posterUrl
                          });
                        }}
                        className="w-full text-left rounded-xl px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 transition flex items-center gap-2"
                      >
                        <Share2 className="h-3.5 w-3.5 text-amber-500" />
                        <span>Share Ticket</span>
                      </button>
                    </div>
                  )}
                </div>

                <h2 className={`font-serif text-xl font-black sm:text-2xl mt-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  BOOKING <span className="text-amber-500 dark:text-amber-400">SUCCESSFUL!</span>
                </h2>
                <p className={`text-xs mt-1 font-sans ${isDark ? 'text-neutral-400' : 'text-zinc-550'}`}>
                  Your tickets are confirmed. Click the ticket icon for more options.
                </p>
              </div>

              {/* Receipt Stub Grid */}
              <div className={`rounded-2xl border p-5 relative overflow-hidden transition-colors ${
                isDark ? 'border-neutral-950 bg-neutral-950' : 'border-zinc-150 bg-zinc-50'
              }`}>
                {/* Visual stub circles left and right */}
                <div className={`absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full ${
                  isDark ? 'bg-neutral-900' : 'bg-white'
                }`} />
                <div className={`absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full ${
                  isDark ? 'bg-neutral-900' : 'bg-white'
                }`} />

                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-xs text-amber-500 font-bold uppercase">ID: {activeSuccessReceipt.bookingId}</span>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[9px] text-emerald-400 font-bold uppercase border border-emerald-500/20">CONFIRMED</span>
                </div>

                <h3 className={`font-serif text-base font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{activeSuccessReceipt.movie.title}</h3>
                <p className="text-xs text-amber-550 dark:text-amber-400 font-semibold mt-1">{activeSuccessReceipt.cinema.name}</p>

                {/* Split dividers */}
                <div className={`my-4 border-t border-dashed ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`} />

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className={`text-[10px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Date & Time</span>
                    <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>{activeSuccessReceipt.date} • {activeSuccessReceipt.showtime.time}</p>
                  </div>
                  <div>
                    <span className={`text-[10px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Audi / Hall</span>
                    <p className={`font-semibold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>SCREEN LUXE 3</p>
                  </div>
                  <div>
                    <span className={`text-[10px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Plush Seats</span>
                    <p className={`font-mono font-bold mt-0.5 ${isDark ? 'text-white' : 'text-zinc-800'}`}>
                      {activeSuccessReceipt.selectedSeats.map((s: any) => s.id).join(', ')}
                    </p>
                  </div>
                  <div>
                    <span className={`text-[10px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>Billing Total</span>
                    <p className="text-amber-550 dark:text-amber-400 font-bold mt-0.5">₹{activeSuccessReceipt.finalTotal.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                {activeSuccessReceipt.selectedSnacks.length > 0 && (
                  <div className={`mt-4 pt-4 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                    <span className={`text-[10px] uppercase font-bold block ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>In-Seat Gastronomy Concessions</span>
                    <p className={`text-[11px] mt-1 leading-snug ${isDark ? 'text-white/90' : 'text-zinc-700'}`}>
                      {activeSuccessReceipt.selectedSnacks.map((item: any) => `${item.snack.name} (x${item.quantity})`).join(', ')}
                    </p>
                  </div>
                )}

                {/* QR barcode */}
                <div className={`mt-6 flex items-center justify-between gap-4 rounded-xl p-3 border ${
                  isDark ? 'bg-neutral-900/30 border-neutral-900' : 'bg-white border-zinc-200 shadow-sm'
                }`}>
                  <div className="min-w-0">
                    <p className={`text-[10px] leading-snug ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Scan this QR pass at the cinema entry gate for fast-track lobby admission.</p>
                    <p className="text-[10px] font-extrabold text-amber-550 dark:text-amber-450 mt-1">👑 Director&apos;s Cut privilege enabled</p>
                  </div>
                  <div className={`h-16 w-16 shrink-0 rounded-lg p-1 ${isDark ? 'bg-white' : 'bg-white border border-zinc-200'}`}>
                    <QrCode className="h-full w-full text-black" />
                  </div>
                </div>
              </div>

              {/* Download Ticket + Share Ticket + Dismiss Buttons */}
              <div className="flex flex-col gap-3 mt-6">
                <div className="flex gap-3">
                  <button
                    onClick={() => downloadTicket({ ...activeSuccessReceipt, userName: user?.name || 'Guest' })}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-black transition-all hover:scale-[1.02] ${
                      isDark ? 'border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10' : 'border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100'
                    }`}
                    id="success-download-ticket"
                  >
                    <Download className="h-4 w-4" />
                    DOWNLOAD
                  </button>
                  <button
                    onClick={() => setShareModalData({
                      movieTitle: activeSuccessReceipt.movie.title,
                      cinemaName: activeSuccessReceipt.cinema.name,
                      dateTime: `${activeSuccessReceipt.date} • ${activeSuccessReceipt.showtime.time}`,
                      seats: activeSuccessReceipt.selectedSeats.map((s: any) => s.id),
                      bookingId: activeSuccessReceipt.bookingId,
                      posterUrl: activeSuccessReceipt.movie.posterUrl
                    })}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-black transition-all hover:scale-[1.02] ${
                      isDark ? 'border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10' : 'border-amber-300 bg-amber-50 text-amber-600 hover:bg-amber-100'
                    }`}
                    id="success-share-ticket"
                  >
                    <Share2 className="h-4 w-4" />
                    SHARE
                  </button>
                </div>
                <button
                  onClick={() => setActiveSuccessReceipt(null)}
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-xs font-black text-black transition-all hover:scale-[1.02]"
                  id="success-receipt-close"
                >
                  DISMISS & CONTINUE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Ticket Modal */}
      <ShareTicketModal
        isOpen={!!shareModalData}
        onClose={() => setShareModalData(null)}
        theme={theme}
        ticketData={shareModalData}
      />
    </div>
  );
}

// Sub-component for individual movie grid items inside Movies tab
interface MovieGridCardProps {
  key?: any;
  movie: Movie;
  isDark: boolean;
  onSelect: () => void;
  onBook: () => void;
}

function MovieGridCard({ movie, isDark, onSelect, onBook }: MovieGridCardProps) {
  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-2.5 transition hover:border-amber-500/25 ${
        isDark ? 'border-neutral-900 bg-neutral-950' : 'border-zinc-200 bg-white shadow-sm'
      }`}
      id={`lib-movie-card-${movie.id}`}
    >
      <div 
        onClick={onSelect}
        className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-neutral-900 cursor-pointer"
      >
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {movie.status === 'now-showing' ? (
          <span className="absolute top-2 left-2 rounded bg-emerald-500 px-1.5 py-0.5 text-[8px] font-bold text-white uppercase">
            Active
          </span>
        ) : (
          <span className="absolute top-2 left-2 rounded bg-amber-500 px-1.5 py-0.5 text-[8px] font-black text-black uppercase">
            Soon
          </span>
        )}
      </div>

      <div className="mt-3">
        <h3 
          onClick={onSelect}
          className={`font-serif text-xs font-bold transition cursor-pointer line-clamp-1 ${
            isDark ? 'text-white hover:text-amber-400' : 'text-zinc-900 hover:text-amber-500'
          }`}
        >
          {movie.title}
        </h3>
        <p className="text-[10px] text-neutral-400 mt-1 line-clamp-1">{movie.genre.join(', ')}</p>
      </div>

      {/* Quick details / CTA */}
      <div className={`mt-3 pt-2 border-t flex gap-1.5 ${isDark ? 'border-neutral-900' : 'border-zinc-100'}`}>
        <button
          onClick={onSelect}
          className={`flex-1 rounded-lg border py-1.5 text-[10px] font-semibold transition ${
            isDark
              ? 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:text-white'
              : 'border-zinc-200 bg-zinc-50 text-zinc-650 hover:text-zinc-950 hover:bg-zinc-100'
          }`}
        >
          Details
        </button>
        {movie.status === 'now-showing' && (
          <button
            onClick={onBook}
            className="flex-1 rounded-lg bg-amber-500 py-1.5 text-[10px] font-bold text-black hover:bg-amber-400 transition"
          >
            Book
          </button>
        )}
      </div>
    </div>
  );
}
