import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, X, Navigation, ArrowLeft, Clock, Check } from 'lucide-react';
import { CITIES } from '../data';

interface CityModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCity: string;
  selectedLocality: string;
  onSelectCityAndLocality: (city: string, locality: string) => void;
  theme: 'dark' | 'light';
}

const CITY_LOCALITIES: Record<string, string[]> = {
  'Mumbai': ['Andheri', 'Bandra', 'Borivali', 'Dadar', 'Malad', 'Powai', 'Ghatkopar', 'Chembur', 'Lower Parel', 'Thane', 'Navi Mumbai'],
  'Pune': ['Hinjawadi', 'Baner', 'Wakad', 'Kharadi', 'Viman Nagar', 'Hadapsar', 'Shivajinagar', 'Aundh', 'Pimpri', 'Chinchwad'],
  'Delhi NCR': ['Connaught Place', 'Saket', 'Noida', 'Gurgaon', 'Dwarka', 'Karol Bagh', 'Vasant Kunj', 'Rajouri Garden', 'Rohini'],
  'Bengaluru': ['Koramangala', 'Indiranagar', 'Jayanagar', 'Whitefield', 'Electronic City', 'HSR Layout', 'Malleshwaram', 'Yelahanka'],
  'Hyderabad': ['Gachibowli', 'Banjara Hills', 'Jubilee Hills', 'Madhapur', 'Kukatpally', 'Secunderabad', 'Begumpet'],
  'Chennai': ['Nungambakkam', 'T. Nagar', 'Velachery', 'Adyar', 'OMR', 'Anna Nagar', 'Mylapore', 'Tambaram'],
  'Kolkata': ['Salt Lake', 'Park Street', 'New Town', 'Gariahat', 'Howrah', 'Behala', 'Dum Dum'],
  'Ahmedabad': ['SG Highway', 'Vastrapur', 'Satellite', 'C G Road', 'Bodakdev', 'Maninagar'],
  'Chandigarh': ['Sector 17', 'Sector 35', 'Sector 22', 'Mohali', 'Panchkula'],
  'Jaipur': ['Malviya Nagar', 'Vaishali Nagar', 'C-Scheme', 'Mansarovar', 'Raja Park']
};

