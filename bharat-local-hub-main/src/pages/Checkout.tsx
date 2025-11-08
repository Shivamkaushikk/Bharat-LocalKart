import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

export default function Checkout() {
  const navigate = useNavigate();
  const cart = storage.getCart();
  const currentUser = storage.getCurrentUser();
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [address, setAddress] = useState('12 Nehru Colony, Model Town, Delhi');

  const subtotal = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
  const deliveryFee = orderType === 'delivery' ? 20 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    // Simulate payment processing
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    
    const order = {
      id: orderId,
      buyerId: currentUser.id,
      shopId: cart[0]?.shopId,
      items: cart.map((item: any) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        name: item.name,
      })),
      total,
      status: 'pending',
      type: orderType,
      address: orderType === 'delivery' ? address : undefined,
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    storage.addOrder(order);
    storage.clearCart();
    
    toast.success('Order placed successfully! 🎉');
    navigate(`/order/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Checkout</h1>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {/* Order Type */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Delivery Option
          </h3>
          <RadioGroup value={orderType} onValueChange={(v) => setOrderType(v as any)}>
            <div className="flex items-center space-x-2 p-3 rounded-lg border cursor-pointer hover:bg-muted">
              <RadioGroupItem value="delivery" id="delivery" />
              <Label htmlFor="delivery" className="flex-1 cursor-pointer">
                Home Delivery
                <span className="block text-xs text-muted-foreground">+₹20 delivery fee</span>
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border cursor-pointer hover:bg-muted">
              <RadioGroupItem value="pickup" id="pickup" />
              <Label htmlFor="pickup" className="flex-1 cursor-pointer">
                Self Pickup
                <span className="block text-xs text-muted-foreground">No delivery fee</span>
              </Label>
            </div>
          </RadioGroup>
        </Card>

        {/* Delivery Address */}
        {orderType === 'delivery' && (
          <Card className="p-4">
            <h3 className="font-semibold mb-3">Delivery Address</h3>
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter delivery address"
              className="h-12"
            />
          </Card>
        )}

        {/* Payment Method */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3 flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Payment Method
          </h3>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2 p-3 rounded-lg border cursor-pointer hover:bg-muted">
              <RadioGroupItem value="upi" id="upi" />
              <Label htmlFor="upi" className="flex-1 cursor-pointer">
                UPI (GPay, PhonePe, Paytm)
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg border cursor-pointer hover:bg-muted">
              <RadioGroupItem value="cod" id="cod" />
              <Label htmlFor="cod" className="flex-1 cursor-pointer">
                Cash on Delivery
              </Label>
            </div>
          </RadioGroup>
        </Card>

        {/* Order Summary */}
        <Card className="p-4 space-y-3">
          <h3 className="font-semibold">Order Summary</h3>
          <div className="space-y-2 text-sm">
            {cart.map((item: any) => (
              <div key={item.productId} className="flex justify-between">
                <span className="text-muted-foreground">
                  {item.name} × {item.quantity}
                </span>
                <span className="font-medium">₹{item.price * item.quantity}</span>
              </div>
            ))}
            <div className="border-t pt-2 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="font-medium">₹{deliveryFee}</span>
              </div>
              <div className="border-t pt-2 flex justify-between text-lg">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary">₹{total}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto">
          <Button onClick={handlePlaceOrder} className="w-full h-12 text-base font-semibold">
            Place Order • ₹{total}
          </Button>
        </div>
      </div>
    </div>
  );
}
