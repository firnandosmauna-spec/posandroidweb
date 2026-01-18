import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card } from '@/components/ui/card';
import { DollarSign, ShoppingCart, Package, TrendingUp, AlertTriangle } from 'lucide-react';

interface DashboardMetrics {
  dailyRevenue: number;
  transactionCount: number;
  lowStockCount: number;
  topProducts: Array<{ name: string; count: number }>;
}

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    dailyRevenue: 0,
    transactionCount: 0,
    lowStockCount: 0,
    topProducts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMetrics();
    
    const transactionsChannel = supabase
      .channel('transactions-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transactions' }, () => {
        loadMetrics();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(transactionsChannel);
    };
  }, []);

  async function loadMetrics() {
    setLoading(true);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const { data: transactions } = await supabase
      .from('transactions')
      .select('total_amount')
      .gte('created_at', today.toISOString())
      .eq('status', 'completed');

    const dailyRevenue = transactions?.reduce((sum, t) => sum + Number(t.total_amount), 0) || 0;
    const transactionCount = transactions?.length || 0;

    const { data: lowStock } = await supabase
      .from('products')
      .select('id')
      .lt('stock_quantity', supabase.rpc('low_stock_threshold'));

    const lowStockCount = lowStock?.length || 0;

    const { data: topProductsData } = await supabase
      .from('transaction_items')
      .select('product_name, quantity')
      .gte('created_at', today.toISOString())
      .order('quantity', { ascending: false })
      .limit(5);

    const productMap = new Map<string, number>();
    topProductsData?.forEach(item => {
      const current = productMap.get(item.product_name) || 0;
      productMap.set(item.product_name, current + item.quantity);
    });

    const topProducts = Array.from(productMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setMetrics({
      dailyRevenue,
      transactionCount,
      lowStockCount,
      topProducts,
    });
    
    setLoading(false);
  }

  const metricCards = [
    {
      title: 'Daily Revenue',
      value: `$${metrics.dailyRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: '#00ff88',
    },
    {
      title: 'Transactions',
      value: metrics.transactionCount,
      icon: ShoppingCart,
      color: '#00d9ff',
    },
    {
      title: 'Low Stock Items',
      value: metrics.lowStockCount,
      icon: AlertTriangle,
      color: '#ffb800',
    },
  ];

  return (
    <div className="p-12">
      <div className="mb-12">
        <h1 className="font-syne text-5xl font-extrabold text-white mb-2">
          Dashboard
        </h1>
        <p className="text-[#8b92a8] font-manrope text-lg">
          Real-time overview of your POS system
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-12">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.title}
              className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] hover:border-[#00d9ff]/50 transition-all duration-200 hover:shadow-lg hover:shadow-[#00d9ff]/10 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#8b92a8] font-mono text-sm mb-2">
                    {card.title}
                  </p>
                  <h3 className="font-syne text-4xl font-extrabold text-white">
                    {card.value}
                  </h3>
                </div>
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: `${card.color}15` }}
                >
                  <Icon style={{ color: card.color }} className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-8 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="h-6 w-6 text-[#00d9ff]" />
          <h2 className="font-syne text-2xl font-bold text-white">
            Top Products Today
          </h2>
        </div>

        {loading ? (
          <p className="text-[#8b92a8] font-manrope">Loading...</p>
        ) : metrics.topProducts.length === 0 ? (
          <p className="text-[#8b92a8] font-manrope">No sales data for today</p>
        ) : (
          <div className="space-y-4">
            {metrics.topProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center justify-between p-4 bg-[#1a1d24] rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#00d9ff]/10 flex items-center justify-center">
                    <span className="font-syne text-[#00d9ff] font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <span className="font-grotesk text-white text-lg">
                    {product.name}
                  </span>
                </div>
                <span className="font-mono text-[#00ff88] text-xl font-bold">
                  {product.count} sold
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
