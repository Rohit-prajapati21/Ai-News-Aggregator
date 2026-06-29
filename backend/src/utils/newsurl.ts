export const newsSources = [
  {
    name: 'The Hindu',
    feed: 'https://www.thehindu.com/news/feeder/default.rss',
  },
  {
    name: 'Indian Express',
    feed: 'https://indianexpress.com/feed/',
  },
  {
    name: 'Economic Times',
    feed: 'https://economictimes.indiatimes.com/rssfeedsdefault.cms',
  },
  {
    name: 'NDTV',
    feed: 'https://feeds.feedburner.com/ndtvnews-top-stories',
  },

  {
    name: 'Times of India',
    feed: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms',
  },
] as const

export const newsSourcesCategorize = [
  // THE HINDU

  {
    source: 'The Hindu',
    category: 'National',
    feed: 'https://www.thehindu.com/news/national/feeder/default.rss',
  },
  {
    source: 'The Hindu',
    category: 'International',
    feed: 'https://www.thehindu.com/news/international/feeder/default.rss',
  },
  {
    source: 'The Hindu',
    category: 'Business',
    feed: 'https://www.thehindu.com/business/feeder/default.rss',
  },
  {
    source: 'The Hindu',
    category: 'Technology',
    feed: 'https://www.thehindu.com/sci-tech/technology/feeder/default.rss',
  },
  {
    source: 'The Hindu',
    category: 'Sports',
    feed: 'https://www.thehindu.com/sport/feeder/default.rss',
  },
  {
    source: 'The Hindu',
    category: 'Entertainment',
    feed: 'https://www.thehindu.com/entertainment/feeder/default.rss',
  },

  // INDIAN EXPRESS

  {
    source: 'Indian Express',
    category: 'Technology',
    feed: 'https://indianexpress.com/section/technology/feed/',
  },
  {
    source: 'Indian Express',
    category: 'Business',
    feed: 'https://indianexpress.com/section/business/feed/',
  },
  {
    source: 'Indian Express',
    category: 'Sports',
    feed: 'https://indianexpress.com/section/sports/feed/',
  },
  {
    source: 'Indian Express',
    category: 'International',
    feed: 'https://indianexpress.com/section/world/feed/',
  },
  {
    source: 'Indian Express',
    category: 'Politics',
    feed: 'https://indianexpress.com/section/politics/feed/',
  },
  {
    source: 'Indian Express',
    category: 'Education',
    feed: 'https://indianexpress.com/section/education/feed/',
  },
  {
    source: 'Indian Express',
    category: 'Entertainment',
    feed: 'https://indianexpress.com/section/entertainment/feed/',
  },

  // ECONOMIC TIMES

  {
    source: 'Economic Times',
    category: 'Bussiness',
    feed: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
  },
  {
    source: 'Economic Times',
    category: 'Technology',
    feed: 'https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms',
  },
  {
    source: 'Economic Times',
    category: 'Entertainment',
    feed: 'https://economictimes.indiatimes.com/industry/rssfeeds/13352306.cms',
  },

  // NDTV

  {
    source: 'NDTV',
    category: 'National',
    feed: 'https://feeds.feedburner.com/ndtvnews-india-news',
  },
  {
    source: 'NDTV',
    category: 'Technology',
    feed: 'https://feeds.feedburner.com/gadgets360-latest',
  },
] as const
