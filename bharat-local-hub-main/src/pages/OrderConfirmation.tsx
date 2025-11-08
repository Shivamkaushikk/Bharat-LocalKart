import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Home, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { storage } from '@/lib/storage';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const orders = storage.getOrders();
  const order = orders.find((o: any) => o.id === orderId);

  if (!order) {
    return <div>Order not found</div>;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Success Icon */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-secondary/10 mb-4">
            <CheckCircle2 className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-muted-foreground">आर्डर सफलतापूर्वक प्लेस किया गया</p>
        </div>

        {/* Order Details */}
        <Card className="p-6 space-y-4">
          <div className="text-center pb-4 border-b">
            <p className="text-sm text-muted-foreground mb-1">Order ID</p>
            <p className="text-xl font-bold text-primary">{order.id}</p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="font-bold">₹{order.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="font-medium">{order.paymentMethod.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Type</span>
              <span className="font-medium capitalize">{order.type}</span>
            </div>
            {order.address && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Address</span>
                <span className="font-medium text-right text-sm max-w-[60%]">{order.address}</span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t">
            <h3 className="font-semibold mb-3">Items Ordered</h3>
            <div className="space-y-2">
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={() => navigate(`/review/${order.shopId}/${orderId}`)}
            className="w-full h-12"
          >
            <Star className="h-4 w-4 mr-2" />
            Leave a Review
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/home')}
            className="w-full h-12"
          >
            <Home className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Thank you for supporting local businesses! 🙏
        </p>
      </div>
    </div>
  );
}
