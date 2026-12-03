import { useMemo, useState } from 'react';
import { Search, CheckCircle2, Clock3, AlertCircle } from 'lucide-react';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const statusStyles = {
  Completed: {
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  Pending: {
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: Clock3,
  },
  Failed: {
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: AlertCircle,
  },
};

const filterOptions = ['All', 'Completed', 'Pending', 'Failed'];

export default function TransactionTable({ transactions = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return transactions.filter((txn) => {
      const matchesStatus =
        statusFilter === 'All' || txn.status === statusFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        txn.id.toLowerCase().includes(normalizedQuery) ||
        txn.customer.toLowerCase().includes(normalizedQuery);

      return matchesStatus && matchesQuery;
    });
  }, [transactions, searchQuery, statusFilter]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
  };

  return (
    <section
      className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden"
      aria-labelledby="transactions-heading"
    >
      <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="min-w-0">
          <h2
            id="transactions-heading"
            className="text-base font-semibold text-slate-900"
          >
            Recent Transactions
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            Showing {filteredTransactions.length} of {transactions.length} INR settlements
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search ID or customer"
              aria-label="Search transactions by ID or customer"
              className="w-full sm:w-56 pl-9 pr-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg overflow-x-auto"
            role="group"
            aria-label="Filter transactions by status"
          >
            {filterOptions.map((option) => {
              const isSelected = statusFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setStatusFilter(option)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="h-96 overflow-y-auto overflow-x-auto border-t border-slate-200">
        {filteredTransactions.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-900">
              No matching transactions found
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Adjust your search keyword or status filter to view recorded settlements.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr>
                <th
                  scope="col"
                  className="py-3 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap"
                >
                  Transaction ID
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap"
                >
                  Customer
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-xs font-semibold text-slate-600 text-right whitespace-nowrap"
                >
                  Amount (₹)
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-xs font-semibold text-slate-600 whitespace-nowrap"
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredTransactions.map((txn) => {
                const statusConfig = statusStyles[txn.status] || statusStyles.Pending;
                const StatusIcon = statusConfig.icon;

                return (
                  <tr
                    key={txn.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                      {txn.id}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-slate-900 whitespace-nowrap">
                      {txn.customer}
                    </td>
                    <td className="py-3 px-4 font-mono text-sm font-medium text-slate-900 text-right tabular-nums whitespace-nowrap">
                      {inrFormatter.format(txn.amount)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border ${statusConfig.classes}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{txn.status}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600 tabular-nums whitespace-nowrap">
                      {txn.date}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
