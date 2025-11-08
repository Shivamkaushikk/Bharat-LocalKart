import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockShops, mockProducts, mockReviews, getProductsByShop, getReviewsByShop } from '@/lib/mockData';
import { storage } from '@/lib/storage';

export default function ShopDetail() {
  const { shopId } = useParams();
  const navigate = useNavigate();
  const [shop] = useState(mockShops.find(s => s.id === shopId));
  const [products, setProducts] = useState(getProductsByShop(shopId || ''));
  const [reviews] = useState(getReviewsByShop(shopId || ''));

  if (!shop) {
    return <div>Shop not found</div>;
  }

  const handleAddToCart = (product: any) => {
    const cart = storage.getCart();
    const existingItem = cart.find((item: any) => item.productId === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        shopId: product.shopId,
        imageUrl: product.imageUrl,
      });
    }
    
    storage.setCart(cart);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold truncate">{shop.name}</h1>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto">
        {/* Shop Info */}
        <div className="p-4 space-y-4">
          <Card className="p-5 shadow-card">
            <div className="flex space-x-4">
              <div className="h-28 w-28 rounded-xl bg-muted flex-shrink-0 overflow-hidden shadow-sm">
                <img src={shop.imageUrl} alt={shop.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <h2 className="text-xl font-bold">{shop.name}</h2>
                  <Badge>{shop.category}</Badge>
                </div>
                <div className="flex items-center text-sm">
                  <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                  <span className="font-medium">{shop.rating}</span>
                  <span className="text-muted-foreground ml-1">({shop.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <span className="text-muted-foreground">{shop.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{shop.operatingHours}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{shop.phone}</span>
              </div>
            </div>

            <Button
              className="w-full mt-4"
              variant="outline"
              onClick={() => navigate(`/chat/${shop.id}`)}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat with Seller
            </Button>
          </Card>

          {/* Products */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Products</h3>
            {products.map((product) => (
              <Card
                key={product.id}
                className="p-4 cursor-pointer card-hover shadow-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="flex space-x-4">
                  <div className="h-24 w-24 rounded-xl bg-muted flex-shrink-0 overflow-hidden shadow-sm">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-base">{product.name}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{product.description}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xl font-bold text-primary">₹{product.price}</span>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(product);
                        }}
                        className="shadow-sm"
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Reviews */}
          {reviews.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Reviews</h3>
              {reviews.map((review) => (
                <Card key={review.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{review.buyerName}</span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                      <span className="font-medium">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.comment}</p>
                  <p className="text-xs text-muted-foreground mt-2">{review.date}</p>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
