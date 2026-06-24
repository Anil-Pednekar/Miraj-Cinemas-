import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Popcorn, ArrowLeft, ArrowRight, ShoppingCart, Trash2, Coffee, Sparkles } from 'lucide-react';
import { Movie, Cinema, Showtime, Snack } from '../types';
import { SNACKS } from '../data';

interface FoodOrderingProps {
  movie: Movie;
  cinema: Cinema;
  showtime: Showtime;
  onBack: () => void;
  onConfirmSnacks: (snacks: { snack: Snack; quantity: number }[]) => void;
  theme?: 'dark' | 'light';
}

export default function FoodOrdering({ movie, cinema, showtime, onBack, onConfirmSnacks, theme = 'dark' }: FoodOrderingProps) {
  const [cart, setCart] = useState<Record<string, { snack: Snack; quantity: number }>>({});
  const [activeCategory, setActiveCategory] = useState<'all' | 'snacks' | 'meals' | 'desserts' | 'beverages' | 'combos'>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [sortBy, setSortBy] = useState<'none' | 'price-low' | 'price-high' | 'popularity' | 'sales' | 'new'>('none');
  const isDark = theme === 'dark';

  const categories = [
    { id: 'all', label: 'All Concessions', icon: Popcorn },
    { id: 'snacks', label: 'Snacks & Bites', icon: Popcorn },
    { id: 'meals', label: 'Meals & Mains', icon: Sparkles },
    { id: 'desserts', label: 'Sweet Treats', icon: Coffee },
    { id: 'beverages', label: 'Luxe Drinks', icon: Coffee },
    { id: 'combos', label: 'Combos & Deals', icon: Sparkles }
  ];

  const handleAddSnack = (snack: Snack) => {
    setCart((prev) => {
      const existing = prev[snack.id];
      return {
        ...prev,
        [snack.id]: {
          snack,
          quantity: existing ? existing.quantity + 1 : 1
        }
      };
    });
  };

  const handleRemoveSnack = (snackId: string) => {
    setCart((prev) => {
      const existing = prev[snackId];
      if (!existing) return prev;
      if (existing.quantity === 1) {
        const copy = { ...prev };
        delete copy[snackId];
        return copy;
      }
      return {
        ...prev,
        [snackId]: {
          ...existing,
          quantity: existing.quantity - 1
        }
      };
    });
  };

  const handleDeleteItem = (snackId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[snackId];
      return copy;
    });
  };

  const cartList = Object.values(cart) as { snack: Snack; quantity: number }[];
  const totalSnackPrice = cartList.reduce((acc, item) => acc + item.snack.price * item.quantity, 0);
  const totalSnackCount = cartList.reduce((acc, item) => acc + item.quantity, 0);

  // 1. Filter by category
  let items = activeCategory === 'all'
    ? SNACKS
    : SNACKS.filter(s => s.type === activeCategory);

  // 2. Filter by dietary
  if (dietaryFilter === 'veg') {
    items = items.filter(s => s.isVeg);
  } else if (dietaryFilter === 'non-veg') {
    items = items.filter(s => !s.isVeg);
  }

  // 3. Sort
  if (sortBy === 'price-low') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    items = [...items].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popularity') {
    items = [...items].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  } else if (sortBy === 'sales') {
    items = [...items].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
  } else if (sortBy === 'new') {
    items = [...items].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  return (
    <div className={`relative min-h-screen pb-20 transition-colors duration-300 ${
      isDark ? 'bg-neutral-950 text-white' : 'bg-zinc-50 text-zinc-900'
    }`} id="food-ordering-view">
      {/* Banner info */}
      <div className={`border-b py-5 ${isDark ? 'border-neutral-900 bg-neutral-900/40' : 'border-zinc-200 bg-white shadow-sm'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className={`rounded-xl border p-2.5 transition ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 shadow-sm'
                }`}
                id="food-back-btn"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Miraj Luxe Gastronomy</span>
                <h1 className={`font-serif text-lg font-black sm:text-xl ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                  Order Food & Beverages
                </h1>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-zinc-650'}`}>
                  Delivered straight to your seat in <span className="text-amber-500 dark:text-amber-400 font-semibold">{cinema.name}</span>
                </p>
              </div>
            </div>

            {/* Quick Skip Button */}
            <button
              onClick={() => onConfirmSnacks([])}
              className={`flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-semibold transition-all ${
                isDark
                  ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-600'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 hover:border-zinc-300 shadow-sm'
              }`}
              id="food-skip-btn"
            >
              <span>Skip Food Ordering</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Category Menu Carousel */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'border-amber-550 bg-amber-500/15 text-amber-500 dark:text-amber-400'
                    : isDark
                      ? 'border-neutral-900 bg-neutral-900/30 text-neutral-400 hover:border-neutral-800 hover:text-white'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 shadow-sm'
                }`}
                id={`food-cat-${cat.id}`}
              >
                <cat.icon className="h-4 w-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filters & Sorting Bar */}
        <div className={`mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-4 rounded-2xl border ${
          isDark ? 'border-neutral-900 bg-neutral-900/30' : 'border-zinc-200 bg-white shadow-sm'
        }`}>
          {/* Dietary Filter */}
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-500' : 'text-zinc-450'}`}>
              Dietary:
            </span>
            <div className={`flex rounded-xl p-0.5 border ${isDark ? 'border-neutral-800 bg-neutral-950' : 'border-zinc-200 bg-zinc-100'}`}>
              {(['all', 'veg', 'non-veg'] as const).map((diet) => {
                const label = diet === 'all' ? 'All' : diet === 'veg' ? 'Veg Only' : 'Non-Veg';
                const isSelected = dietaryFilter === diet;
                return (
                  <button
                    key={diet}
                    onClick={() => setDietaryFilter(diet)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-black shadow-sm'
                        : isDark
                          ? 'text-neutral-400 hover:text-white'
                          : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                    id={`dietary-filter-${diet}`}
                  >
                    {diet === 'veg' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />}
                    {diet === 'non-veg' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5" />}
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-500' : 'text-zinc-450'}`}>
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold outline-none transition-all ${
                isDark
                  ? 'border-neutral-800 bg-neutral-950 text-white focus:border-amber-500'
                  : 'border-zinc-200 bg-white text-zinc-900 focus:border-amber-500 shadow-sm'
              }`}
              id="food-sort-select"
            >
              <option value="none">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popularity">Most Popular</option>
              <option value="sales">Best Selling</option>
              <option value="new">New Arrivals</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Block: Food Menu Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {items.map((snack) => {
                  const quantity = cart[snack.id]?.quantity || 0;
                  return (
                    <div
                      key={snack.id}
                      className={`group relative flex overflow-hidden rounded-2xl border p-3 transition-all ${
                        isDark
                          ? 'border-neutral-900 bg-neutral-950 hover:border-amber-500/25'
                          : 'border-zinc-200 bg-white hover:border-amber-500/35 shadow-sm'
                      }`}
                      id={`snack-card-${snack.id}`}
                    >
                      {/* Item Image */}
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-900">
                        <img
                          src={snack.imageUrl}
                          alt={snack.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        {/* Veg/Non-Veg badge */}
                        <div className="absolute top-1.5 left-1.5 bg-white dark:bg-neutral-950 p-1 rounded border border-neutral-200 dark:border-neutral-800">
                          <div className={`w-2 h-2 rounded-full ${
                            snack.isVeg ? 'bg-green-600' : 'bg-red-650'
                          }`} />
                        </div>
                        {/* New Badge */}
                        {snack.isNew && (
                          <div className="absolute top-1.5 right-1.5 bg-gradient-to-r from-amber-500 to-amber-400 text-black text-[8px] font-black px-1.5 py-0.5 rounded shadow-sm">
                            NEW
                          </div>
                        )}
                      </div>

                      {/* Item Info */}
                      <div className="flex flex-1 flex-col justify-between pl-4">
                        <div>
                          <div className="flex items-start justify-between">
                            <h3 className={`text-sm font-bold group-hover:text-amber-500 transition leading-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                              {snack.name}
                            </h3>
                          </div>
                          <span className={`inline-block rounded-full px-2 py-0.5 mt-0.5 text-[8px] font-bold uppercase tracking-wider ${
                            isDark ? 'bg-neutral-900 text-neutral-400' : 'bg-zinc-100 text-zinc-500'
                          }`}>
                            {snack.category}
                          </span>
                          <p className={`line-clamp-2 text-[10px] mt-1 ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                            {snack.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <span className={`font-mono text-xs font-black ${isDark ? 'text-white' : 'text-zinc-900'}`}>
                            ₹{snack.price}
                          </span>

                          {/* Quantity controls */}
                          {quantity > 0 ? (
                            <div className={`flex items-center gap-2 rounded-lg px-2.5 py-1 text-xs ${isDark ? 'bg-neutral-900' : 'bg-zinc-100'}`}>
                              <button
                                onClick={() => handleRemoveSnack(snack.id)}
                                className={`font-bold transition ${isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-800'}`}
                                id={`snack-dec-${snack.id}`}
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-amber-500 dark:text-amber-400 w-4 text-center">
                                {quantity}
                              </span>
                              <button
                                onClick={() => handleAddSnack(snack)}
                                className={`font-bold transition ${isDark ? 'text-neutral-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-800'}`}
                                id={`snack-inc-${snack.id}`}
                              >
                                +
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleAddSnack(snack)}
                              className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[11px] font-bold text-amber-500 hover:bg-amber-500/20 transition"
                              id={`snack-add-btn-${snack.id}`}
                            >
                              Add to Order
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-20 text-center">
                <Popcorn className="mx-auto h-12 w-12 text-neutral-500 animate-bounce mb-4" />
                <p className="text-sm font-bold text-neutral-400">No items match your filters.</p>
                <p className="text-xs text-neutral-500 mt-1">Try relaxing your dietary or category selection.</p>
              </div>
            )}
          </div>

          {/* Right Block: Live Checkout Cart Summary */}
          <div className="lg:col-span-4">
            <div className={`sticky top-24 space-y-4 rounded-2xl border p-5 shadow-2xl transition-all ${
              isDark
                ? 'border-neutral-900 bg-neutral-950 shadow-black/40'
                : 'border-zinc-200 bg-white shadow-zinc-200/50 shadow-md'
            }`}>
              <div className={`flex items-center justify-between border-b pb-3 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <div className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 text-amber-500" />
                  <h3 className={`font-serif text-base font-bold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Gourmet Cart</h3>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  isDark ? 'bg-neutral-900 text-neutral-400' : 'bg-zinc-150 text-zinc-655'
                }`}>
                  {totalSnackCount} items
                </span>
              </div>

              {/* Items List inside Cart */}
              {cartList.length > 0 ? (
                <div className={`max-h-64 overflow-y-auto pr-1 space-y-3 divide-y scrollbar-thin ${
                  isDark ? 'divide-neutral-900 scrollbar-thumb-neutral-800' : 'divide-zinc-100 scrollbar-thumb-zinc-200'
                }`}>
                  {cartList.map((item) => (
                    <div key={item.snack.id} className="flex items-center justify-between pt-3 text-xs">
                      <div className="min-w-0 flex-1">
                        <p className={`font-bold truncate ${isDark ? 'text-white' : 'text-zinc-900'}`}>{item.snack.name}</p>
                        <p className={`text-[10px] font-mono mt-0.5 ${isDark ? 'text-neutral-500' : 'text-zinc-450'}`}>
                          ₹{item.snack.price} x {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-amber-500 dark:text-amber-600 shrink-0">
                          ₹{item.snack.price * item.quantity}
                        </span>
                        <button
                          onClick={() => handleDeleteItem(item.snack.id)}
                          className={`rounded-lg p-1.5 transition ${
                            isDark ? 'text-neutral-500 hover:bg-neutral-900 hover:text-rose-400' : 'text-zinc-450 hover:bg-zinc-50 hover:text-rose-500'
                          }`}
                          id={`cart-delete-${item.snack.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-neutral-500">
                  <Popcorn className={`mx-auto h-8 w-8 animate-pulse mb-3 ${isDark ? 'text-neutral-700' : 'text-zinc-350'}`} />
                  <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>Your concession cart is empty.</p>
                  <p className={`text-[10px] mt-1 ${isDark ? 'text-neutral-600' : 'text-zinc-400'}`}>Select from our elite caramel tubs, hand-tossed pizzas, and cold mocktails above.</p>
                </div>
              )}

              {/* Bill Details */}
              <div className={`border-t pt-3 space-y-2 ${isDark ? 'border-neutral-900' : 'border-zinc-200'}`}>
                <div className={`flex items-center justify-between text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  <span>Concession Subtotal</span>
                  <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{totalSnackPrice}</span>
                </div>
                <div className={`flex items-center justify-between text-xs ${isDark ? 'text-neutral-400' : 'text-zinc-500'}`}>
                  <span>CGST & SGST (5%)</span>
                  <span className={`font-mono ${isDark ? 'text-white' : 'text-zinc-800'}`}>₹{Math.round(totalSnackPrice * 0.05)}</span>
                </div>
                <div className={`flex items-center justify-between text-sm font-bold border-t pt-2 ${
                  isDark ? 'text-white border-neutral-900' : 'text-zinc-900 border-zinc-200'
                }`}>
                  <span>Concession Total</span>
                  <span className="font-mono text-amber-500 dark:text-amber-600">₹{Math.round(totalSnackPrice * 1.05)}</span>
                </div>
              </div>

              {/* Cart CTA Buttons */}
              <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                <button
                  onClick={() => onConfirmSnacks([])}
                  className={`w-full flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 ${
                    isDark
                      ? 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white hover:border-neutral-700'
                      : 'border-zinc-200 bg-white text-zinc-650 hover:text-zinc-900 hover:border-zinc-300 shadow-sm'
                  }`}
                  id="food-skip-cart-btn"
                >
                  <span>Continue Without Food</span>
                </button>
                <button
                  onClick={() => onConfirmSnacks(cartList)}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 py-3.5 text-xs font-black text-black transition-all hover:scale-[1.02] active:scale-95"
                  id="food-proceed-btn"
                >
                  <span>{cartList.length > 0 ? 'CONTINUE TO CHECKOUT' : 'PROCEED TO CHECKOUT'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
