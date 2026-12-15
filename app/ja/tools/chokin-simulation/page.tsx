import SavingsPage, { savingsMetadata } from '@/components/tools/SavingsPage';

export const dynamic = 'force-static';

export const metadata = savingsMetadata('ja');

export default function Page() {
  return <SavingsPage lang='ja' />;
}
