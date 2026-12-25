import { ArchitectPage } from '@/components/ArchitectPage';
import { architectMetadata } from '@/lib/seo';

export const metadata = architectMetadata('en');

export default function Page() {
  return <ArchitectPage />;
}
