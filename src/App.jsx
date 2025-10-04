import React, { useState, useEffect } from "react";
import { API_KEY, CHANNEL_ID } from "./components/config/youtube";
import { formatViews, timeSince } from "./components/utils/formatters";
import ChannelHeader from "./components/ChannelHeader";
import ChannelTabs from "./components/ChannelTabs";
import VideosGrid from "./components/VideosGrid";

export default function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [channelInfo, setChannelInfo] = useState({
    subscriberCount: "0",
    videoCount: 0,
  });

  useEffect(() => {
    // if (API_KEY === "AIzaSyABireZiWK7FJVUYnb_74QaCURa8ZUjULY") {
    //   setError("Please enter your YouTube API Key to fetch videos.");
    //   setLoading(false);
    //   return;
    // }

    const fetchVideos = async () => {
      try {
        // Fetch Channel Details
        const channelResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics&id=${CHANNEL_ID}&key=${API_KEY}`
        );
        const channelData = await channelResponse.json();
        if (channelData.error) throw new Error(channelData.error.message);

        const uploadsPlaylistId =
          channelData.items[0].contentDetails.relatedPlaylists.uploads;
        setChannelInfo({
          subscriberCount: formatViews(channelData.items[0].statistics.subscriberCount),
          videoCount: channelData.items[0].statistics.videoCount,
        });

        // Fetch Video IDs
        const playlistResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=12&key=${API_KEY}`
        );
        const playlistData = await playlistResponse.json();
        if (playlistData.error) throw new Error(playlistData.error.message);

        const videoIds = playlistData.items
          .map((item) => item.snippet.resourceId.videoId)
          .join(",");

        // Fetch Detailed Video Info
        const videosResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoIds}&key=${API_KEY}`
        );
        const videosData = await videosResponse.json();
        if (videosData.error) throw new Error(videosData.error.message);

        const formattedVideos = videosData.items.map((item) => ({
          id: item.id,
          title: item.snippet.title,
          thumbnailUrl:
            item.snippet.thumbnails.high?.url ||
            item.snippet.thumbnails.default.url,
          views: formatViews(item.statistics.viewCount),
          uploadDate: timeSince(item.snippet.publishedAt),
        }));

        setVideos(formattedVideos);
      } catch (err) {
        console.error("Error fetching YouTube data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="bg-[#0f0f0f] min-h-screen font-sans">
      <main className="max-w-7xl mx-auto">
        {/* Banner */}
        <div
          className="h-32 md:h-48 bg-cover bg-center rounded-b-xl"
          style={{
            backgroundImage:
              "url('https://yt3.googleusercontent.com/eT3VNyOvmYZAJkO5pDtf4GdPXUvWvyXg17fEYfCqvneDwrLnF0EbVliQqKLrm03r3jee5pkZiw=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj')",
          }}
        ></div>

        <ChannelHeader channelInfo={channelInfo} />
        <ChannelTabs />

        {loading && <p className="text-white text-center">Loading your vlogs...</p>}
        {error && <p className="text-red-400 text-center bg-red-900/20 p-4 rounded-lg">{error}</p>}
        {!loading && !error && <VideosGrid videos={videos} />}
      </main>
    </div>
  );
}
