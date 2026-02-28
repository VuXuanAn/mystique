"use client";

import { ChevronUp } from "lucide-react";

interface ScrollToTopProps {
  label?: string;
}

export default function ScrollToTop({
  label = "Return to top",
}: ScrollToTopProps) {
  const handleScroll = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex justify-start border-t border-gray-100 pt-8 mt-16 group">
      <button
        onClick={handleScroll}
        aria-label="Scroll to top of page"
        className="flex items-center text-sm font-medium text-gray-400 hover:text-primary transition-colors"
      >
        <span className="mr-2">{label}</span>
        <ChevronUp
          size={14}
          className="group-hover:-translate-y-1 transition-transform"
        />
      </button>
    </div>
  );
}
