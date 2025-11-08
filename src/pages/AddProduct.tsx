import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export default function AddProduct() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [aiAssist, setAiAssist] = useState(false);

  const handleAIGenerate = () => {
    // Simulate AI description generation
    const sampleDescriptions = [
      'Premium quality product handcrafted with care. Perfect for daily use and specially selected for our local customers.',
      'Fresh and authentic, sourced from trusted local suppliers. Guaranteed quality and best prices in the neighborhood.',
      'Traditional recipe with modern packaging. Made with love and the finest ingredients available locally.',
    ];
    const randomDesc = sampleDescriptions[Math.floor(Math.random() * sampleDescriptions.length)];
    setDescription(randomDesc);
    toast.success('AI description generated! ✨');
  };

  const handleSubmit = () => {
    if (!name || !category || !price || !stock) {
      toast.error('Please fill all required fields');
      return;
    }

    // In real app, would save to backend
    toast.success('Product added successfully! 🎉');
    navigate('/seller/products');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b border-border shadow-sm">
        <div className="max-w-screen-sm mx-auto flex items-center space-x-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold">Add New Product</h1>
        </div>
      </header>

      <div className="max-w-screen-sm mx-auto p-4 space-y-4 pb-24">
        {/* Product Image */}
        <Card className="p-6">
          <Label>Product Image</Label>
          <div className="mt-2 h-40 rounded-lg border-2 border-dashed border-border flex items-center justify-center bg-muted cursor-pointer hover:bg-muted/80 transition-colors">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Click to upload image</p>
            </div>
          </div>
        </Card>

        {/* Basic Info */}
        <Card className="p-4 space-y-4">
          <div>
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Organic Atta - 5kg"
              className="mt-2"
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <Input
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Grocery, Bakery, etc."
              className="mt-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="250"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="stock">Stock Quantity *</Label>
              <Input
                id="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="10"
                className="mt-2"
              />
            </div>
          </div>
        </Card>

        {/* Description */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="description">Description</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAIGenerate}
              className="h-8"
            >
              <Sparkles className="h-3 w-3 mr-1" />
              AI Generate
            </Button>
          </div>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your product..."
            className="min-h-24"
          />
          <p className="text-xs text-muted-foreground">
            💡 Use AI to generate a compelling product description
          </p>
        </Card>

        {/* Submit */}
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-lg">
          <div className="max-w-screen-sm mx-auto">
            <Button onClick={handleSubmit} className="w-full h-12 text-base font-semibold">
              Add Product
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
