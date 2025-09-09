"use client";

import { useState } from "react";
import VideoCard from "@/components/VideoCard";
import Navbar from "@/components/navbar";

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

  channelId: string,
  channelTitle: string;
  publishedAt: string;
}

export interface VideoItem {
  id: string;
  snippet: VideoSnippet;
  statistics: VideoStatistics;
  channelImage: string,
}

export default function Home() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchVideos = async (query: string) => {
    try {
      setLoading(true);
      setVideos([]);

      const res = await fetch(`http://localhost:5000/api/vid?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      console.log(data);


      setVideos(data);
    } catch (error) {
      console.error("Failed to fetch videos", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-10">
      <Navbar onSearch={fetchVideos} />

      <div className="p-6">
        {loading && <p className="text-gray-400">Loading videos...</p>}

        {!loading && videos.length === 0 && (
          <p className="text-gray-400">Search for a topic to see ranked videos.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 ">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </main>
  );
}
