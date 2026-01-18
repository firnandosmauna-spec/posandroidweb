import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Eye, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import TransactionDetails from '@/components/admin/TransactionDetails';

interface Transaction {
  id: string;
  cashier_id: string;
  total_amount: number;
  payment_method: string;
  amount_tendered: number | null;
  change_amount: number | null;
  status: string;
  created_at: string;
  users: {
    email: string;
  };
}

export default function SalesHistory() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [dateFilter, setDateFilter] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();

    const channel = supabase
      .channel('transactions-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'transactions' }, () => {
        loadTransactions();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    filterTransactions();
  }, [dateFilter, transactions]);

  async function loadTransactions() {
    const { data, error } = await supabase
      .from('transactions')
      .select('*, users(email)')
      .order('created_at', { ascending: false })
      .limit(100);

    if (data && !error) {
      setTransactions(data);
    }
    setLoading(false);
  }

  function filterTransactions() {
    let filtered = transactions;

    if (dateFilter) {
      const filterDate = new Date(dateFilter);
      filterDate.setHours(0, 0, 0, 0);
      const nextDay = new Date(filterDate);
      nextDay.setDate(nextDay.getDate() + 1);

      filtered = filtered.filter((t) => {
        const transDate = new Date(t.created_at);
        return transDate >= filterDate && transDate < nextDay;
      });
    }

    setFilteredTransactions(filtered);
  }

  return (
    <div className="p-12">
      <div className="mb-12">
        <h1 className="font-syne text-5xl font-extrabold text-white mb-2">
          Sales History
        </h1>
        <p className="text-[#8b92a8] font-manrope text-lg">
          {filteredTransactions.length} transactions
        </p>
      </div>

      <Card className="p-6 bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] mb-8">
        <div className="flex gap-4 items-center">
          <Calendar className="h-5 w-5 text-[#8b92a8]" />
          <Input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="max-w-xs bg-[#1a1d24] border-[#4a4f5c] text-white font-mono"
          />
          {dateFilter && (
            <Button
              onClick={() => setDateFilter('')}
              variant="ghost"
              className="text-[#8b92a8] hover:text-white font-grotesk"
            >
              Clear Filter
            </Button>
          )}
        </div>
      </Card>

      <Card className="bg-[#2d3139]/50 backdrop-blur-xl border-[#4a4f5c] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#1a1d24] border-b border-[#4a4f5c]">
              <tr>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Date & Time
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Cashier
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Payment Method
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Total
                </th>
                <th className="px-6 py-4 text-left font-mono text-sm text-[#8b92a8] font-medium">
                  Status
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
                    Loading transactions...
                  </td>
                </tr>
              ) : filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#8b92a8] font-manrope">
                    No transactions found
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-[#4a4f5c] hover:bg-[#1a1d24]/50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-white text-sm">
                      {format(new Date(transaction.created_at), 'MMM dd, yyyy HH:mm')}
                    </td>
                    <td className="px-6 py-4 font-manrope text-[#8b92a8]">
                      {transaction.users?.email || 'Unknown'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-manrope bg-[#00d9ff]/10 text-[#00d9ff]">
                        {transaction.payment_method}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-[#00ff88] font-bold text-lg">
                      ${transaction.total_amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-mono font-semibold bg-[#00ff88]/10 text-[#00ff88]">
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        onClick={() => setSelectedTransaction(transaction.id)}
                        variant="ghost"
                        size="sm"
                        className="text-[#00d9ff] hover:bg-[#00d9ff]/10"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedTransaction && (
        <TransactionDetails
          transactionId={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}
    </div>
  );
}
