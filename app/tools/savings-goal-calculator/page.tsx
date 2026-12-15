import SavingsPage, { savingsMetadata } from '@/components/tools/SavingsPage';

export const dynamic = 'force-static';

export const metadata = savingsMetadata('en');

export default function Page() {
  return <SavingsPage lang='en' />;
}
