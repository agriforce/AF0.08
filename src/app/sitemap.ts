import { MetadataRoute } from 'next'

// ============================================================================
// SITEMAP GENERATOR
// ============================================================================
// This creates an XML sitemap that helps search engines discover and index
// all pages on your website. Next.js will automatically serve this at
// /sitemap.xml
// ============================================================================

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.agriforce.io'
  
  // Get current date for lastModified
  const currentDate = new Date()
  
  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0, // Highest priority for homepage
    },
    {
      url: `${baseUrl}/candidate`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9, // High priority for main service pages
    },
    {
      url: `${baseUrl}/client`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9, // High priority for main service pages
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // TODO: Add more pages as you create them:
    // {
    //   url: `${baseUrl}/about`,
    //   lastModified: currentDate,
    //   changeFrequency: 'monthly',
    //   priority: 0.8,
    // },
    // {
    //   url: `${baseUrl}/blog`,
    //   lastModified: currentDate,
    //   changeFrequency: 'daily',
    //   priority: 0.7,
    // },
  ]
}
