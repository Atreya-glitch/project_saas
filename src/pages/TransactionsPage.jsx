import PlaceholderView from '../components/PlaceholderView.jsx';
import { placeholderPagesContent } from '../data/mockData.js';

export default function TransactionsPage() {
  const content = placeholderPagesContent.transactions;

  return (
    <PlaceholderView
      title={content.title}
      subtitle={content.subtitle}
      highlights={content.highlights}
      ctaLabel={content.ctaLabel}
      ctaPath={content.ctaPath}
    />
  );
}
