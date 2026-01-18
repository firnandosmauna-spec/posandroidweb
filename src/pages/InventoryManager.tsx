import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import ProductEditor from '@/components/admin/ProductEditor';

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
  category: string;
  image_url?: string;
  barcode?: string;
  low_stock_threshold: number;
}

export default function InventoryManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();

    const channel = supabase
      .channel('products-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        loadProducts();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, selectedCategory, products]);

  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (data && !error) {
      setProducts(data);
    }
    setLoading(false);
  }

  function filterProducts() {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.barcode?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }

  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))];

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
      toast.error('Failed to delete product');
    } else {
      toast.success('Product deleted successfully');
    }
  }

  function handleEdit(product: Product) {
    setEditingProduct(product);
    setIsEditorOpen(true);
  }

  function handleNew() {
    setEditingProduct(null);
    setIsEditorOpen(true);
  }

  return (
    <div className="p-12">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="font-syne text-5xl font-extrabold text-white mb-2">
            Inventory Manager
          </h1>
          <p className="text-[#8b92a8] font-manrope text-lg">
            {filteredProducts.length} products
          </p>
        </div>
        <Button
          onClick={handleNew}
          className="bg-[#00d9ff] hover:bg-[#00b8d4] text-black font-grotesk font-bold h-12 px-6"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Product
        </Button>
      </div>

      <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] mb-8">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#8b92a8]" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, SKU, or barcode..."
              className="pl-10 bg-[#1a1d24] border-[#4a4f5c] text-white placeholder:text-[#8b92a8] font-mono"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 bg-[#1a1d24] border border-[#4a4f5c] rounded-md text-white font-grotesk focus:border-[#00d9ff] outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card className="bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#1a1d24] border-b border-[#4a4f5c]">
              <tr>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  SKU
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Name
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Category
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Price
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Stock
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#8b92a8] font-manrope">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#8b92a8] font-manrope">
                    No products found
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-[#4a4f5c] hover:bg-[#1a1d24]/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-white text-sm">
                      {product.sku}
                    </td>
                    <td className="px-6 py-4 font-grotesk text-white">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 font-manrope text-[#8b92a8]">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 font-mono text-[#00ff88] font-semibold">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-mono font-semibold ${
                          product.stock_quantity <= product.low_stock_threshold
                            ? 'bg-[#ffb800]/10 text-[#ffb800]'
                            : 'bg-[#00ff88]/10 text-[#00ff88]'
                        }`}
                      >
                        {product.stock_quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleEdit(product)}
                          variant="ghost"
                          size="sm"
                          className="text-[#00d9ff] hover:bg-[#00d9ff]/10"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(product.id)}
                          variant="ghost"
                          size="sm"
                          className="text-[#ff3366] hover:bg-[#ff3366]/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {isEditorOpen && (
        <ProductEditor
          product={editingProduct}
          onClose={() => {
            setIsEditorOpen(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}
