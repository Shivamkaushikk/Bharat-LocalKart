import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingBag, Star, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BottomNav from '@/components/BottomNav';
import { storage } from '@/lib/storage';
import { mockShops, getProductsByShop } from '@/lib/mockData';

export default function SellerDashboard() {
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser();
  const [orders, setOrders] = useState<any[]>([]);
  const shop = mockShops.find(s => s.sellerId === currentUser?.id);
  const products = getProductsByShop(shop?.id || '');

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'seller') {
      navigate('/');
      return;
    }
    
    const allOrders = storage.getOrders();
    const shopOrders = allOrders.filter((o: any) => o.shopId === shop?.id);
    setOrders(shopOrders);
  }, [currentUser, shop, navigate]);

  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-white p-6">
        <div className="max-w-screen-sm mx-auto">
          <h1 className="text-2xl font-bold mb-1">{shop?.name}</h1>
          <p className="text-sm opacity-90">{shop?.category} • {shop?.address}</p>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹{totalSales}</p>
                <p className="text-xs text-muted-foreground">Total Sales</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Package className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.length}</p>
                <p className="text-xs text-muted-foreground">Total Orders</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{products.length}</p>
                <p className="text-xs text-muted-foreground">Products</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Star className="h-5 w-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{shop?.rating}</p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Orders */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Orders</h2>
            {pendingOrders > 0 && (
              <Badge variant="destructive">{pendingOrders} pending</Badge>
            )}
          </div>

          {orders.length === 0 ? (
            <Card className="p-8 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No orders yet</p>
            </Card>
          ) : (
            orders.slice(0, 5).map((order) => (
              <Card key={order.id} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{order.id}</span>
                  <Badge
                    variant={
                      order.status === 'completed' ? 'default' :
                      order.status === 'pending' ? 'secondary' : 'outline'
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="text-muted-foreground">
                    {order.items.length} item(s) • ₹{order.total}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>

      <BottomNav role="seller" />
    </div>
  );
}
