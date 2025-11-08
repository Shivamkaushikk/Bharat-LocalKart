import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getShopById } from '@/lib/mockData';
import { storage } from '@/lib/storage';
import { toast } from 'sonner';

export default function Review() {
  const { shopId, orderId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const shop = getShopById(shopId || '');
  const currentUser = storage.getCurrentUser();

  const handleSubmit = () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    const review = {
      id: 'rev_' + Date.now(),
      shopId: shopId || '',
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    };

    storage.addReview(review);
    toast.success('Review submitted! Thank you 🌟');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Leave a Review</h1>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-6">
        {/* Shop Info */}
        <Card className="p-4">
          <h2 className="font-semibold text-lg mb-1">{shop?.name}</h2>
          <p className="text-sm text-muted-foreground">{shop?.address}</p>
        </Card>

        {/* Rating */}
        <Card className="p-6">
          <h3 className="font-semibold text-center mb-4">How was your experience?</h3>
          <div className="flex justify-center space-x-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`h-10 w-10 ${
                    star <= rating
                      ? 'fill-primary text-primary'
                      : 'text-muted stroke-muted-foreground'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground">
            {rating === 0 && 'Tap to rate'}
            {rating === 1 && 'Poor'}
            {rating === 2 && 'Fair'}
            {rating === 3 && 'Good'}
            {rating === 4 && 'Very Good'}
            {rating === 5 && 'Excellent'}
          </p>
        </Card>

        {/* Comment */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Share your experience (optional)</h3>
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us about the quality, service, and overall experience..."
            className="min-h-32"
          />
        </Card>

        {/* Submit */}
        <Button onClick={handleSubmit} className="w-full h-12 text-base font-semibold">
          Submit Review
        </Button>
      </div>
    </div>
  );
}
