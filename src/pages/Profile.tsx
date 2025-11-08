import { useNavigate } from 'react-router-dom';
import { LogOut, User, Phone, Mail, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import BottomNav from '@/components/BottomNav';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

export default function Profile() {
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser();

  const handleLogout = () => {
    storage.clearCurrentUser();
    storage.clearCart();
    toast.success('Logged out successfully');
    navigate('/');
  };

  if (!currentUser) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-white p-6">
        <div className="max-w-screen-sm mx-auto text-center">
          <div className="h-20 w-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
            <User className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-bold">{currentUser.name}</h1>
          <p className="text-sm opacity-90 capitalize">{currentUser.role}</p>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {/* Account Details */}
        <Card className="p-4 space-y-4">
          <h2 className="font-semibold">Account Details</h2>
          
          <div className="flex items-center space-x-3 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Phone:</span>
            <span className="font-medium">{currentUser.phone}</span>
          </div>

          {currentUser.email && (
            <div className="flex items-center space-x-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium">{currentUser.email}</span>
            </div>
          )}

          <div className="flex items-center space-x-3 text-sm">
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Role:</span>
            <span className="font-medium capitalize">{currentUser.role}</span>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <Button variant="outline" className="w-full h-12 justify-start">
            <User className="h-4 w-4 mr-3" />
            Edit Profile
          </Button>

          {currentUser.role === 'buyer' && (
            <Button variant="outline" className="w-full h-12 justify-start">
              <ShoppingBag className="h-4 w-4 mr-3" />
              My Orders
            </Button>
          )}

          <Button
            variant="destructive"
            className="w-full h-12 justify-start"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>

        {/* Info */}
        <Card className="p-4 bg-muted">
          <p className="text-sm text-muted-foreground text-center">
            LocalKart v1.0 • Buy Local, Build Bharat 🇮🇳
          </p>
        </Card>
      </div>

      <BottomNav role={currentUser.role} />
    </div>
  );
}
