import DataNotice from '@/components/DataNotice/DataNotice.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');
  return (
    <DataNotice
      title="This page ended up on the cutting room floor."
      action={{ label: 'Back to the start', to: '/' }}
    />
  );
}
