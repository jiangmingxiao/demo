export interface Unit {
  name: string;
  price?: number;
  conversion?: string; // Description e.g., "1箱=10个"
  isPrimary?: boolean; // If true, this is the default large unit (e.g., Box)
}

export interface Product {
  id: string;
  code: string;
  name: string;
  image: string;
  inventory: string;
  available: string;
  lastSaleDate: string;
  units: Unit[];
  historyPrice: number;
  historyUnit: string;
  tags?: string[]; // e.g., "Wholesale"
  hasGiftOption?: boolean;
  hasSameProductGift?: boolean;
  isSN?: boolean; // Special type for Serial Number items
}

export interface CartItem {
  productId: string;
  quantities: Record<string, number>; // unitName -> quantity
  isGift: boolean;
  giftQuantities?: Record<string, number>; // unitName -> quantity for gifts
  priceOverrides?: Record<string, number>; // unitName -> custom price
}