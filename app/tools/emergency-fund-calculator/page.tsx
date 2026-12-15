import EmergencyFundPage, { emergencyFundMetadata } from '@/components/tools/EmergencyFundPage';

export const dynamic = 'force-static';

export const metadata = emergencyFundMetadata('en');

export default function Page() {
  return <EmergencyFundPage lang='en' />;
}
