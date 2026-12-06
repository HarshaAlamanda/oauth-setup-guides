import type { Metadata } from 'next';
import MethodologyContent from '@/components/MethodologyContent';

export const metadata: Metadata = {
  title: 'Research methodology',
  description: 'How OAuth integration guides are researched, verified, and labeled plus what the research can and cannot confirm.',
};

export default function MethodologyPage() {
  return <MethodologyContent />;
}
