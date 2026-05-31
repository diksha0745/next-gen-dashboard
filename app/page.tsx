import { supabase } from '../supabaseClient';
import BentoGridClient from '../components/BentoGridClient';

export const revalidate = 0;

export default async function DashboardPage() {
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*');

  if (error) {
    console.error('Supabase fetch error:', error);
  }

  return <BentoGridClient courses={courses || []} />;
}