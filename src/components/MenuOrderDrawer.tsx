import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRANCHES, MENU_ITEMS, PROJECT_HUM_IMAGES } from '../data/projectHumData';
import {
  calculateOrderTotals,
  filterMenuItems,
  validatePickupForm,
  type BagLineItem,
  type BranchId,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from '../utils/menuLogic';

interface MenuOrderDrawerProps {
  open: boolean;
  initialTab: 'menu' | 'bag';
  focusedDish: MenuItem | null;
  activeBranch: BranchId;
  bag: BagLineItem[];
  onSelectBranch: (id: BranchId) => void;
  onAddToBag: (dish: MenuItem) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onClearBag: () => void;
  onClose: () => void;
}

const CATEGORIES: MenuCategory[] = [
  'All',
  'Bowls',
  'Salads',
  'Wraps & Toasts',
  'Matcha & Brews',
];

const DIETARY_OPTIONS: Array<DietaryTag | 'All'> = [
  'All',
  'Vegan',
  'Gluten-Free',
  'Keto',
  'Zero Seed Oil',
];

export function MenuOrderDrawer({
  open,
  initialTab,
  focusedDish,
  activeBranch,
  bag,
  onSelectBranch,
  onAddToBag,
  onUpdateQty,
  onClearBag,
  onClose,
}: MenuOrderDrawerProps) {
  const [tab, setTab] = useState<'menu' | 'bag'>(initialTab);
  const [category, setCategory] = useState<MenuCategory>('All');
  const [dietary, setDietary] = useState<DietaryTag | 'All'>('All');
  const [search, setSearch] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrderCode, setConfirmedOrderCode] = useState<string | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (focusedDish && open) {
      setCategory(focusedDish.category);
      setSearch('');
      setTab('menu');
    }
  }, [focusedDish, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filteredItems = filterMenuItems(MENU_ITEMS, category, dietary, search);
  const totals = calculateOrderTotals(bag);
  const branchInfo = BRANCHES.find((b) => b.id === activeBranch) ?? BRANCHES[0];

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (bag.length === 0) return;
    const err = validatePickupForm(customerName, customerPhone);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError(null);
    const code = `HUM-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderCode(code);
    onClearBag();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#262322]/50"
      />

      {/* Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Project Hum Menu and Pickup Order"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l-2 border-[#262322] bg-[#FAF7F4] text-[#262322]"
      >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#262322]/15 bg-[#FED6A2]/60 px-6 py-4">
              <div>
                <p className="font-script text-2xl font-bold leading-none text-[#F99D1B]">
                  project hum
                </p>
                <h2 className="font-display mt-1 text-xl uppercase tracking-tight">
                  Kitchen Menu &amp; Pickup
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu drawer"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[#262322] bg-[#FAF7F4] text-[#262322] shadow-[2px_2px_0px_#262322]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Branch Switcher + Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262322]/15 px-6 py-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#F99D1B] shrink-0" aria-hidden="true" />
                <div className="flex rounded-lg border border-[#262322]/25 bg-[#FAF7F4] p-0.5">
                  {BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onSelectBranch(b.id)}
                      className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                        activeBranch === b.id
                          ? 'bg-[#262322] text-[#FAF7F4]'
                          : 'text-[#262322]/75 hover:text-[#262322]'
                      }`}
                    >
                      {b.id === 'bandra' ? 'Bandra West' : 'Versova'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex rounded-lg border border-[#262322]/25 bg-[#FAF7F4] p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setTab('menu');
                    setConfirmedOrderCode(null);
                  }}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    tab === 'menu'
                      ? 'bg-[#F99D1B] text-[#262322]'
                      : 'text-[#262322]/75 hover:text-[#262322]'
                  }`}
                >
                  Menu
                </button>
                <button
                  type="button"
                  onClick={() => setTab('bag')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                    tab === 'bag'
                      ? 'bg-[#F99D1B] text-[#262322]'
                      : 'text-[#262322]/75 hover:text-[#262322]'
                  }`}
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Bag ({totals.itemCount})</span>
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {tab === 'menu' ? (
                <>
                  {/* Search & Filters */}
                  <div className="space-y-3">
                    <label className="relative block">
                      <span className="sr-only">Search dishes</span>
                      <Search
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#262322]/50"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search bowls, salads, matcha..."
                        className="w-full rounded-xl border-2 border-[#262322]/20 bg-white py-2.5 pr-4 pl-10 text-sm text-[#262322] placeholder:text-[#262322]/45 focus:border-[#262322] focus:outline-none"
                      />
                    </label>

                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                            category === cat
                              ? 'border-[#262322] bg-[#262322] text-[#FAF7F4]'
                              : 'border-[#262322]/20 bg-white text-[#262322] hover:border-[#262322]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-[#262322]/60">Dietary:</span>
                      {DIETARY_OPTIONS.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setDietary(tag)}
                          className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                            dietary === tag
                              ? 'bg-[#FED6A2] font-semibold text-[#262322]'
                              : 'text-[#262322]/70 hover:bg-[#FED6A2]/40'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dish List */}
                  <div className="mt-6 space-y-4">
                    {filteredItems.length === 0 ? (
                      <div className="rounded-2xl border border-[#262322]/15 bg-white p-8 text-center">
                        <p className="font-display text-lg uppercase">No dishes match</p>
                        <p className="mt-1 text-sm text-[#262322]/70">
                          Try clearing your dietary filter or search query.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setCategory('All');
                            setDietary('All');
                            setSearch('');
                          }}
                          className="mt-4 cursor-pointer rounded-lg border border-[#262322] px-4 py-2 text-xs font-semibold uppercase"
                        >
                          Reset Filters
                        </button>
                      </div>
                    ) : (
                      filteredItems.map((item) => {
                        const qtyInBag =
                          bag.find((b) => b.item.id === item.id)?.quantity ?? 0;
                        const isFocused = focusedDish?.id === item.id;
                        return (
                          <div
                            key={item.id}
                            className={`flex gap-4 rounded-2xl border bg-white p-3.5 transition-colors duration-150 ${
                              isFocused ? 'border-2 border-[#F99D1B]' : 'border-[#262322]/15'
                            }`}
                          >
                            <img
                              src={PROJECT_HUM_IMAGES[item.imageKey]}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-24 w-20 shrink-0 rounded-xl object-cover"
                            />
                            <div className="flex flex-1 flex-col justify-between">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#262322]/60">
                                  {item.dietaryTags.join(' · ')} · {item.calories} kcal
                                </p>
                                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                                  <h3 className="font-display text-base uppercase leading-snug">
                                    {item.name}
                                  </h3>
                                  <span className="shrink-0 text-sm font-bold tabular-nums">
                                    ₹{item.priceInr}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-[#262322]/75">
                                  {item.description}
                                </p>
                              </div>

                              <div className="mt-3 flex items-center justify-end">
                                {qtyInBag > 0 ? (
                                  <div className="inline-flex items-center gap-2 rounded-lg border-2 border-[#262322] bg-[#FED6A2] px-2 py-1">
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(item.id, -1)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="cursor-pointer p-1"
                                    >
                                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                    <span className="min-w-[20px] text-center text-xs font-bold tabular-nums">
                                      {qtyInBag}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQty(item.id, 1)}
                                      aria-label={`Add one more ${item.name}`}
                                      className="cursor-pointer p-1"
                                    >
                                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => onAddToBag(item)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-[#262322] bg-[#F99D1B] px-3.5 py-1.5 text-xs font-bold uppercase text-[#262322] transition-transform duration-150 hover:-translate-y-[1px]"
                                  >
                                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>Add</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              ) : confirmedOrderCode ? (
                <div className="rounded-2xl border-2 border-[#262322] bg-[#FED6A2]/50 p-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#262322]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-3 text-2xl uppercase">
                    Pickup Ticket {confirmedOrderCode}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#262322]/85">
                    Thank you, <strong>{customerName}</strong>! Your scratch-made order is queued
                    at <strong>{branchInfo.name}</strong> and will be ready in ~18 minutes.
                  </p>
                  <p className="mt-3 text-xs text-[#262322]/70">{branchInfo.address}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedOrderCode(null);
                      setTab('menu');
                    }}
                    className="mt-6 cursor-pointer rounded-xl border-2 border-[#262322] bg-[#F99D1B] px-5 py-2.5 text-xs font-bold uppercase shadow-[2px_3px_0px_#262322]"
                  >
                    Back to Menu
                  </button>
                </div>
              ) : bag.length === 0 ? (
                <div className="rounded-2xl border border-[#262322]/15 bg-white p-8 text-center">
                  <p className="font-display text-lg uppercase">Your pickup bag is empty</p>
                  <p className="mt-1 text-sm text-[#262322]/70">
                    Add bowls, salads, wraps, or ceremonial matcha from the menu.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('menu')}
                    className="mt-5 cursor-pointer rounded-xl border-2 border-[#262322] bg-[#F99D1B] px-5 py-2.5 text-xs font-bold uppercase"
                  >
                    Browse Dishes
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-6">
                  <div className="rounded-xl border border-[#262322]/20 bg-[#FED6A2]/40 p-4 text-xs">
                    <p className="font-bold uppercase tracking-wider">
                      Pickup Kitchen: {branchInfo.neighborhood}
                    </p>
                    <p className="mt-1 text-[#262322]/80">{branchInfo.address}</p>
                  </div>

                  <div className="space-y-3">
                    {bag.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#262322]/15 bg-white p-3.5"
                      >
                        <div>
                          <p className="font-display text-sm uppercase">{item.name}</p>
                          <p className="text-xs tabular-nums text-[#262322]/70">
                            ₹{item.priceInr} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#262322]/25"
                          >
                            {quantity === 1 ? (
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                          <span className="min-w-[20px] text-center text-sm font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#262322]/25"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-2 rounded-xl border border-[#262322]/15 bg-white p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#262322]/75">Subtotal</span>
                      <span className="font-semibold tabular-nums">₹{totals.subtotalInr}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#262322]/75">GST (5%)</span>
                      <span className="font-semibold tabular-nums">₹{totals.gstInr}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#262322]/15 pt-2 text-base font-bold">
                      <span>Total Payable at Counter</span>
                      <span className="tabular-nums">₹{totals.totalInr}</span>
                    </div>
                  </div>

                  {/* Customer Details */}
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="pickup-name" className="block text-xs font-bold uppercase">
                        Your Name
                      </label>
                      <input
                        id="pickup-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Rhea Kapoor"
                        className="mt-1 w-full rounded-xl border-2 border-[#262322]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#262322] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="pickup-phone" className="block text-xs font-bold uppercase">
                        Mumbai Mobile Number
                      </label>
                      <input
                        id="pickup-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g., 9820012345"
                        className="mt-1 w-full rounded-xl border-2 border-[#262322]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#262322] focus:outline-none"
                      />
                    </div>
                    {formError && (
                      <p role="alert" className="text-xs font-semibold text-red-700">
                        {formError}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl border-2 border-[#262322] bg-[#F99D1B] py-3.5 text-sm font-bold tracking-[0.08em] uppercase text-[#262322] shadow-[3px_4px_0px_#262322] transition-transform duration-150 hover:-translate-y-[1px]"
                  >
                    Confirm Pickup Order · ₹{totals.totalInr}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
  );
}
