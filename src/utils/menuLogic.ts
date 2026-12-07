export type BranchId = 'bandra' | 'versova';

export type MenuCategory =
  | 'All'
  | 'Bowls'
  | 'Salads'
  | 'Wraps & Toasts'
  | 'Matcha & Brews';

export type DietaryTag = 'Vegan' | 'Gluten-Free' | 'Keto' | 'Zero Seed Oil' | 'Local';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  priceInr: number;
  description: string;
  dietaryTags: DietaryTag[];
  calories: number;
  imageKey: 'habibi' | 'caesar' | 'sababa' | 'matcha' | 'harvest' | 'cafe';
  featured?: boolean;
}

export interface BagLineItem {
  item: MenuItem;
  quantity: number;
}

export interface OrderTotals {
  itemCount: number;
  subtotalInr: number;
  gstInr: number;
  totalInr: number;
}

export interface CafeStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
}

/**
 * Computes live open/closed status for Project Hum Mumbai kitchens in IST (UTC+5:30).
 * Bandra West: Mon 11:00-23:00, Tue-Sun 08:00-23:00.
 * Versova: Daily 08:00-23:00.
 */
export function getMumbaiCafeStatus(date: Date, branchId: BranchId = 'bandra'): CafeStatus {
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const istTotalMinutes = (utcMinutes + 330) % (24 * 60);
  const dayRoll = utcMinutes + 330 >= 24 * 60 ? 1 : 0;
  const istDay = (date.getUTCDay() + dayRoll) % 7; // 0 = Sun, 1 = Mon

  const openMinutes = branchId === 'bandra' && istDay === 1 ? 11 * 60 : 8 * 60;
  const closeMinutes = 23 * 60;

  if (istTotalMinutes >= openMinutes && istTotalMinutes < closeMinutes) {
    return {
      isOpen: true,
      statusLabel: 'Open',
      detailLabel: 'Until 11:00 PM IST',
    };
  }

  const nextOpenLabel =
    istTotalMinutes < openMinutes
      ? `Opens today at ${openMinutes === 11 * 60 ? '11:00 AM' : '08:00 AM'}`
      : `Opens tomorrow at ${branchId === 'bandra' && (istDay + 1) % 7 === 1 ? '11:00 AM' : '08:00 AM'}`;

  return {
    isOpen: false,
    statusLabel: 'Closed',
    detailLabel: nextOpenLabel,
  };
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory,
  dietaryFilter: DietaryTag | 'All',
  searchQuery: string
): MenuItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesDiet =
      dietaryFilter === 'All' || item.dietaryTags.includes(dietaryFilter);
    const matchesSearch =
      q.length === 0 ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesDiet && matchesSearch;
  });
}

export function calculateOrderTotals(bag: BagLineItem[]): OrderTotals {
  const itemCount = bag.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  const subtotalInr = bag.reduce(
    (sum, entry) => sum + entry.item.priceInr * Math.max(0, entry.quantity),
    0
  );
  const gstInr = Math.round(subtotalInr * 0.05);
  return {
    itemCount,
    subtotalInr,
    gstInr,
    totalInr: subtotalInr + gstInr,
  };
}

export function validatePickupForm(name: string, phone: string): string | null {
  const trimmedName = name.trim();
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (trimmedName.length < 2) {
    return 'Please enter your full name for the pickup order.';
  }
  if (digits.length !== 10) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  return null;
}
