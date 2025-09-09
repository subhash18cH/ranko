import type { Request, Response } from "express";
import type { VideoItem } from "../types/YouTubeTypes.js";


function rankVideos(videos: VideoItem[]): VideoItem[] {
  return videos.sort((a, b) => {
    const viewsA = Number(a.statistics?.viewCount || 0);
    const likesA = Number(a.statistics?.likeCount || 0);
    const viewsB = Number(b.statistics?.viewCount || 0);
    const likesB = Number(b.statistics?.likeCount || 0);

    const scoreA = viewsA / 1000 + likesA * 2;
    const scoreB = viewsB / 1000 + likesB * 2;

    return scoreB - scoreA;
  });
}

export const getYTVideos = async (req: Request, res: Response): Promise<void> => {

  try {
    const YT_API_KEY = process.env.YT_API_KEY as string;
    const query = req.query.q as string;

    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&maxResults=100&type=video&key=${YT_API_KEY}`
    );

    const searchData = await searchRes.json();

    const videoIds: string = searchData.items.map((item: any) => item.id.videoId).join(",");
    const channelIds = searchData.items.map((item: any) => item.snippet.channelId);


    const detailsRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoIds}&key=${YT_API_KEY}`
    );

    const detailsData = await detailsRes.json();

    const uniqueChannelIds = [...new Set(channelIds)];
    const channelRes = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${uniqueChannelIds.join(",")}&key=${YT_API_KEY}`
    );
    const channelData = await channelRes.json();

    const channelMap: Record<string, string> = {};
    channelData.items.forEach((ch: any) => {
      channelMap[ch.id] = ch.snippet.thumbnails.default.url;
    });

    const videosWithChannelImg = detailsData.items.map((video: any) => ({
      ...video,
      channelImage: channelMap[video.snippet.channelId] || null,
    }));

    const videos = rankVideos(videosWithChannelImg);
    res.json(videos);
    return;

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch videos" });

  }
}