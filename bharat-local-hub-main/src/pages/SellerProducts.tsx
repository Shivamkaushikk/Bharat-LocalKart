import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import BottomNav from '@/components/BottomNav';
import { storage } from '@/lib/storage';
import { mockShops, getProductsByShop } from '@/lib/mockData';
import { toast } from 'sonner';

export default function SellerProducts() {
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser();
  const shop = mockShops.find(s => s.sellerId === currentUser?.id);
  const [products, setProducts] = useState(getProductsByShop(shop?.id || ''));

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'seller') {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const handleDelete = (productId: string) => {
    // In real app, this would delete from backend
    toast.success('Product deleted');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-white p-4">
        <div className="max-w-screen-sm mx-auto">
          <h1 className="text-2xl font-bold">My Products</h1>
          <p className="text-sm opacity-90">Manage your inventory</p>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {/* Add Product Button */}
        <Button onClick={() => navigate('/seller/add-product')} className="w-full h-12">
          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>

        {/* Products List */}
        {products.length === 0 ? (
          <Card className="p-8 text-center">
            <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No products yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Start adding products to your shop
            </p>
            <Button onClick={() => navigate('/seller/add-product')}>
              Add Your First Product
            </Button>
          </Card>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <Card key={product.id} className="p-4">
                <div className="flex space-x-4">
                  <div className="h-20 w-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div>
                        <span className="text-lg font-bold text-primary">₹{product.price}</span>
                        <span className="text-xs text-muted-foreground ml-2">
                          Stock: {product.stock}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => navigate(`/seller/edit-product/${product.id}`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav role="seller" />
    </div>
  );
}
