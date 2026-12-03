import SummaryCard from './SummaryCard.jsx';
import TransactionTable from './TransactionTable.jsx';
import { summaryCardsData, transactionsData } from '../data/mockData.js';

export default function DashboardWorkspace() {
  return (
    <div className="space-y-6">
      <section aria-label="Key metrics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {summaryCardsData.map((card) => (
            <SummaryCard
              key={card.id}
              title={card.title}
              value={card.value}
              changePercent={card.changePercent}
              isPositive={card.isPositive}
              periodLabel={card.periodLabel}
              iconKey={card.iconKey}
            />
          ))}
        </div>
      </section>

      <TransactionTable transactions={transactionsData} />
    </div>
  );
}
