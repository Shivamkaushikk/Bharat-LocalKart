import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import BottomNav from '@/components/BottomNav';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

export default function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(storage.getCart());
  const deliveryFee = 20;

  useEffect(() => {
    setCart(storage.getCart());
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    const updatedCart = cart.map((item: any) =>
      item.productId === productId ? { ...item, quantity: Math.max(1, newQuantity) } : item
    );
    setCart(updatedCart);
    storage.setCart(updatedCart);
  };

  const removeItem = (productId: string) => {
    const updatedCart = cart.filter((item: any) => item.productId !== productId);
    setCart(updatedCart);
    storage.setCart(updatedCart);
    toast.success('Removed from cart');
  };

  const subtotal = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
  const total = subtotal + (cart.length > 0 ? deliveryFee : 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
          <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold">Your Cart</h1>
          </div>
        </header>

        <div className="flex flex-col items-center justify-center h-96 space-y-4">
          <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Your cart is empty</h2>
          <p className="text-muted-foreground">Add items to get started</p>
          <Button onClick={() => navigate('/home')}>
            Browse Shops
          </Button>
        </div>

        <BottomNav role="buyer" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-40">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Your Cart ({cart.length})</h1>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {/* Cart Items */}
        {cart.map((item: any) => (
          <Card key={item.productId} className="p-4 shadow-card">
            <div className="flex space-x-4">
              <div className="h-24 w-24 rounded-xl bg-muted flex-shrink-0 overflow-hidden shadow-sm">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-base">{item.name}</h3>
                <p className="text-xl font-bold text-primary mt-2">₹{item.price}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-3 bg-muted rounded-lg p-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="h-8 w-8 p-0"
                    >
                      -
                    </Button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="h-8 w-8 p-0"
                    >
                      +
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.productId)}
                  >
                    <Trash2 className="h-5 w-5 text-destructive" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}

        {/* Price Summary */}
        <Card className="p-5 space-y-3 shadow-card border-2 border-primary/10">
          <h3 className="font-bold text-lg">Price Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Subtotal ({cart.length} items)</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="font-semibold text-secondary">₹{deliveryFee}</span>
            </div>
            <div className="border-t-2 border-dashed pt-3 flex justify-between text-lg">
              <span className="font-bold">Total Amount</span>
              <span className="font-bold text-primary text-2xl">₹{total}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Fixed Bottom Checkout */}
      <div className="fixed bottom-16 left-0 right-0 bg-gradient-hero text-white p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm opacity-90">Total Amount</span>
            <span className="text-2xl font-bold">₹{total}</span>
          </div>
          <Button 
            onClick={handleCheckout} 
            className="w-full h-12 text-base font-semibold bg-white text-primary hover:bg-white/90"
          >
            Proceed to Checkout →
          </Button>
        </div>
      </div>

      <BottomNav role="buyer" />
    </div>
  );
}
