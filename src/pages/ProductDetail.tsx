import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ShoppingCart, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockProducts, getShopById } from '@/lib/mockData';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product] = useState(mockProducts.find(p => p.id === productId));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div>Product not found</div>;
  }

  const shop = getShopById(product.shopId);

  const handleAddToCart = () => {
    const cart = storage.getCart();
    const existingItem = cart.find((item: any) => item.productId === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity,
        shopId: product.shopId,
        imageUrl: product.imageUrl,
      });
    }
    
    storage.setCart(cart);
    toast.success('Added to cart! 🛒');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate('/cart')}>
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto pb-24">
        {/* Product Image */}
        <div className="aspect-square bg-muted relative overflow-hidden">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute top-4 right-4">
            {product.stock > 0 ? (
              <Badge className="bg-secondary text-white">In Stock</Badge>
            ) : (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>
            <div className="flex items-baseline space-x-3">
              <span className="text-4xl font-bold text-primary">₹{product.price}</span>
              <Badge variant="secondary">{product.category}</Badge>
            </div>
          </div>

          <Card className="p-5 bg-muted/50 border-0 shadow-card">
            <h3 className="font-bold mb-3 text-lg">Description</h3>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </Card>

          <Card className="p-5 shadow-card">
            <h3 className="font-bold mb-3 text-lg">Availability</h3>
            <div className="flex items-center space-x-2">
              {product.stock > 0 ? (
                <>
                  <div className="h-3 w-3 rounded-full bg-secondary animate-pulse" />
                  <span className="text-secondary font-semibold">In Stock - {product.stock} units available</span>
                </>
              ) : (
                <>
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <span className="text-destructive font-semibold">Out of Stock</span>
                </>
              )}
            </div>
          </Card>

          <Card className="p-5 shadow-card">
            <h3 className="font-bold mb-3 text-lg">Sold by</h3>
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{shop?.name}</p>
                <p className="text-sm text-muted-foreground">{shop?.address}</p>
              </div>
            </div>
          </Card>

          {/* Quantity Selector */}
          <Card className="p-5 shadow-card">
            <h3 className="font-bold mb-4 text-lg">Select Quantity</h3>
            <div className="flex items-center justify-center space-x-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-12 w-12"
              >
                <span className="text-2xl">−</span>
              </Button>
              <span className="text-3xl font-bold w-16 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={quantity >= product.stock}
                className="h-12 w-12"
              >
                <span className="text-2xl">+</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t-2 border-border p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto grid grid-cols-5 gap-3">
          <Button
            variant="outline"
            onClick={() => navigate(`/chat/${product.shopId}`)}
            className="h-14 col-span-2 font-semibold"
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Chat
          </Button>
          <Button
            onClick={handleAddToCart}
            className="h-14 col-span-3 font-semibold text-base shadow-active"
            disabled={product.stock === 0}
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
