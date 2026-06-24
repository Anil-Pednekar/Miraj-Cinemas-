import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Share2, Mail } from 'lucide-react';

interface ShareTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: 'dark' | 'light';
  ticketData: {
    movieTitle: string;
    cinemaName: string;
    dateTime: string;
    seats: string[];
    bookingId: string;
    posterUrl: string;
  } | null;
}

export default function ShareTicketModal({ isOpen, onClose, theme = 'dark', ticketData }: ShareTicketModalProps) {
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  if (!isOpen || !ticketData) return null;

  const { movieTitle, cinemaName, dateTime, seats, bookingId, posterUrl } = ticketData;
  const shareUrl = `https://mirajcinemas.com/ticket/${bookingId}`;
  const shareText = `🎟️ Just booked tickets for "${movieTitle}" at ${cinemaName}!\n📅 Show: ${dateTime}\n💺 Seats: ${seats.join(', ')}\nBooking ID: ${bookingId}\nCheck it out here:`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Miraj Cinemas Ticket — ${movieTitle}`,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('User cancelled native share or it failed:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const shareOptions = [
    {
      name: 'WhatsApp',
      color: 'bg-[#25D366] hover:bg-[#20ba59] text-white',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.62.962 3.22 1.468 4.908 1.469 5.485.002 9.948-4.46 9.952-9.945.002-2.657-1.03-5.155-2.905-7.03C16.726 1.77 14.23 .74 11.585.741c-5.486 0-9.95 4.46-9.954 9.948-.001 1.78.476 3.519 1.38 5.061l-.993 3.63 3.73-.978zm11.567-5.282c-.313-.156-1.854-.915-2.131-1.016-.277-.1-.478-.15-.678.15-.2.3-.777.98-.952 1.18-.176.2-.351.226-.665.069-1.285-.644-2.128-1.127-2.986-2.6-.222-.383.222-.356.637-1.183.1-.2.05-.375-.025-.525-.075-.15-.678-1.635-.93-2.245-.244-.587-.492-.507-.678-.517-.175-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376-.277.3-1.054 1.03-1.054 2.51 0 1.48 1.079 2.91 1.23 3.11.15.2 2.115 3.227 5.123 4.527.714.31 1.272.495 1.708.634.717.228 1.37.196 1.887.118.577-.087 1.854-.759 2.118-1.488.264-.73.264-1.353.188-1.488-.075-.136-.277-.21-.59-.367z" />
        </svg>
      )
    },
    {
      name: 'Telegram',
      color: 'bg-[#0088cc] hover:bg-[#0077b5] text-white',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-1-.65-.35-1 .22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.35-.49.97-.74 3.79-1.65 6.32-2.74 7.59-3.27 3.61-1.51 4.36-1.77 4.85-1.78.11 0 .35.03.5.16.13.12.17.28.19.38.02.1.03.3.01.5z" />
        </svg>
      )
    },
    {
      name: 'X (Twitter)',
      color: 'bg-black hover:bg-neutral-900 border border-neutral-800 text-white',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
      icon: (
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      color: 'bg-[#1877F2] hover:bg-[#166fe5] text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className={`relative w-full max-w-md overflow-hidden rounded-3xl border p-6 shadow-2xl transition-colors duration-300 ${
            isDark ? 'border-neutral-800 bg-neutral-900 text-white' : 'border-zinc-200 bg-white text-zinc-900'
          }`}
          id="share-ticket-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-neutral-800/10 dark:border-neutral-800">
            <h3 className="font-serif text-lg font-black flex items-center gap-2">
              <Share2 className="h-5 w-5 text-amber-500" />
              <span>Share Ticket Info</span>
            </h3>
            <button
              onClick={onClose}
              className={`rounded-full p-1.5 transition ${
                isDark ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white' : 'hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900'
              }`}
              id="close-share-modal-btn"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Ticket Preview Card */}
          <div className={`mt-4 flex gap-4 rounded-2xl border p-4 ${
            isDark ? 'border-neutral-950 bg-neutral-950' : 'border-zinc-150 bg-zinc-50'
          }`}>
            <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
              <img
                src={posterUrl}
                alt={movieTitle}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0 flex-1 flex flex-col justify-center">
              <span className="font-mono text-[9px] text-amber-500 font-bold uppercase tracking-wider">
                ID: {bookingId}
              </span>
              <h4 className={`text-sm font-black truncate mt-0.5 ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                {movieTitle}
              </h4>
              <p className={`text-xs truncate mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-600'}`}>
                {cinemaName}
              </p>
              <p className={`text-[10px] mt-1 ${isDark ? 'text-neutral-500' : 'text-zinc-500'}`}>
                Seats: <span className="font-mono font-bold">{seats.join(', ')}</span>
              </p>
            </div>
          </div>

          {/* Sharing Channels Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {shareOptions.map((opt) => (
              <a
                key={opt.name}
                href={opt.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${opt.color}`}
              >
                {opt.icon}
                <span>{opt.name}</span>
              </a>
            ))}

            {/* Email Share */}
            <a
              href={`mailto:?subject=${encodeURIComponent('🎟️ My Miraj Cinemas Movie Ticket')}&body=${encodeURIComponent(shareText + '\n' + shareUrl)}`}
              onClick={onClose}
              className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                isDark ? 'bg-neutral-850 hover:bg-neutral-800 text-white border border-neutral-700' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200'
              }`}
            >
              <Mail className="h-5 w-5 text-amber-500" />
              <span>Email</span>
            </a>

            {/* Native Share / General Trigger */}
            <button
              onClick={handleNativeShare}
              className={`flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                isDark ? 'bg-neutral-850 hover:bg-neutral-800 text-white border border-neutral-700' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-200'
              }`}
            >
              <Share2 className="h-5 w-5 text-amber-500" />
              <span>More Options</span>
            </button>
          </div>

          {/* Copy Link Bar */}
          <div className="mt-5 relative">
            <div className={`flex items-center justify-between rounded-xl border p-2 text-xs ${
              isDark ? 'border-neutral-800 bg-neutral-950/80' : 'border-zinc-200 bg-zinc-50'
            }`}>
              <span className={`truncate px-2 font-mono text-[10px] ${isDark ? 'text-neutral-500' : 'text-zinc-500'}`}>
                {shareUrl}
              </span>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-[10px] font-black text-black transition-all"
                id="copy-share-link-btn"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
            
            {/* Copied tooltip feedback */}
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute -top-10 right-0 rounded bg-emerald-500 text-black font-extrabold text-[10px] px-2 py-1 shadow-lg"
                >
                  Text and Link Copied!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
