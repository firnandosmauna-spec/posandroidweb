import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { Receipt } from 'lucide-react';

interface TransactionItem {
  id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  subtotal: number;
}

interface Transaction {
  id: string;
  total_amount: number;
  payment_method: string;
  amount_tendered: number | null;
  change_amount: number | null;
  created_at: string;
  users: {
    email: string;
    full_name: string | null;
  };
}

interface TransactionDetailsProps {
  transactionId: string;
  onClose: () => void;
}

export default function TransactionDetails({ transactionId, onClose }: TransactionDetailsProps) {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [items, setItems] = useState<TransactionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactionDetails();
  }, [transactionId]);

  async function loadTransactionDetails() {
    const { data: transData } = await supabase
      .from('transactions')
      .select('*, users(email, full_name)')
      .eq('id', transactionId)
      .single();

    const { data: itemsData } = await supabase
      .from('transaction_items')
      .select('*')
      .eq('transaction_id', transactionId);

    if (transData) setTransaction(transData);
    if (itemsData) setItems(itemsData);
    setLoading(false);
  }

  if (loading || !transaction) {
    return null;
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-[#2d3139] border-[#4a4f5c] text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-syne text-2xl font-bold flex items-center gap-3">
            <Receipt className="h-6 w-6 text-[#00d9ff]" />
            Receipt Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 p-4 bg-[#1a1d24] rounded-lg">
            <div>
              <p className="text-[#8b92a8] text-sm font-mono mb-1">Date & Time</p>
              <p className="text-white font-mono">
                {format(new Date(transaction.created_at), 'MMM dd, yyyy HH:mm:ss')}
              </p>
            </div>
            <div>
              <p className="text-[#8b92a8] text-sm font-mono mb-1">Cashier</p>
              <p className="text-white font-manrope">
                {transaction.users?.full_name || transaction.users?.email || 'Unknown'}
              </p>
            </div>
            <div>
              <p className="text-[#8b92a8] text-sm font-mono mb-1">Payment Method</p>
              <p className="text-white font-manrope capitalize">{transaction.payment_method}</p>
            </div>
            <div>
              <p className="text-[#8b92a8] text-sm font-mono mb-1">Transaction ID</p>
              <p className="text-white font-mono text-xs">{transaction.id}</p>
            </div>
          </div>

          <div>
            <h3 className="font-syne text-lg font-bold text-white mb-4">Items</h3>
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 bg-[#1a1d24] rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-white font-grotesk">{item.product_name}</p>
                    <p className="text-[#8b92a8] text-sm font-mono">
                      ${item.product_price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-[#00ff88] font-mono font-bold text-lg">
                    ${item.subtotal.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#4a4f5c] pt-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[#8b92a8] font-mono">Subtotal</span>
              <span className="text-white font-mono text-lg">
                ${transaction.total_amount.toFixed(2)}
              </span>
            </div>
            {transaction.amount_tendered !== null && (
              <>
                <div className="flex justify-between items-center">
                  <span className="text-[#8b92a8] font-mono">Amount Tendered</span>
                  <span className="text-white font-mono text-lg">
                    ${transaction.amount_tendered.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#8b92a8] font-mono">Change</span>
                  <span className="text-white font-mono text-lg">
                    ${(transaction.change_amount || 0).toFixed(2)}
                  </span>
                </div>
              </>
            )}
            <div className="flex justify-between items-center pt-3 border-t border-[#4a4f5c]">
              <span className="text-white font-syne text-xl font-bold">Total</span>
              <span className="text-[#00ff88] font-mono text-2xl font-bold">
                ${transaction.total_amount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
