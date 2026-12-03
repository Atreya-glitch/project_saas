import PlaceholderView from '../components/PlaceholderView.jsx';
import { placeholderPagesContent } from '../data/mockData.js';

export default function SettingsPage() {
  const content = placeholderPagesContent.settings;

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
