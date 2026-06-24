import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Play, Calendar, Clock, Star, Share2, Heart, X, ThumbsUp, MessageSquare, Edit3, Download, Eye, Send, Link, MessageCircle, CheckCircle2, Grid, Mail } from 'lucide-react';
import { Movie } from '../types';

interface MovieDetailsProps {
  movie: Movie;
  onBack: () => void;
  onBookMovie: (movie: Movie) => void;
  theme?: 'dark' | 'light';
}

// Sample audience reviews per movie (generated based on movie id seed)
function generateReviews(movieId: string) {
  const REVIEWS = [
    { name: 'Aryan K.', rating: 9.5, text: 'An absolutely breathtaking cinematic experience. The visuals, the score, the performances — everything is firing on all cylinders. This is why we go to the movies.', date: '3 days ago', helpful: 142 },
    { name: 'Priya M.', rating: 9.0, text: 'One of the best films of the year without a doubt. The storytelling is masterful and the emotional beats land perfectly every single time. Highly recommended!', date: '1 week ago', helpful: 98 },
    { name: 'Rohit S.', rating: 8.5, text: 'Spectacular in IMAX! The action sequences are jaw-dropping and the pacing never lets up. The ensemble cast delivers career-best performances. Do not miss this in theaters.', date: '5 days ago', helpful: 76 },
    { name: 'Sneha T.', rating: 7.5, text: 'Visually stunning with impressive world-building. The first two acts are fantastic, though the third act felt slightly rushed. Still a very enjoyable and immersive watch.', date: '2 weeks ago', helpful: 54 },
    { name: 'Vikram R.', rating: 10.0, text: 'A perfect film. Rare to say that but this is it. The director has crafted something truly special — a film that will be talked about for generations. Absolute must-watch!', date: '6 days ago', helpful: 211 },
  ];
  let hash = 0;
  for (let i = 0; i < movieId.length; i++) hash = (hash + movieId.charCodeAt(i) * 31) % REVIEWS.length;
  return REVIEWS.slice(hash, hash + 3).concat(REVIEWS.slice(0, Math.max(0, (hash + 3) - REVIEWS.length)));
}

function StarRating({ score, max = 10 }: { score: number; max?: number }) {
  const stars = 5;
  const filled = Math.round((score / max) * stars);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: stars }).map((_, i) => (
        <Star
          key={i}
          className={`h-3 w-3 ${i < filled ? 'fill-amber-500 text-amber-500' : 'text-neutral-600 fill-none'}`}
        />
      ))}
    </div>
  );
}

