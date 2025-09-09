export interface VideoStatistics {
  viewCount?: string;
  likeCount?: string;
}

export interface VideoSnippet {
  title: string;
  description: string;
  thumbnails: {
    default: { url: string };
    medium: { url: string };
    high: { url: string };
  };
  channelImage: string,
  channelId: string,
  channelTitle: string;
  publishedAt: string;
}

export interface VideoItem {
  id: string;
  snippet: VideoSnippet;
  statistics: VideoStatistics;
}
