import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="flex items-center gap-3 bg-base-200 p-3">
      <p className="text-base-100 bg-secondary px-3 py-2">Latest</p>

      <Marquee className="flex gap-5" pauseOnHover={true} speed={60}>
        <p className="font-bold">
          🐉 Welcome to Dragon News — Your Trusted Source for the Latest
          Headlines! 🗞️ | 🌍 Stay Updated with Breaking World News & Exclusive
          Local Stories! | ⚡ Get Instant Updates on Politics, Sports,
          Entertainment & Technology! | 🎯 Trusted, Verified & Fast — That’s the
          Dragon News Promise! | 🕒 Refresh for Live Coverage & Real-Time
          Updates 24/7! | 📱 Follow Dragon News Everywhere — Read Smart, Stay
          Informed! 🔥
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
