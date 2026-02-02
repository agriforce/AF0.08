import HomeFeed from '@/components/home/home-feed';
import type { Metadata } from 'next';

// ============================================================================
// PAGE-LEVEL SEO METADATA
// ============================================================================
// This overrides the default metadata from layout.tsx for the homepage
// ============================================================================

export const metadata: Metadata = {
  title: 'AgriForce - Dairy Farm Recruitment Ireland | Permanent Farm Staff',
  description: 'AgriForce connects Irish dairy farmers with skilled permanent farm workers nationwide. Specialised recruitment solutions for dairy farming professionals across Ireland.',
  openGraph: {
    title: 'AgriForce - Ireland\'s Leading Dairy Farm Recruitment Specialists',
    description: 'Connecting dedicated Irish dairy farmers with skilled permanent farm workers nationwide',
    url: 'https://www.agriforce.io',
    type: 'website',
  },
};

// ============================================================================
// HOMEPAGE COMPONENT
// ============================================================================
// Note: The actual visible content is in HomeFeed component
// For better SEO, consider adding more text content directly on this page
// or ensure the HomeFeed/Profile components contain rich, keyword-optimized text
// ============================================================================

export default function Home() {
  return (
    <>
      {/* 
        SEO Enhancement: Hidden H1 for search engines
        This provides semantic structure even though main content is in HomeFeed
        You can make this visible by removing 'sr-only' class if desired
      */}
      <h1 className="sr-only">
        AgriForce - Dairy Farm Recruitment Ireland
      </h1>
      
      {/* Main content wrapper - preserving your existing structure */}
      <div className="flex flex-col pt-4 sm:ml-[120px] md:ml-[250px] sm:border-r sm:border-zinc-700 pb-20 h-full">
        <HomeFeed />
      </div>
    </>
  );
}


// import HomeFeed from '@/components/home/home-feed';

// export default function Home() {
//   return (
//     <div className="flex flex-col pt-4 sm:ml-[120px] md:ml-[250px] sm:border-r sm:border-zinc-700 pb-20 h-full">
//       <HomeFeed />
//     </div>
//   );
// }
