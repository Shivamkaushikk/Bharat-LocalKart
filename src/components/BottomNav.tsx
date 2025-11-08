import { Home, Search, ShoppingCart, User, Store } from 'lucide-react';
import { NavLink } from './NavLink';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  role: 'buyer' | 'seller';
}

export default function BottomNav({ role }: BottomNavProps) {
  const buyerLinks = [
    { to: '/home', icon: Home, label: 'होम', labelEn: 'Home' },
    { to: '/search', icon: Search, label: 'खोजें', labelEn: 'Search' },
    { to: '/cart', icon: ShoppingCart, label: 'कार्ट', labelEn: 'Cart' },
    { to: '/profile', icon: User, label: 'प्रोफ़ाइल', labelEn: 'Profile' },
  ];

  const sellerLinks = [
    { to: '/seller/dashboard', icon: Store, label: 'डैशबोर्ड', labelEn: 'Dashboard' },
    { to: '/seller/products', icon: ShoppingCart, label: 'उत्पाद', labelEn: 'Products' },
    { to: '/profile', icon: User, label: 'प्रोफ़ाइल', labelEn: 'Profile' },
  ];

  const links = role === 'seller' ? sellerLinks : buyerLinks;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-50">
      <div className="max-w-screen-sm mx-auto flex justify-around items-center h-16 px-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className="flex flex-col items-center justify-center flex-1 h-full text-muted-foreground transition-colors"
            activeClassName="text-primary"
          >
            {({ isActive }) => (
              <>
                <link.icon className={cn("h-6 w-6 mb-1", isActive && "text-primary")} />
                <span className="text-xs font-medium">{link.labelEn}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