export default function MovieDetails({ movie, onBack, onBookMovie, theme = 'dark' }: MovieDetailsProps) {
  const [liked, setLiked] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState<Record<number, boolean>>({});
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(8);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showShareSuccess, setShowShareSuccess] = useState(false);
  const isDark = theme === 'dark';

  const handleShareCopy = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
    } catch {}
    setShowShareSuccess(true);
    setTimeout(() => setShowShareSuccess(false), 2000);
  };

  const handleSocialShare = (platform: string) => {
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent(`Check out ${movie.title} on Miraj Cinemas! ${movie.description}`);
    
    let url = '';
    switch (platform) {
      case 'whatsapp':
        url = `https://api.whatsapp.com/send?text=${shareText}%20${shareUrl}`;
        break;
      case 'telegram':
        url = `https://t.me/share/url?url=${shareUrl}&text=${shareText}`;
        break;
      case 'x':
        url = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
        break;
      case 'email':
        url = `mailto:?subject=${encodeURIComponent(movie.title)}&body=${shareText}%20${shareUrl}`;
        break;
    }
    
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const reviews = generateReviews(movie.id);
  const avgScore = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  const toggleHelpful = (idx: number) => {
    setHelpfulVotes(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const card = isDark
    ? 'border-neutral-900 bg-neutral-950'
    : 'border-zinc-200 bg-white shadow-sm';

  return (
    <div className={`relative min-h-screen pb-20 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="movie-details-view">

      {/* Hero Backdrop Banner */}
      <div className="relative h-[45vh] w-full overflow-hidden md:h-[55vh]">
        <img
          src={movie.bannerUrl}
          alt={movie.title}
          className="h-full w-full object-cover object-center brightness-[0.35]"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-t via-transparent ${
          isDark ? 'from-neutral-950 via-neutral-950/40' : 'from-zinc-50 via-zinc-50/40'
        }`} />
        <div className={`absolute inset-0 bg-gradient-to-r via-transparent ${
          isDark ? 'from-neutral-950 to-neutral-950/30' : 'from-zinc-50 to-zinc-50/30'
        }`} />

        {/* Back Button */}
        <div className="absolute top-6 left-6 z-10">
          <button
            onClick={onBack}
            className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold backdrop-blur-sm transition-all ${
              isDark
                ? 'border-neutral-800 bg-neutral-900/80 text-white hover:bg-neutral-800'
                : 'border-zinc-200 bg-white/80 text-zinc-850 hover:bg-zinc-100 shadow-sm'
            }`}
            id="details-back-btn"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Explorer</span>
          </button>
        </div>

        {/* Play Trailer */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setShowTrailer(true)}
            className="group flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-black shadow-xl shadow-amber-500/20 transition hover:scale-110 active:scale-95"
            id="details-trailer-btn"
          >
            <Play className="h-6 w-6 fill-current translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto -mt-28 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

          {/* Left: Poster + Actions */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className={`sticky top-24 overflow-hidden rounded-2xl border p-2 shadow-2xl ${
                isDark ? 'border-neutral-800 bg-neutral-900 shadow-black' : 'border-zinc-200 bg-white shadow-zinc-200'
              }`}
            >
              <div className="relative w-full overflow-hidden rounded-xl" style={{ paddingBottom: '150%' }}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className={`mt-3 flex items-center justify-around py-2 border-t ${isDark ? 'border-neutral-800' : 'border-zinc-200'}`}>
                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition ${
                    liked ? 'text-rose-500' : isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="details-like-btn"
                >
                  <Heart className={`h-5 w-5 ${liked ? 'fill-current text-rose-500' : ''}`} />
                  <span>{liked ? 'Saved' : 'Watchlist'}</span>
                </button>
                <div className={`h-8 w-px ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
                <button
                  onClick={() => setShowShareModal(true)}
                  className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition ${
                    isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                  id="details-share-btn"
                >
                  <Share2 className="h-5 w-5 text-amber-500" />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right: Details + Reviews */}
          <div className="space-y-8 md:col-span-3">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-5"
            >
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded px-2 py-0.5 text-xs font-semibold ${isDark ? 'bg-neutral-800 text-white/90' : 'bg-zinc-200 text-zinc-800'}`}>
                  {movie.rating}
                </span>
                <span className={`flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${isDark ? 'bg-neutral-800 text-white/90' : 'bg-zinc-200 text-zinc-800'}`}>
                  <Clock className="h-3 w-3" /> {movie.duration}
                </span>
                <span className="rounded border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500 dark:text-amber-400">
                  {movie.formats.join(' • ')}
                </span>
              </div>

              {/* Title */}
              <h1 className={`font-serif text-3xl font-black sm:text-5xl tracking-tight leading-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {movie.title}
              </h1>

              {/* Languages */}
              <p className={`text-xs font-semibold ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                Available in: <span className={isDark ? 'text-white' : 'text-zinc-900'}>{movie.languages.join(', ')}</span>
              </p>

              {/* Rating Dashboard */}
              <div className={`flex flex-wrap items-center gap-6 rounded-2xl border p-4 max-w-lg ${
                isDark ? 'border-neutral-900 bg-neutral-950/80' : 'border-zinc-200 bg-white shadow-sm'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <Star className="h-6 w-6 fill-current text-amber-500" />
                  </div>
                  <div>
                    <div className={`text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      {movie.ratingScore > 0 ? `${movie.ratingScore}/10` : 'Not rated'}
                    </div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">{movie.votes}</div>
                  </div>
                </div>
                {movie.ratingScore > 0 && (
                  <>
                    <div className={`h-10 w-px hidden sm:block ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span className={isDark ? 'text-neutral-500' : 'text-zinc-500'}>Audience Score</span>
                        <StarRating score={movie.ratingScore} />
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={isDark ? 'text-neutral-500' : 'text-zinc-500'}>Critic Score</span>
                        <span className="font-bold text-emerald-500">97% Fresh 🍅</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Book CTA */}
              <button
                onClick={() => onBookMovie(movie)}
                className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 px-8 py-4 text-sm font-black text-black shadow-xl shadow-amber-500/15 transition hover:scale-105 active:scale-95"
                id="details-book-now-btn"
              >
                <Calendar className="h-5 w-5" />
                <span>SECURE YOUR SHOWTIME TICKETS</span>
              </button>

              {/* Synopsis */}
              <div className={`space-y-2 pt-4 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <h3 className={`font-serif text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Synopsis</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>{movie.description}</p>
              </div>

              {/* Crew */}
              <div className={`grid grid-cols-2 gap-4 border-t pt-5 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">Director</h4>
                  <p className={`mt-1 text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{movie.director}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">Studio</h4>
                  <p className={`mt-1 text-sm font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Miraj Studios</p>
                </div>
              </div>

              {/* Cast */}
              <div className={`space-y-4 pt-5 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <h3 className={`font-serif text-lg font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Starring Cast</h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {movie.cast.map((c, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition ${
                        isDark
                          ? 'border-neutral-900 bg-neutral-950/60 hover:border-neutral-800'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 shadow-sm'
                      }`}
                    >
                      <img
                        src={c.imageUrl}
                        alt={c.name}
                        className="h-9 w-9 rounded-full object-cover flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <p className={`truncate text-[11px] font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{c.name}</p>
                        <p className={`truncate text-[9px] ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{c.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ══════════════════════════════════════════════════════
                  REVIEWS & RATINGS SECTION
                 ══════════════════════════════════════════════════════ */}
              <div className={`pt-6 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`} id="movie-reviews-section">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className={`font-serif text-xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                      Reviews & <span className="text-amber-500">Ratings</span>
                    </h3>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                      {reviews.length} featured reviews • {movie.votes}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowWriteReview(!showWriteReview)}
                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      showWriteReview
                        ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                        : isDark
                          ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-amber-400'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-amber-600 shadow-sm'
                    }`}
                    id="write-review-btn"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Write a Review
                  </button>
                </div>

                {/* Overall Ratings Summary */}
                {movie.ratingScore > 0 && (
                  <div className={`rounded-2xl border p-5 mb-6 flex flex-col sm:flex-row items-center gap-6 ${isDark ? 'border-neutral-900 bg-neutral-950/60' : 'border-zinc-200 bg-white shadow-sm'}`}>
                    <div className="text-center flex-shrink-0">
                      <div className={`text-5xl font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>{avgScore.toFixed(1)}</div>
                      <StarRating score={avgScore} />
                      <p className={`text-[10px] mt-1 uppercase font-bold ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>out of 10</p>
                    </div>
                    <div className={`h-px w-full sm:h-16 sm:w-px ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`} />
                    <div className="flex-1 space-y-2 w-full">
                      {[10, 8, 6, 4].map(score => {
                        const pct = score <= Math.round(avgScore) ? Math.floor(Math.random() * 40 + 40) : Math.floor(Math.random() * 20);
                        return (
                          <div key={score} className="flex items-center gap-3 text-[10px]">
                            <div className="flex items-center gap-0.5 w-14 flex-shrink-0">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`h-2.5 w-2.5 ${i < (score / 2) ? 'fill-amber-500 text-amber-500' : isDark ? 'text-neutral-700' : 'text-zinc-300'}`} />
                              ))}
                            </div>
                            <div className={`flex-1 h-1.5 rounded-full ${isDark ? 'bg-neutral-800' : 'bg-zinc-200'}`}>
                              <div className="h-1.5 rounded-full bg-amber-500 transition-all" style={{ width: `${pct}%` }} />
                            </div>
                            <span className={isDark ? 'text-neutral-500' : 'text-zinc-400'}>{pct}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Write Review Form */}
                <AnimatePresence>
                  {showWriteReview && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className={`rounded-2xl border p-5 mb-6 ${isDark ? 'border-amber-500/20 bg-amber-500/5' : 'border-amber-200 bg-amber-50'}`}>
                        <h4 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Share Your Experience</h4>
                        <div className="space-y-3">
                          <div>
                            <label className={`text-[10px] font-bold uppercase block mb-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Your Rating</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="range"
                                min={1}
                                max={10}
                                step={0.5}
                                value={reviewRating}
                                onChange={e => setReviewRating(parseFloat(e.target.value))}
                                className="w-32 accent-amber-500"
                              />
                              <span className="font-black text-amber-500">{reviewRating}/10</span>
                              <StarRating score={reviewRating} />
                            </div>
                          </div>
                          <textarea
                            value={reviewText}
                            onChange={e => setReviewText(e.target.value)}
                            placeholder="What did you think of the movie? Share your thoughts..."
                            rows={3}
                            className={`w-full rounded-xl border px-4 py-3 text-sm outline-none resize-none focus:border-amber-500/50 ${
                              isDark
                                ? 'border-neutral-800 bg-neutral-950 text-white placeholder-neutral-600'
                                : 'border-zinc-200 bg-white text-zinc-800 placeholder-zinc-400'
                            }`}
                            id="review-textarea"
                          />
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => { setShowWriteReview(false); setReviewText(''); }}
                              className={`px-4 py-2 text-xs font-bold rounded-xl border transition ${isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-300' : 'border-zinc-200 bg-white text-zinc-600'}`}
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => { setShowWriteReview(false); setReviewText(''); }}
                              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl bg-amber-500 text-black hover:bg-amber-400 transition"
                              id="submit-review-btn"
                            >
                              <Send className="h-3.5 w-3.5" />
                              Submit Review
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Review Cards */}
                <div className="space-y-4">
                  {reviews.map((review, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      className={`rounded-2xl border p-5 transition ${
                        isDark
                          ? 'border-neutral-900 bg-neutral-950/80 hover:border-neutral-800'
                          : 'border-zinc-200 bg-white shadow-sm hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        {/* User Avatar + Name */}
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-black font-black text-sm">
                            {review.name.charAt(0)}
                          </div>
                          <div>
                            <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{review.name}</p>
                            <p className={`text-[10px] ${isDark ? 'text-neutral-500' : 'text-zinc-400'}`}>{review.date}</p>
                          </div>
                        </div>
                        {/* Rating */}
                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                          <div className="flex items-center gap-1">
                            <span className="font-black text-amber-500 text-sm">{review.rating}</span>
                            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          </div>
                          <StarRating score={review.rating} />
                        </div>
                      </div>

                      {/* Review Text */}
                      <p className={`mt-3 text-xs leading-relaxed ${isDark ? 'text-neutral-300' : 'text-zinc-600'}`}>
                        {review.text}
                      </p>

                      {/* Helpful Votes */}
                      <div className={`mt-3 flex items-center gap-3 pt-3 border-t ${isDark ? 'border-neutral-900' : 'border-zinc-100'}`}>
                        <button
                          onClick={() => toggleHelpful(idx)}
                          className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-[10px] font-semibold transition ${
                            helpfulVotes[idx]
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                              : isDark
                                ? 'border border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                                : 'border border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-zinc-800'
                          }`}
                          id={`helpful-vote-${movie.id}-${idx}`}
                        >
                          <ThumbsUp className="h-3 w-3" />
                          <span>Helpful ({review.helpful + (helpfulVotes[idx] ? 1 : 0)})</span>
                        </button>
                        <span className={`text-[10px] ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>
                          Verified Miraj Guest
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Load More */}
                <div className="mt-6 text-center">
                  <button className={`rounded-2xl border px-6 py-2.5 text-xs font-bold transition ${
                    isDark ? 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white' : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
                  }`}>
                    Load More Reviews
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      <AnimatePresence>
        {showTrailer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTrailer(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-500/35 bg-black p-1 shadow-2xl"
            >
              <button
                onClick={() => setShowTrailer(false)}
                className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white/80 transition hover:bg-black hover:text-white"
                id="close-details-trailer"
              >
                <X className="h-5 w-5" />
              </button>
              <video
                src={movie.trailerUrl}
                className="h-full w-full object-contain"
                controls
                autoPlay
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="movie-share-modal">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShareModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            {/* Share Dialog Window */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className={`relative w-full max-w-md overflow-hidden rounded-3xl border p-6 shadow-2xl transition-all ${
                isDark ? 'border-neutral-800 bg-neutral-900 text-white' : 'border-zinc-205 bg-white text-zinc-900 shadow-zinc-300'
              }`}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className={`absolute top-4 right-4 rounded-full p-2 transition ${
                  isDark ? 'text-neutral-400 hover:bg-neutral-800 hover:text-white' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
                id="close-share-modal"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className={`font-serif text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Share Blockbuster</h3>

              {/* Movie Preview Grid */}
              <div className={`flex gap-4 rounded-2xl border p-3.5 mb-5 ${
                isDark ? 'border-neutral-800 bg-neutral-950/40' : 'border-zinc-200 bg-zinc-50'
              }`}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="h-20 w-14 rounded-lg object-cover shrink-0 border border-neutral-850"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0 flex flex-col justify-center">
                  <h4 className={`text-xs font-black line-clamp-1 ${isDark ? 'text-white' : 'text-zinc-900'}`}>{movie.title}</h4>
                  <p className={`text-[10px] mt-1 line-clamp-2 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>{movie.description}</p>
                  <p className="text-[9px] text-amber-500 font-bold uppercase mt-1 tracking-wider">{movie.genre.join(' • ')}</p>
                </div>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {[
                  { name: 'Copy Link', icon: Link, onClick: () => handleShareCopy() },
                  { name: 'WhatsApp', icon: MessageCircle, onClick: () => handleSocialShare('whatsapp') },
                  { name: 'Telegram', icon: Send, onClick: () => handleSocialShare('telegram') },
                  { name: 'X (Twitter)', icon: Share2, onClick: () => handleSocialShare('x') },
                  { name: 'Facebook', icon: Grid, onClick: () => handleSocialShare('facebook') },
                  { name: 'Email', icon: Mail, onClick: () => handleSocialShare('email') },
                ].map((channel, idx) => {
                  const Icon = channel.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={channel.onClick}
                      className={`flex flex-col items-center justify-center rounded-xl border p-3 text-center transition hover:scale-[1.02] ${
                        isDark
                          ? 'border-neutral-800 bg-neutral-950/40 text-neutral-350 hover:text-amber-400 hover:border-neutral-700'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:text-amber-600 hover:bg-amber-50'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5 mb-1 text-amber-500" />
                      <span className="text-[9px] font-bold">{channel.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Native share option if supported */}
              {navigator.share && (
                <div className="mt-4 pt-3 border-t border-neutral-900/10 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.share({
                        title: movie.title,
                        text: movie.description,
                        url: window.location.href
                      }).catch(() => {});
                    }}
                    className="w-full rounded-xl bg-amber-500 hover:bg-amber-450 py-2.5 text-xs font-black text-black transition shadow-sm"
                  >
                    🚀 USE SYSTEM SHARE SHEET
                  </button>
                </div>
              )}

              {/* Success Toast inside modal */}
              <AnimatePresence>
                {showShareSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-400"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Link copied to clipboard!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
