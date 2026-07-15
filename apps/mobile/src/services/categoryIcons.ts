import {
  Utensils,
  Car,
  ShoppingBag,
  Receipt,
  Clapperboard,
  HeartPulse,
  GraduationCap,
  Home,
  Users,
  TrendingUp,
  Briefcase,
  MoreHorizontal,
  ShoppingCart,
  Wallet,
  type LucideIcon,
} from 'lucide-react-native';

interface CategoryVisual {
  icon: LucideIcon;
  color: string;
}

const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  Food: { icon: Utensils, color: '#C9971F' },
  Transport: { icon: Car, color: '#1F6F54' },
  Shopping: { icon: ShoppingBag, color: '#E0635A' },
  Groceries: { icon: ShoppingCart, color: '#3DA57F' },
  Bills: { icon: Receipt, color: '#6B675F' },
  Entertainment: { icon: Clapperboard, color: '#E0B24A' },
  Health: { icon: HeartPulse, color: '#C0392B' },
  Education: { icon: GraduationCap, color: '#2A8265' },
  Rent: { icon: Home, color: '#164F3C' },
  Family: { icon: Users, color: '#A8A49B' },
  Investments: { icon: TrendingUp, color: '#1F6F54' },
  Business: { icon: Briefcase, color: '#3DA57F' },
  Miscellaneous: { icon: MoreHorizontal, color: '#8A8578' },
};

const FALLBACK: CategoryVisual = { icon: Wallet, color: '#6B675F' };

export function getCategoryVisual(categoryName: string | null | undefined): CategoryVisual {
  if (!categoryName) return FALLBACK;
  return CATEGORY_VISUALS[categoryName] ?? FALLBACK;
}
