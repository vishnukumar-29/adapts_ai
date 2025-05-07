"use client";

import React, { useEffect, useState } from "react";
import Cookie from "js-cookie";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = Cookie.get("cookie_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    Cookie.set("cookie_consent", "accepted", { expires: 365 });
    setShowBanner(false);
  };

  const handleReject = () => {
    Cookie.set("cookie_consent", "rejected", { expires: 365 }); // ✅ fixed
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900 text-white p-4 sm:flex justify-between items-center shadow-lg">
      <p className="text-sm mb-2 sm:mb-0">
        We use cookies to improve your browsing experience.
      </p>

      <div className="flex gap-2">
        <button
          onClick={handleReject}
          className="bg-gray-700 hover:bg-gray-600 text-white text-sm px-4 py-2 rounded"
        >
          Reject
        </button>
        <button
          onClick={handleAccept}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
