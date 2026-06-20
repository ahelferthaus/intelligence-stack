import { lazy, Suspense } from 'react';

const HeroSection = lazy(() => import('./home/HeroSection'));
const AIIsPhysicalSection = lazy(() => import('./home/AIIsPhysicalSection'));
const StackPreviewSection = lazy(() => import('./home/StackPreviewSection'));
const ByTheNumbersSection = lazy(() => import('./home/ByTheNumbersSection'));
const CompaniesPreviewSection = lazy(() => import('./home/CompaniesPreviewSection'));
const EnergyPreviewSection = lazy(() => import('./home/EnergyPreviewSection'));
const DataCentersPreviewSection = lazy(() => import('./home/DataCentersPreviewSection'));
const InvestmentOpportunitySection = lazy(() => import('./home/InvestmentOpportunitySection'));
const TimelinePreviewSection = lazy(() => import('./home/TimelinePreviewSection'));
const InvestmentThemesSection = lazy(() => import('./home/InvestmentThemesSection'));
const WhyPWRXSection = lazy(() => import('./home/WhyPWRXSection'));
const DownloadsSection = lazy(() => import('./home/DownloadsSection'));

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
        <AIIsPhysicalSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ByTheNumbersSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <StackPreviewSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CompaniesPreviewSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <EnergyPreviewSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <DataCentersPreviewSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <InvestmentOpportunitySection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <TimelinePreviewSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <InvestmentThemesSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <WhyPWRXSection />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <DownloadsSection />
      </Suspense>
    </div>
  );
}
