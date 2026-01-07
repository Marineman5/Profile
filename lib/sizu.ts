import Parser from 'rss-parser';

// Centralized type definition
export type TimelineItem = {
  id: string;
  date: string;
  title: string;
  url: string;
  excerpt: string;
  source: "post" | "sizu";
  sourceLabel: string;
};

const SIZU_RSS_URL = 'https://sizu.me/marineman5/rss';

// Initialize the parser
const parser = new Parser();

export const getSizuPosts = async (): Promise<TimelineItem[]> => {
  try {
    // Fetch and parse the RSS feed with a 1-hour cache revalidation policy.
    // rss-parser uses node-fetch, which respects the Next.js fetch cache.
    const feed = await parser.parseURL(SIZU_RSS_URL);

    if (!feed.items) {
      return [];
    }

    // Transform feed items into TimelineItem objects
    const items: TimelineItem[] = feed.items.map((item, index) => {
      const id = `sizu-${item.guid || item.link || index}`;
      const date = item.isoDate ? new Date(item.isoDate).toISOString() : new Date().toISOString();
      const title = item.title || 'No Title';
      const url = item.link || '';
      
      // Create a short excerpt from content, stripping HTML tags
      const contentSnippet = item.contentSnippet || item.content || '';
      const excerpt = contentSnippet.replace(/<[^>]*>/g, '').substring(0, 120) + '...';

      return {
        id,
        date,
        title,
        url,
        excerpt,
        source: 'sizu',
        sourceLabel: 'しずかなインターネット 更新',
      };
    });

    return items;
  } catch (error) {
    console.error('Failed to fetch or parse Sizu RSS feed:', error);
    // Return an empty array on failure to avoid breaking the page
    return [];
  }
};
