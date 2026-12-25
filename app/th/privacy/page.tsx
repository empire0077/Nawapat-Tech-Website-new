import { PrivacyPage } from '@/components/PrivacyPage';
import { privacyMetadata } from '@/lib/seo';

export const metadata = privacyMetadata('th');

export default function Page() {
  return <PrivacyPage lang="th" />;
}
