import { lazy, Suspense } from 'react';

const HeroSection = lazy(() => import('./home/HeroSection'));
const CakeSection = lazy(() => import('./home/CakeSection'));
const ExploreSection = lazy(() => import('./home/ExploreSection'));

function SectionFallback() {
  return (
    <div className="w-full py-24 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#00D4FF] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#040B14] min-h-[100dvh]">
      <Suspense fallback={<SectionFallback />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CakeSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ExploreSection />
      </Suspense>
    </div>
  );
}
