import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BottomNav from '@/components/BottomNav';
import { mockProducts } from '@/lib/mockData';

export default function Search() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-white p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto space-y-4">
          <h1 className="text-2xl font-bold">Search Products</h1>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white text-foreground border-0 h-12"
            />
          </div>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        {searchQuery === '' ? (
          <div className="text-center py-12">
            <SearchIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Start typing to search products</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Found {filteredProducts.length} product(s)
            </p>
            {filteredProducts.map((product) => (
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
                    <h3 className="font-bold text-base">{product.name}</h3>
                    <Badge className="mt-1">{product.category}</Badge>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                      {product.shopName}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xl font-bold text-primary">₹{product.price}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        Stock: {product.stock}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}
      </div>

      <BottomNav role="buyer" />
    </div>
  );
}
