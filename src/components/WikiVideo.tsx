import Script from "next/script";
import React from "react";

const WikiVideo: React.FC = () => {
  return (
    <div className="w-full max-xl:pb-16 max-sm:pb-10 relative p-4">
      <div className="w-[69px] blur-[110px] h-[199px] bg-button-linear-revert absolute top-0 z-10 left-0 pointer-events-none"></div>
      <Script
        src="https://fast.wistia.com/assets/external/E-v1.js"
        strategy="lazyOnload"
      />
      <div
        className="relative w-full max-w-4xl mx-auto shadow-wiki-video border-tab-content"
        dangerouslySetInnerHTML={{
          __html: `<div class="wistia_embed wistia_async_qqhpr6iy0j videoFoam=true" style="width:100%;height:100%;"></div>`,
        }}
      />
    </div>
  );
};

export default WikiVideo;
