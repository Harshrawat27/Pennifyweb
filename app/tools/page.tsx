import ToolsHubPage, { toolsHubMetadata } from '@/components/tools/ToolsHubPage';

export const dynamic = 'force-static';

export const metadata = toolsHubMetadata('en');

export default function Page() {
  return <ToolsHubPage lang='en' />;
}
