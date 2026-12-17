import { setRequestLocale } from 'next-intl/server';
import { HomePage } from '@/modules/marketing';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return <HomePage />;
}