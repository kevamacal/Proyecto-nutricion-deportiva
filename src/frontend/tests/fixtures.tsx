import { useState } from 'react';
import { AuthProvider } from '../src/context/AuthContext';
import { AuthScreen } from '../src/components/Auth/AuthScreen';
import { ProfileWizard } from '../src/components/Flow/ProfileWizard';
import { TargetsConfirmation } from '../src/components/Flow/TargetsConfirmation';
import { DashboardOverview } from '../src/components/Dashboard/DashboardOverview';

export const targets = {
  user_id: '00000000-0000-4000-8000-000000000001',
  bmr_kcal: 1700, base_tdee_kcal: 2300, calories_target_kcal: 2500,
  protein_target_g: 150, carbs_target_g: 300, fat_target_g: 70,
};

export function Screen({ screen }: { screen: string }) {
  const [action, setAction] = useState('');
  const act = (value: string) => () => setAction(value);
  let content;
  if (screen === 'auth') content = <AuthScreen />;
  else if (screen === 'profile') content = <ProfileWizard onComplete={async () => { throw new Error('Simulated network failure'); }} />;
  else if (screen === 'targets') content = <TargetsConfirmation targets={targets} onConfirm={act('confirmed')} />;
  else content = <DashboardOverview
    dayState={screen === 'empty' ? 'ACTIVE_NO_LOGS_TODAY' : 'ACTIVE_IN_PROGRESS'}
    dailyTargets={{ calories_kcal: 2500, protein_g: 150, carbohydrates_g: 300, fat_g: 70 }}
    consumed={{ calories_kcal: 500, protein_g: 30, carbohydrates_g: 60, fat_g: 10 }}
    remainingBalance={{ remaining_calories_kcal: 2000, remaining_protein_g: 120, remaining_carbs_g: 240, remaining_fat_g: 60 }}
    hydrationDemandMl={2500} pantryItems={[]} loggedActivities={[]}
    onOpenMeal={act('meal')} onOpenWorkoutModal={act('workout')}
    onNavigateTab={act('pantry')} onSendChatQuery={act('chat')}
    onEditActivity={act('edit')} onDeleteActivity={async () => {}} />;
  return <AuthProvider>{content}<output aria-label="Test action">{action}</output></AuthProvider>;
}
