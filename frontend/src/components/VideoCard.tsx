import { VideoItem } from "@/app/page";
import { timeAgo } from "@/lib/timeAgo";
import Image from "next/image";

interface VideoCardProps {
  video: VideoItem
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <div className="">


      <div className="w-80 cursor-pointer">
        {/* Thumbnail */}
        <div className="relative w-full h-44 rounded-xl overflow-hidden">
          <Image
            src={video.snippet.thumbnails.high.url}
            alt={video.snippet.title}
            fill
            className="object-cover"
          />

        </div>

        {/* Video Info */}
        <div className="mt-3 flex gap-3">

          {/* Channel Avatar */}
          <div className="w-10 h-10 rounded-full overflow-hidden">
            {video.channelImage? (
              <Image
                src={video.channelImage}
                alt={video.snippet.channelTitle}
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-600" />
            )}
          </div>

          {/* Title + Meta */}
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-white line-clamp-2">
              {video.snippet.title}
            </h3>
            <p className="text-gray-400 text-xs">  {video.snippet.channelTitle}</p>
            <p className="text-gray-400 text-xs">{video.statistics?.viewCount || 0} views • {timeAgo(video.snippet.publishedAt)}</p>
          </div>

        </div>

      </div>

    </div>
  );
}
