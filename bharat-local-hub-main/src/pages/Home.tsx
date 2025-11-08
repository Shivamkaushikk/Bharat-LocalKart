import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, List, Star, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BottomNav from '@/components/BottomNav';
import { mockShops, mockProducts } from '@/lib/mockData';
import { storage } from '@/lib/storage';

export default function Home() {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [shops, setShops] = useState(mockShops);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation] = useState({ lat: 28.694, lng: 77.149 });
  const navigate = useNavigate();
  const currentUser = storage.getCurrentUser();

  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const filteredShops = shops.filter(shop =>
    shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shop.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).map(shop => ({
    ...shop,
    distance: calculateDistance(userLocation.lat, userLocation.lng, shop.lat, shop.lng)
  })).sort((a, b) => a.distance - b.distance);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-gradient-hero text-white p-4 shadow-lg">
        <div className="max-w-screen-sm mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">LocalKart</h1>
              <p className="text-sm opacity-90">Buy Local, Build Bharat</p>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-2">
              <Navigation className="h-4 w-4" />
              <span className="text-sm font-medium">Model Town, Delhi</span>
            </div>
          </div>
          
          <Input
            type="search"
            placeholder="Search shops or products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white text-foreground border-0 h-12"
          />
        </div>
      </header>

      {/* View Toggle */}
      <div className="max-w-screen-sm mx-auto p-4">
        <div className="flex space-x-2 bg-muted rounded-lg p-1">
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('list')}
            className="flex-1"
          >
            <List className="h-4 w-4 mr-2" />
            List
          </Button>
          <Button
            variant={viewMode === 'map' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('map')}
            className="flex-1"
          >
            <MapPin className="h-4 w-4 mr-2" />
            Map
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-screen-sm mx-auto px-4">
        {viewMode === 'map' ? (
          <Card className="h-96 flex items-center justify-center bg-muted">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 mx-auto text-primary" />
              <p className="text-muted-foreground">Map view - Showing nearby shops</p>
              <p className="text-sm text-muted-foreground">
                {filteredShops.length} shops within 2km
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Nearby Shops ({filteredShops.length})
              </h2>
            </div>

            {filteredShops.map((shop) => (
              <Card
                key={shop.id}
                className="p-4 cursor-pointer card-hover shadow-card"
                onClick={() => navigate(`/shop/${shop.id}`)}
              >
                <div className="flex space-x-4">
                  <div className="h-24 w-24 rounded-xl bg-muted flex-shrink-0 overflow-hidden shadow-sm">
                    <img src={shop.imageUrl} alt={shop.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground truncate text-lg">{shop.name}</h3>
                    <Badge className="mt-1">{shop.category}</Badge>
                    <div className="flex items-center space-x-3 mt-3">
                      <div className="flex items-center bg-primary/10 px-2 py-1 rounded-md">
                        <Star className="h-4 w-4 fill-primary text-primary mr-1" />
                        <span className="text-sm font-bold text-primary">{shop.rating}</span>
                        <span className="text-xs text-muted-foreground ml-1">
                          ({shop.reviewCount})
                        </span>
                      </div>
                      <Badge variant="secondary" className="text-xs font-medium">
                        📍 {shop.distance.toFixed(1)} km
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNav role="buyer" />
    </div>
  );
}
