import '../styles/globals.css';
import "react-toastify/dist/ReactToastify.css";
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from "@vercel/analytics/react";
import BottomNav from '@/components/bottom-nav';
import MaxWidthWrapper from '@/components/max-width-wrapper'; 
import SideNav from '@/components/side-nav';

const inter = Inter({ subsets: ['latin'] });

// ============================================================================
// SEO METADATA CONFIGURATION
// ============================================================================
// Enhanced metadata for better search engine visibility and social sharing
// ============================================================================

export const metadata: Metadata = {
  // Primary SEO Title - optimized for search engines
  title: {
    default: 'AgriForce - Dairy Farm Recruitment Ireland | Permanent Farm Staff',
    template: '%s | AgriForce Ireland'
  },
  
  // Meta Description - appears in Google search results (150-160 characters)
  description: 'AgriForce connects Irish dairy farmers with skilled permanent farm workers nationwide. Specialised recruitment solutions for dairy farming professionals across Ireland.',
  
  // Keywords for search context
  keywords: [
    'dairy farm recruitment Ireland',
    'farm workers Ireland',
    'dairy farm jobs Ireland',
    'agricultural recruitment Ireland',
    'permanent farm staff Ireland',
    'dairy farming jobs',
    'farm staffing Ireland',
    'agricultural workers Ireland'
  ],
  
  // Site metadata
  authors: [{ name: 'AgriForce' }],
  creator: 'AgriForce',
  publisher: 'AgriForce',
  
  // Favicon
  icons: '/favicon.ico',
  
  // Canonical URL - prevents duplicate content issues
  metadataBase: new URL('https://www.agriforce.io'),
  alternates: {
    canonical: '/'
  },
  
  // ============================================================================
  // OPEN GRAPH METADATA (Facebook, LinkedIn, WhatsApp)
  // ============================================================================
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    url: 'https://www.agriforce.io',
    siteName: 'AgriForce',
    title: 'AgriForce - Dairy Farm Recruitment Specialists in Ireland',
    description: 'Connecting Irish dairy farmers with skilled permanent farm workers nationwide. Specialised recruitment solutions for the dairy farming industry.',
    images: [
      {
        url: '/og-image.jpg', // TODO: Create 1200x630px image
        width: 1200,
        height: 630,
        alt: 'AgriForce - Irish Dairy Farm Recruitment Specialists'
      }
    ]
  },
  
  // ============================================================================
  // TWITTER CARD METADATA
  // ============================================================================
  twitter: {
    card: 'summary_large_image',
    title: 'AgriForce - Dairy Farm Recruitment Ireland',
    description: 'Connecting Irish dairy farmers with skilled permanent farm workers nationwide.',
    images: ['/twitter-image.jpg'], // TODO: Create 1200x600px image
  },
  
  // ============================================================================
  // ROBOTS DIRECTIVES
  // ============================================================================
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // ============================================================================
  // VERIFICATION TAGS (Add after setting up in platforms)
  // ============================================================================
  // verification: {
  //   google: 'your-google-site-verification-code',
  //   bing: 'your-bing-verification-code',
  // },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IE">
      {/* 
        =====================================================================
        STRUCTURED DATA (JSON-LD Schema Markup)
        =====================================================================
        Helps search engines understand your business information
        =====================================================================
      */}
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://www.agriforce.io',
              name: 'AgriForce',
              description: 'Dairy farm recruitment specialists connecting Irish farmers with skilled permanent farm workers',
              url: 'https://www.agriforce.io',
              logo: 'https://www.agriforce.io/logo.jpg',
              image: 'https://www.agriforce.io/og-image.jpg',
              
              // Business category
              '@type': ['LocalBusiness', 'EmploymentAgency'],
              
              // Service area - Ireland nationwide
              areaServed: {
                '@type': 'Country',
                name: 'Ireland'
              },
              
              // Services offered
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Recruitment Services',
                itemListElement: [
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Dairy Farm Worker Recruitment',
                      description: 'Connecting dairy farmers with skilled permanent farm workers'
                    }
                  },
                  {
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: 'Agricultural Staffing Solutions',
                      description: 'Specialised recruitment for the dairy farming industry'
                    }
                  }
                ]
              },
              
              // Industry specification
              industry: 'Agricultural Recruitment',
              
              // Social media profiles (TODO: Add your actual links)
              sameAs: [
                'https://www.instagram.com/agriforce', // TODO: Update with actual URL
                // Add other social profiles here
              ],
              
              // Contact information (TODO: Add your actual contact details)
              // contactPoint: {
              //   '@type': 'ContactPoint',
              //   telephone: '+353-XX-XXX-XXXX',
              //   contactType: 'customer service',
              //   areaServed: 'IE',
              //   availableLanguage: 'English'
              // }
            }),
          }}
        />
      </head>
      <body className={inter.className}>
        <MaxWidthWrapper>
          <div className="flex">
            <SideNav />
            <main className="flex-1">{children}</main>
          </div>
        </MaxWidthWrapper>
        <BottomNav />
        <Analytics /> {/* Vercel Analytics */}
      </body>
    </html>
  );
}




// import '../styles/globals.css';
// import "react-toastify/dist/ReactToastify.css";

// import type { Metadata } from 'next';
// import { Inter } from 'next/font/google';
// import { Analytics } from "@vercel/analytics/react";

// import BottomNav from '@/components/bottom-nav';
// import MaxWidthWrapper from '@/components/max-width-wrapper'; 
// import SideNav from '@/components/side-nav';

// const inter = Inter({ subsets: ['latin'] });

// export const metadata: Metadata = {
//   title: 'AgriForce',
//   description: 'Generated to build the Agriculture Community',
//   icons: '/favicon.ico',
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <MaxWidthWrapper>
//           <div className="flex">
//             <SideNav />
//             <main className="flex-1">{children}</main>
//           </div>
//         </MaxWidthWrapper>
//         <BottomNav />
//         <Analytics /> {/* <-- This enables Vercel Analytics */}
//       </body>
//     </html>
//   );
// }
