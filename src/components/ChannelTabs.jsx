import React from "react";

const ChannelTabs = () => {
  const tabs = ["VIDEOS", "SHORTS", "LIVE", "PLAYLISTS"];

  return (
    <div className="border-b border-gray-700 px-4 sm:px-6 lg:px-8">
      <nav className="-mb-px flex space-x-8" aria-label="Tabs">
        {tabs.map((tab, i) => (
          <a
            key={i}
            href="#"
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              i === 0
                ? "text-white border-white"
                : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
            }`}
          >
            {tab}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default ChannelTabs;
