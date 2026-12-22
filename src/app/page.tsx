import { ViewTransition } from 'react';
import KovaShowcase from '@/components/KovaShowcase';

export default function Home() {
  return (
    <ViewTransition
      enter={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none',
      }}
      exit={{
        'nav-forward': 'nav-forward',
        'nav-back': 'nav-back',
        default: 'none',
      }}
      default="none"
    >
      <KovaShowcase />
    </ViewTransition>
  );
}
