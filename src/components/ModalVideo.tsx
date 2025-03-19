import React, { useEffect } from "react";
import Script from "next/script";

const ModalVideo = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <Script
        src="https://fast.wistia.com/assets/external/E-v1.js"
        strategy="lazyOnload"
      />

      <div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-xl p-6 pb-11 w-full max-w-3xl relative"
          onClick={(e) => e.stopPropagation()} 
        >
          <button
            onClick={onClose}
            className="absolute top-1 right-2 text-black text-xl"
          >
            ✖
          </button>

          <div className="w-full h-96">
            <div
              className="wistia_embed wistia_async_qqhpr6iy0j videoFoam=true"
              style={{ width: "100%", height: "100%" }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalVideo;
