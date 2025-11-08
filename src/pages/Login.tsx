import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { mockUsers } from '@/lib/mockData';
import { storage } from '@/lib/storage';
import { ShoppingBag, Store, User } from 'lucide-react';
import { toast } from 'sonner';
import logoImg from '@/assets/logo.png';
import heroImg from '@/assets/hero-marketplace.jpg';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = mockUsers.find(u => u.phone === phone && u.role === role);
    
    if (user) {
      storage.setCurrentUser(user);
      toast.success(`Welcome ${user.name}! 🎉`);
      
      if (role === 'seller') {
        navigate('/seller/dashboard');
      } else {
        navigate('/home');
      }
    } else {
      toast.error('Invalid phone number or role. Try test accounts.');
    }
  };

  const fillTestAccount = (accountRole: 'buyer' | 'seller') => {
    const user = mockUsers.find(u => u.role === accountRole);
    if (user) {
      setPhone(user.phone);
      setRole(accountRole);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-background grid md:grid-cols-2">
      {/* Left: Full-height Hero (desktop) */}
      <div className="relative hidden md:block">
        <img
          src={heroImg}
          alt="Local marketplace"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <img src={logoImg} alt="LocalKart" className="h-16 w-16" />
              <h1 className="text-5xl font-bold drop-shadow-lg">LocalKart</h1>
            </div>
            <p className="text-lg font-medium drop-shadow">Buy Local, Build Bharat</p>
            <p className="text-sm opacity-90 drop-shadow">स्थानीय खरीदें, भारत बनाएं</p>
          </div>
        </div>
      </div>

      {/* Right: Form area */}
      <div className="relative flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
        {/* Compact hero (mobile only) */}
        <div className="relative w-full h-36 mb-3 overflow-hidden rounded-lg md:hidden">
          <img src={heroImg} alt="Local marketplace" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <img src={logoImg} alt="LocalKart" className="h-10 w-10" />
                <h1 className="text-3xl font-bold">LocalKart</h1>
              </div>
              <p className="text-xs opacity-95">Buy Local, Build Bharat</p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md space-y-5">
          {/* Login Card */}
          <Card className="p-6 md:p-7 space-y-6 shadow-hover border">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-center">Welcome! स्वागत है</h2>
              <p className="text-sm text-muted-foreground text-center">Enter your phone to continue</p>
            </div>

            {/* Role Selection */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={role === 'buyer' ? 'default' : 'outline'}
                onClick={() => setRole('buyer')}
                className="h-24 flex flex-col space-y-2 transition-all hover:scale-105"
              >
                <User className="h-7 w-7" />
                <div className="text-center">
                  <div className="font-semibold">Buyer</div>
                  <div className="text-xs opacity-80">खरीदार</div>
                </div>
              </Button>
              <Button
                variant={role === 'seller' ? 'default' : 'outline'}
                onClick={() => setRole('seller')}
                className="h-24 flex flex-col space-y-2 transition-all hover:scale-105"
              >
                <Store className="h-7 w-7" />
                <div className="text-center">
                  <div className="font-semibold">Seller</div>
                  <div className="text-xs opacity-80">विक्रेता</div>
                </div>
              </Button>
            </div>

            {/* Phone Input */}
            <div className="space-y-3">
              <label className="text-sm font-semibold">Phone Number</label>
              <Input
                type="tel"
                placeholder="+91 90000 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 text-base"
              />
            </div>

            <Button onClick={handleLogin} className="w-full h-12 text-base font-semibold shadow-active hover:shadow-hover transition-all">
              Continue →
            </Button>

            {/* Test Accounts */}
            <div className="space-y-3 pt-3 border-t">
              <p className="text-xs text-muted-foreground text-center font-medium">Demo accounts for testing:</p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillTestAccount('buyer')}
                  className="text-xs h-9 font-medium"
                >
                  <User className="h-3 w-3 mr-1" />
                  Test Buyer
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillTestAccount('seller')}
                  className="text-xs h-9 font-medium"
                >
                  <Store className="h-3 w-3 mr-1" />
                  Test Seller
                </Button>
              </div>
            </div>
          </Card>

          {/* Features (hide on mobile to avoid scroll) */}
          <Card className="p-4 bg-muted/50 border-0 hidden md:block">
            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              <div>
                <div className="text-2xl mb-1">🏪</div>
                <p className="font-medium text-xs">Local Shops</p>
              </div>
              <div>
                <div className="text-2xl mb-1">📦</div>
                <p className="font-medium text-xs">Easy Orders</p>
              </div>
              <div>
                <div className="text-2xl mb-1">💬</div>
                <p className="font-medium text-xs">Chat Direct</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
