import { ArchitectPage } from '@/components/ArchitectPage';
import { architectMetadata } from '@/lib/seo';

export const metadata = architectMetadata('th');

export default function Page() {
  return <ArchitectPage />;
}
