import React from "react";
import VideoCard from "./VideoCard";

const VideosGrid = ({ videos }) => (
  <div className="p-4 sm:p-6 lg:p-8">
    <h2 className="text-xl font-bold text-white mb-6">Uploads</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  </div>
);

export default VideosGrid;
