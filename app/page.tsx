"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import AppPreviewCard from "./components/Home/AppPreviewCard";
import ImageBg from "@/public/MainBg.jpg";
import Link from "next/link";

export default function HomeScreen() {
  const appNameRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      appNameRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
  }, []);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-orange-50 via-white to-green-50 bg-cover bg-center"
      style={{
        backgroundImage: `url(${ImageBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient Overlay for enhanced contrast */}
      <div className="absolute inset-0 bg-linear-to-b from-orange-500/60 via-transparent to-black/60 pointer-events-none z-0"></div>

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -right-10 w-80 h-80 bg-green-700 opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-400 opacity-15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-20 w-72 h-72 bg-green-500 opacity-10 rounded-full blur-3xl"></div>
        {/* Example animated birds */}
        <div
          className="absolute left-1/2 top-1/3 w-8 h-8 animate-pulse opacity-60"
          style={{ animationDelay: "2s" }}
        >
          <svg width={32} height={16} viewBox="0 0 32 16" fill="none">
            <path
              d="M1 8C6 2 10 10 16 8C22 6 26 14 31 8"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex flex-col items-center min-h-screen justify-start px-4 pt-12 max-w-5xl mx-auto">
        {/* App Preview Card */}
        <AppPreviewCard />

        {/* App Name and Tagline */}
        <h1 
          ref={appNameRef}
          className="text-5xl md:text-6xl font-black text-white drop-shadow-lg my-4"
        >
          PromptChain
        </h1>
        <p className="text-xl text-white/80 mb-8 font-medium drop-shadow-lg">
          Test your chatbot prompts with LangChain
        </p>

        {/* Get Started Button */}
        <Link href="/get-started">
          <button className="group relative px-12 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white text-xl font-extrabold rounded-full shadow-2xl hover:shadow-orange-300 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden mb-12 focus:outline-none focus:ring-4 focus:ring-orange-400">
            <span className="relative z-10 flex items-center gap-3">
              Get Started
              <svg
                className="w-6 h-6 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
            {/* Animated gradient */}
            <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-orange-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </button>
        </Link>
      </div>
    </div>
  );
}
