import Script from "next/script";
import React from "react";

const WikiVideo: React.FC = () => {
  return (
    <div
      className="w-full max-xl:pb-16 max-sm:pb-10 relative p-4 pt-10"
      id="codevideo"
    >
      <div className="w-[69px] blur-[110px] h-[199px] bg-button-linear-revert absolute top-0 z-10 left-0 pointer-events-none"></div>
      <Script src="https://fast.wistia.com/player.js" strategy="lazyOnload" />
      <Script
        src="https://fast.wistia.com/embed/qqhpr6iy0j.js"
        strategy="lazyOnload"
        type="module"
      />

      <style>
        {`
          wistia-player[media-id='qqhpr6iy0j']:not(:defined) {
            background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/qqhpr6iy0j/swatch'); 
            display: block; 
            filter: blur(5px); 
            padding-top: 56.25%;
          }
        `}
      </style>

      <div className="relative w-full max-w-4xl mx-auto shadow-wiki-video border-tab-content">
        <wistia-player
          media-id="qqhpr6iy0j"
          aspect="1.7777777777777777"
        ></wistia-player>
      </div>
    </div>
  );
};

export default WikiVideo;
