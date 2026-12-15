export interface ComboOption {
  id: string;
  name: string;
  price: number;
  calories: number;
}

export interface ComboBoxSummary {
  base: ComboOption;
  starter: ComboOption;
  dessert: ComboOption;
  totalPrice: number;
  totalCalories: number;
  menuItemId: 'chicken-biryani' | 'mutton-biryani';
}

export const COMBO_BASES: ComboOption[] = [
  { id: 'b-chicken', name: 'Seeraga Samba Chicken Biryani', price: 280, calories: 620 },
  { id: 'b-mutton', name: 'Seeraga Samba Mutton Biryani', price: 360, calories: 710 },
  { id: 'b-duo', name: 'Royal Duo (Half Chicken + Half Mutton)', price: 340, calories: 670 }
];

export const COMBO_STARTERS: ComboOption[] = [
  { id: 's-egg', name: '2x Masala Braised Country Eggs', price: 40, calories: 150 },
  { id: 's-c65', name: 'Dindigul Crispy Chicken 65 (Boneless)', price: 160, calories: 340 },
  { id: 's-chukka', name: 'Karur Pepper Mutton Chukka', price: 220, calories: 390 },
  { id: 's-none', name: 'No Extra Starter', price: 0, calories: 0 }
];

export const COMBO_DESSERTS: ComboOption[] = [
  { id: 'd-elaneer', name: 'Tender Coconut Elaneer Payasam', price: 90, calories: 180 },
  { id: 'd-nannari', name: 'Nannari Lemon Herb Sarbath', price: 50, calories: 95 },
  { id: 'd-none', name: 'No Dessert / Drink', price: 0, calories: 0 }
];

/**
 * Computes total price, estimated calories, and catalog base ID for a custom handi feast box.
 */
export function calculateComboBoxSummary(
  baseId: string,
  starterId: string,
  dessertId: string
): ComboBoxSummary {
  const base = COMBO_BASES.find((b) => b.id === baseId) || COMBO_BASES[0];
  const starter = COMBO_STARTERS.find((s) => s.id === starterId) || COMBO_STARTERS[0];
  const dessert = COMBO_DESSERTS.find((d) => d.id === dessertId) || COMBO_DESSERTS[0];

  return {
    base,
    starter,
    dessert,
    totalPrice: base.price + starter.price + dessert.price,
    totalCalories: base.calories + starter.calories + dessert.calories,
    menuItemId: base.id === 'b-mutton' ? 'mutton-biryani' : 'chicken-biryani'
  };
}

/**
 * Generates an encoded WhatsApp checkout URI containing all custom handi feast selections.
 */
export function buildComboWhatsAppUrl(phone: string, summary: ComboBoxSummary): string {
  const msg = encodeURIComponent(
    `*SAMBALEAF — CUSTOM ROYAL FEAST BOX (KARUR)*\n\n` +
    `*Biryani Foundation:* ${summary.base.name} (₹${summary.base.price})\n` +
    `*Starter:* ${summary.starter.name}${summary.starter.price > 0 ? ` (+₹${summary.starter.price})` : ''}\n` +
    `*Dessert / Drink:* ${summary.dessert.name}${summary.dessert.price > 0 ? ` (+₹${summary.dessert.price})` : ''}\n` +
    `*Complimentary:* Onion Raitha & Dindigul Thalcha\n` +
    `*Total Box Value:* ₹${summary.totalPrice} (~${summary.totalCalories} kcal)\n\n` +
    `Please confirm preparation time and Karur dispatch!`
  );
  return `https://wa.me/${phone}?text=${msg}`;
}
