"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FloatingCallButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 100px
      setIsVisible(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm md:max-w-md lg:max-w-lg transition-all duration-500 ease-in-out",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
    >
      <Button
        asChild
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full py-5 px-6 text-lg sm:text-xl md:text-2xl font-extrabold shadow-2xl shadow-blue-900/40 flex items-center justify-center gap-3 border-2 border-white/20 backdrop-blur-md h-auto"
      >
        <a href="sms:+16479655067" className="flex items-center gap-3 whitespace-nowrap">
          <MessageSquare className="h-5 w-5 md:h-6 md:w-6 animate-pulse shrink-0" />
          <span className="whitespace-nowrap">Text or Call (647) 965-5067</span>
        </a>
      </Button>
    </div>
  );
};

export default FloatingCallButton;