export default function CityModal({
  isOpen,
  onClose,
  selectedCity,
  selectedLocality,
  onSelectCityAndLocality,
  theme
}: CityModalProps) {
  const [step, setStep] = useState<'city' | 'locality'>('city');
  const [tempCity, setTempCity] = useState(selectedCity);
  const [citySearchTerm, setCitySearchTerm] = useState('');
  const [localitySearchTerm, setLocalitySearchTerm] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [recentLocations, setRecentLocations] = useState<{ city: string; locality: string }[]>([]);

  useEffect(() => {
    // Load recent locations on open
    if (isOpen) {
      try {
        const stored = localStorage.getItem('miraj-recent-locations');
        if (stored) {
          setRecentLocations(JSON.parse(stored).slice(0, 4));
        }
      } catch (e) {
        console.error('Error loading recent locations', e);
      }
      setStep('city');
      setCitySearchTerm('');
      setLocalitySearchTerm('');
    }
  }, [isOpen]);

  const handleCitySelect = (city: string) => {
    setTempCity(city);
    // If the city has localities, transition to step 'locality'. Otherwise save immediately.
    if (CITY_LOCALITIES[city]) {
      setStep('locality');
    } else {
      saveSelection(city, '');
    }
  };

  const saveSelection = (city: string, locality: string) => {
    onSelectCityAndLocality(city, locality);
    
    // Save to recents
    try {
      const stored = localStorage.getItem('miraj-recent-locations');
      let recents: { city: string; locality: string }[] = stored ? JSON.parse(stored) : [];
      // Remove duplicates
      recents = recents.filter(item => !(item.city === city && item.locality === locality));
      // Put to start
      recents.unshift({ city, locality });
      localStorage.setItem('miraj-recent-locations', JSON.stringify(recents.slice(0, 10)));
    } catch (e) {
      console.error('Error saving recent location', e);
    }

    onClose();
  };

  const handleDetectLocation = () => {
    setDetecting(true);
    setTimeout(() => {
      setDetecting(false);
      handleCitySelect('Mumbai');
    }, 1200);
  };

  if (!isOpen) return null;

  const isDark = theme === 'dark';

  const filteredCities = CITIES.filter(city =>
    city.name.toLowerCase().includes(citySearchTerm.toLowerCase())
  );

  const popularCities = CITIES.filter(city => city.isPopular);
  const otherCities = CITIES.filter(city => !city.isPopular);

  // Filter localities for the selected tempCity
  const localities = CITY_LOCALITIES[tempCity] || [];
  const filteredLocalities = localities.filter(loc =>
    loc.toLowerCase().includes(localitySearchTerm.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="city-modal-container">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className={`relative w-full max-w-2xl overflow-hidden rounded-3xl border p-6 md:p-8 shadow-2xl backdrop-blur-2xl transition-all ${
            isDark
              ? 'border-neutral-800 bg-neutral-900/95 text-white shadow-[0_0_50px_rgba(245,158,11,0.15)]'
              : 'border-zinc-200 bg-white text-zinc-900 shadow-[0_25px_60px_rgba(0,0,0,0.15)] shadow-zinc-300/50'
          }`}
          id="city-modal-content"
        >
          {/* Decorative glows */}
          <div className="absolute top-0 left-0 h-40 w-40 rounded-full bg-amber-500/10 blur-[60px]" />
          <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-amber-400/5 blur-[60px]" />

          {/* Header */}
          <div className={`relative z-10 flex items-center justify-between border-b pb-4 ${
            isDark ? 'border-neutral-800' : 'border-zinc-200'
          }`}>
            <div className="flex items-center gap-3">
              {step === 'locality' && (
                <button
                  onClick={() => setStep('city')}
                  className={`rounded-full p-2 transition ${
                    isDark ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="city-modal-back-btn"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              <div>
                <h2 className="text-2xl font-bold tracking-tight font-sans">
                  {step === 'city' ? (
                    <>
                      Select Your <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isDark ? 'from-amber-400 to-amber-200' : 'from-amber-600 to-amber-850 font-black'}`}>City</span>
                    </>
                  ) : (
                    <>
                      Select <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isDark ? 'from-amber-400 to-amber-200' : 'from-amber-600 to-amber-850 font-black'}`}>Locality</span> in {tempCity}
                    </>
                  )}
                </h2>
                <p className={`mt-1 text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-700 font-medium'}`}>
                  {step === 'city' 
                    ? 'Choose your location to find nearby cinemas.' 
                    : 'Optionally pick your local area to view nearby cinemas directly.'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`rounded-full p-2 transition ${
                isDark ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
              id="close-city-modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'city' ? (
              /* ================= STEP 1: CITY LIST ================= */
              <motion.div
                key="city-step"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                className="relative z-10 mt-6 space-y-6"
              >
                {/* Search & GPS */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className={`absolute top-3.5 left-4 h-5 w-5 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                    <input
                      type="text"
                      placeholder="Search for your city..."
                      value={citySearchTerm}
                      onChange={(e) => setCitySearchTerm(e.target.value)}
                      className={`w-full rounded-2xl border py-3 pr-4 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 ${
                        isDark 
                          ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-500' 
                          : 'border-zinc-300 bg-zinc-50 text-zinc-900 placeholder-zinc-400 focus:bg-white'
                      }`}
                      id="city-search-input"
                    />
                  </div>
                  <button
                    onClick={handleDetectLocation}
                    disabled={detecting}
                    className={`flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-all active:scale-95 disabled:opacity-50 ${
                      isDark
                        ? 'border border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20'
                        : 'border border-amber-600/50 bg-amber-500 text-black hover:bg-amber-650 hover:border-amber-700 shadow-md shadow-amber-500/10'
                    }`}
                    id="detect-location-btn"
                  >
                    <Navigation className={`h-4 w-4 ${detecting ? 'animate-spin' : ''} ${isDark ? 'text-amber-400' : 'text-black'}`} />
                    {detecting ? 'Detecting...' : 'Detect Location'}
                  </button>
                </div>

                {/* Recent Locations */}
                {recentLocations.length > 0 && citySearchTerm === '' && (
                  <div className="space-y-2.5">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> Recent Locations
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {recentLocations.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => saveSelection(item.city, item.locality)}
                          className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all hover:scale-[1.02] ${
                            isDark
                              ? 'border-neutral-800 bg-neutral-950/80 text-neutral-300 hover:border-neutral-700 hover:text-white'
                              : 'border-zinc-300 bg-zinc-100 text-zinc-700 hover:border-amber-400 hover:text-amber-700 hover:bg-amber-50'
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                          <span>{item.city}{item.locality ? `, ${item.locality}` : ''}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Popular Cities Grid */}
                {citySearchTerm === '' && (
                  <div className="space-y-3">
                    <h3 className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-zinc-700 font-bold'}`}>Popular Cities</h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                      {popularCities.map((city) => (
                        <button
                          key={city.id}
                          onClick={() => handleCitySelect(city.name)}
                          className={`group flex flex-col items-center justify-center rounded-2xl border p-4 transition-all hover:scale-[1.03] ${
                            selectedCity === city.name
                              ? isDark
                                ? 'border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)] font-bold'
                                : 'border-amber-600 bg-amber-500/10 text-amber-900 shadow-[0_0_15px_rgba(245,158,11,0.15)] font-bold'
                              : isDark
                                ? 'border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:border-neutral-700 hover:text-white'
                                : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-amber-400/50 hover:bg-amber-50/50 hover:text-zinc-900 shadow-sm'
                          }`}
                          id={`city-pop-${city.id}`}
                        >
                          <MapPin className={`h-6 w-6 transition group-hover:scale-110 ${selectedCity === city.name ? (isDark ? 'text-amber-400' : 'text-amber-600') : isDark ? 'text-neutral-500 group-hover:text-amber-400' : 'text-zinc-400 group-hover:text-amber-500'}`} />
                          <span className={`mt-2 text-xs font-bold uppercase tracking-wider ${selectedCity === city.name ? (isDark ? 'text-amber-400' : 'text-amber-900') : ''}`}>{city.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other Cities */}
                <div className="space-y-3">
                  <h3 className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-zinc-700 font-bold'}`}>
                    {citySearchTerm ? 'Search Results' : 'Other Cities'}
                  </h3>
                  <div className="max-h-48 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
                    {filteredCities.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {filteredCities.map((city) => (
                          <button
                            key={city.id}
                            onClick={() => handleCitySelect(city.name)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-semibold tracking-wide transition-all ${
                              selectedCity === city.name
                                ? 'border-amber-500 bg-amber-500/5 text-amber-600'
                                : isDark
                                  ? 'border-neutral-800 bg-neutral-950/40 text-neutral-300 hover:border-neutral-700 hover:text-white hover:bg-neutral-800/40'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 hover:bg-zinc-100'
                            }`}
                            id={`city-list-${city.id}`}
                          >
                            <span>{city.name}</span>
                            {selectedCity === city.name && <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-center text-neutral-500 text-xs">
                        <p>No cities found matching your search.</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* ================= STEP 2: LOCALITY LIST ================= */
              <motion.div
                key="locality-step"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="relative z-10 mt-6 space-y-6"
              >
                {/* Search in Locality */}
                <div className="relative">
                  <Search className={`absolute top-3.5 left-4 h-5 w-5 ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`} />
                  <input
                    type="text"
                    placeholder={`Search local areas in ${tempCity}...`}
                    value={localitySearchTerm}
                    onChange={(e) => setLocalitySearchTerm(e.target.value)}
                    className={`w-full rounded-2xl border py-3 pr-4 pl-12 text-sm outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 ${
                      isDark 
                        ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-500' 
                        : 'border-zinc-300 bg-zinc-50 text-zinc-900 placeholder-zinc-400 focus:bg-white'
                    }`}
                    id="locality-search-input"
                  />
                </div>

                {/* All Areas Generic Option */}
                {localitySearchTerm === '' && (
                  <button
                    onClick={() => saveSelection(tempCity, '')}
                    className={`w-full flex items-center justify-between rounded-xl border p-4 text-left text-xs font-bold uppercase tracking-wider transition-all hover:bg-amber-500/5 hover:border-amber-500/30 ${
                      selectedCity === tempCity && selectedLocality === ''
                        ? 'border-amber-500 bg-amber-500/10 text-amber-600'
                        : isDark
                          ? 'border-neutral-800 bg-neutral-950/40 text-neutral-300'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:text-zinc-900'
                    }`}
                    id="locality-all-areas"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-amber-500" />
                      <span>All of {tempCity}</span>
                    </div>
                    {selectedCity === tempCity && selectedLocality === '' && <Check className="h-4 w-4" />}
                  </button>
                )}

                {/* Localities Grid */}
                <div className="space-y-3">
                  <h3 className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-zinc-700 font-bold'}`}>
                    {localitySearchTerm ? 'Search Results' : 'Choose Local Area'}
                  </h3>
                  <div className="max-h-60 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
                    {filteredLocalities.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {filteredLocalities.map((loc) => {
                          const isCurrentlySelected = selectedCity === tempCity && selectedLocality === loc;
                          return (
                            <button
                              key={loc}
                              onClick={() => saveSelection(tempCity, loc)}
                              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-bold transition-all hover:scale-[1.01] ${
                                isCurrentlySelected
                                  ? 'border-amber-500 bg-amber-500/10 text-amber-600'
                                  : isDark
                                    ? 'border-neutral-800 bg-neutral-950/40 text-neutral-300 hover:border-neutral-700 hover:text-white'
                                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 hover:bg-zinc-100'
                              }`}
                              id={`locality-item-${loc.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              <span>{loc}</span>
                              {isCurrentlySelected && <Check className="h-3.5 w-3.5 text-amber-500" />}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="py-12 text-center text-neutral-500 text-xs">
                        <p>No matching localities found in {tempCity}.</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
