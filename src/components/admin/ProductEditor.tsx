import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface Product {
  id?: string;
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
  category: string;
  image_url?: string;
  barcode?: string;
  low_stock_threshold: number;
}

interface ProductEditorProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductEditor({ product, onClose }: ProductEditorProps) {
  const [formData, setFormData] = useState<Product>({
    name: '',
    sku: '',
    price: 0,
    stock_quantity: 0,
    category: '',
    image_url: '',
    barcode: '',
    low_stock_threshold: 10,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (product?.id) {
        const { error } = await supabase
          .from('products')
          .update(formData)
          .eq('id', product.id);

        if (error) throw error;
        toast.success('Product updated successfully');
      } else {
        const { error } = await supabase.from('products').insert([formData]);

        if (error) throw error;
        toast.success('Product created successfully');
      }

      onClose();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-[#2d3139] border-[#4a4f5c] text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-syne text-2xl font-bold">
            {product ? 'Edit Product' : 'New Product'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-manrope text-white">Product Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="font-manrope text-white">SKU *</Label>
              <Input
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-manrope text-white">Price *</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="font-manrope text-white">Stock Quantity *</Label>
              <Input
                type="number"
                value={formData.stock_quantity}
                onChange={(e) =>
                  setFormData({ ...formData, stock_quantity: parseInt(e.target.value) })
                }
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-manrope text-white">Category *</Label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="font-manrope text-white">Low Stock Threshold</Label>
              <Input
                type="number"
                value={formData.low_stock_threshold}
                onChange={(e) =>
                  setFormData({ ...formData, low_stock_threshold: parseInt(e.target.value) })
                }
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-manrope text-white">Barcode</Label>
            <Input
              value={formData.barcode || ''}
              onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
              className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label className="font-manrope text-white">Image URL</Label>
            <Input
              value={formData.image_url || ''}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              onClick={onClose}
              variant="ghost"
              className="text-[#8b92a8] hover:text-white font-grotesk"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-[#00d9ff] hover:bg-[#00b8d4] text-black font-grotesk font-bold"
            >
              {loading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
