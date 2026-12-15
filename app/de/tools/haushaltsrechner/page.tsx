import BudgetPlannerPage, { budgetPlannerMetadata } from '@/components/tools/BudgetPlannerPage';

export const dynamic = 'force-static';

export const metadata = budgetPlannerMetadata('de');

export default function Page() {
  return <BudgetPlannerPage lang='de' />;
}
