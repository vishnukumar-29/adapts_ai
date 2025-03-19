import React, { useEffect } from "react";
import Script from "next/script";
import { motion } from "framer-motion";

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
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-main-linear rounded-xl p-4 sm:p-5 md:p-7 w-full max-[800px]:max-w-[93%] max-lg:max-w-[94%] max-xl:max-w-[79%] max-w-[55%] relative"
          onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute -top-[2px] sm:top-[6px] right-[3px] md:right-[10px] text-white text-xl"
          >
            ✖
          </button>

          <div className="w-full aspect-w-16 aspect-h-9">
            <div
              className="wistia_embed wistia_async_qqhpr6iy0j videoFoam=true"
              style={{ width: "100%", height: "100%" }}
            ></div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ModalVideo;
