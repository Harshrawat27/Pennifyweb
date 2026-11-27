import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OG image',
  description: 'Internal page.',
  alternates: { canonical: '/og' },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
