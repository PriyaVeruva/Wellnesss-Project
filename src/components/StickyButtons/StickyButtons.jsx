import React from "react";
import "./StickyButtons.css";

export default function StickyButtons() {
  return (
    <>
      {/* Left Add (+) Button */}
      <div className="sticky-btn bottom-left-btn">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>

      {/* Right Chat Button */}
      <div className="sticky-btn bottom-right-btn">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-1.9 5.4A8.5 8.5 0 0 1 12 20a8.38 8.38 0 0 1-5.4-1.9L3 21l1.9-3.6A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 1 1 21 11.5z" />
        </svg>
      </div>
    </>
  );
}
