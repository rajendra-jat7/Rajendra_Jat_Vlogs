import React from "react";
import { CHANNEL_URL } from "./config/youtube.js";

const ChannelHeader = ({ channelInfo }) => {
    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="py-8 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <img
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full ring-4 ring-[#0f0f0f]"
                    src="https://yt3.googleusercontent.com/EJAt0e0hHWsIqhMViMcQaxdZ_2xu0d7v2aig8OzmH2oDZ_HE2Zk51qLjxCSG7UkUm9l9gPDHIw=s160-c-k-c0x00ffffff-no-rj"
                    alt="Rajendra Jat Vlogs Profile"
                />
                <div className="flex-grow text-center sm:text-left">
                    <h1 className="text-2xl md:text-4xl font-bold text-white">Rajendra Jat Vlogs</h1>
                    <div className="flex items-center justify-center sm:justify-start space-x-3 text-gray-400 mt-2">
                        <span>@rajendrajatvlogs</span>
                        <span>•</span>
                        <span>{channelInfo.subscriberCount} subscribers</span>
                        <span>•</span>
                        <span>{channelInfo.videoCount} videos</span>
                    </div>
                    <p className="text-gray-400 text-sm mt-1 max-w-xl mx-auto sm:mx-0">
                        Welcome to my official page! Enjoy the vlogs.
                    </p>
                </div>
                <a
                    href={CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black font-semibold px-5 py-2 rounded-full hover:bg-gray-200 transition-colors duration-300"
                >
                    Subscribe
                </a>
            </div>
        </div>
    );
};

export default ChannelHeader;
