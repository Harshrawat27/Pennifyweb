import ToolsHubPage, { toolsHubMetadata } from '@/components/tools/ToolsHubPage';

export const dynamic = 'force-static';

export const metadata = toolsHubMetadata('fr');

export default function Page() {
  return <ToolsHubPage lang='fr' />;
}
