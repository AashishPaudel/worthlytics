import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Transaction } from '../lib/database.types';
import { Building2, DollarSign, Calendar, Briefcase } from 'lucide-react';

export default function TransactionExperience() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransactions() {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching transactions:', error);
      } else if (data) {
        setTransactions(data);
      }
      setLoading(false);
    }

    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white" id="transactions">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-900 mb-4">
            Transaction Experience
          </h2>
          <div className="w-24 h-1 bg-slate-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Selected advisory engagements demonstrating expertise across diverse industries and transaction types
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="border border-charcoal-200 hover:border-slate-blue-400 transition-all duration-300 bg-white hover:shadow-lg p-8"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-serif text-2xl font-bold text-charcoal-900 mb-2">
                    {transaction.title}
                  </h3>
                  <p className="text-slate-blue-600 font-medium">{transaction.company}</p>
                </div>
                <div className="bg-slate-blue-50 px-4 py-2 rounded">
                  <span className="text-sm font-semibold text-slate-blue-700">{transaction.year}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-slate-blue-600" />
                  <span className="text-charcoal-700 font-semibold">{transaction.value}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Building2 className="w-4 h-4 text-slate-blue-600" />
                  <span className="text-charcoal-700">{transaction.industry}</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="inline-block bg-charcoal-100 px-3 py-1 rounded text-sm text-charcoal-700 font-medium mb-3">
                  {transaction.type}
                </div>
                <p className="text-charcoal-600 leading-relaxed">{transaction.description}</p>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-charcoal-100">
                <Briefcase className="w-4 h-4 text-slate-blue-600" />
                <span className="text-sm text-slate-blue-700 font-medium">{transaction.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
