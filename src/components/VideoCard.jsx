import React from "react";

const VideoCard = ({ video }) => {
  const videoUrl = `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col group">
      <div className="relative">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-105 group-hover:rounded-none bg-gray-800"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/480x270/1a1a1a/ffffff?text=Video";
          }}
        />
      </div>
      <div className="mt-3 flex items-start">
        <div className="flex-grow">
          <h3 className="text-white text-base font-medium leading-tight line-clamp-2">
            {video.title}
          </h3>
          <div className="text-gray-400 text-sm mt-1">
            <span>{video.views} views</span>
            <span className="mx-1">•</span>
            <span>{video.uploadDate}</span>
          </div>
        </div>
      </div>
    </a>
  );
};

export default VideoCard;
