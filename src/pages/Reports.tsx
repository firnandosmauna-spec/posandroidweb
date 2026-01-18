import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

export default function Reports() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState({
    totalRevenue: 0,
    totalTransactions: 0,
    averageTransaction: 0,
    topCategories: [] as Array<{ category: string; revenue: number }>,
  });

  useEffect(() => {
    const today = new Date();
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    setStartDate(lastWeek.toISOString().split('T')[0]);
    setEndDate(today.toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      loadReportData();
    }
  }, [startDate, endDate]);

  async function loadReportData() {
    const { data: transactions } = await supabase
      .from('transactions')
      .select('total_amount')
      .gte('created_at', startDate)
      .lte('created_at', endDate)
      .eq('status', 'completed');

    const totalRevenue = transactions?.reduce((sum, t) => sum + Number(t.total_amount), 0) || 0;
    const totalTransactions = transactions?.length || 0;
    const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

    setReportData({
      totalRevenue,
      totalTransactions,
      averageTransaction,
      topCategories: [],
    });
  }

  return (
    <div className="p-12">
      <div className="mb-12">
        <h1 className="font-syne text-5xl font-extrabold text-white mb-2">
          Reports & Analytics
        </h1>
        <p className="text-[#8b92a8] font-manrope text-lg">
          Sales insights and performance metrics
        </p>
      </div>

      <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] mb-8">
        <div className="flex gap-6 items-center">
          <Calendar className="h-5 w-5 text-[#8b92a8]" />
          <div className="flex gap-4 flex-1">
            <div className="space-y-2">
              <Label className="text-white font-manrope">Start Date</Label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white font-manrope">End Date</Label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-6 mb-12">
        <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[#8b92a8] font-mono text-sm mb-2">Total Revenue</p>
              <h3 className="font-syne text-4xl font-extrabold text-white">
                ${reportData.totalRevenue.toFixed(2)}
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-[#00ff88]/10">
              <TrendingUp className="h-6 w-6 text-[#00ff88]" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[#8b92a8] font-mono text-sm mb-2">Total Transactions</p>
              <h3 className="font-syne text-4xl font-extrabold text-white">
                {reportData.totalTransactions}
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-[#00d9ff]/10">
              <BarChart3 className="h-6 w-6 text-[#00d9ff]" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[#8b92a8] font-mono text-sm mb-2">Average Transaction</p>
              <h3 className="font-syne text-4xl font-extrabold text-white">
                ${reportData.averageTransaction.toFixed(2)}
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-[#ffb800]/10">
              <BarChart3 className="h-6 w-6 text-[#ffb800]" />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-8 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c]">
        <h2 className="font-syne text-2xl font-bold text-white mb-6">
          Sales Trends
        </h2>
        <div className="h-64 flex items-center justify-center text-[#8b92a8] font-manrope">
          Chart visualization would go here (requires recharts integration)
        </div>
      </Card>
    </div>
  );
}
