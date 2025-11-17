"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import AppPreviewCard from "./components/Home/AppPreviewCard";

export default function HomeScreen() {
  const appNameRef = useRef(null);
  const promptWriterRef = useRef(null);
  const chatbotRef = useRef(null);

  useEffect(() => {
    // Animate app name
    gsap.fromTo(
      appNameRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    // Animate prompt writer box
    gsap.fromTo(
      promptWriterRef.current,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 1, delay: 0.5, ease: "power2.out" }
    );

    // Animate chatbot conversation box
    gsap.fromTo(
      chatbotRef.current,
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 1, delay: 0.7, ease: "power2.out" }
    );
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-orange-50 via-white to-green-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-600 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -right-10 w-80 h-80 bg-green-700 opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-400 opacity-15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-20 w-72 h-72 bg-green-500 opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen px-4 pt-12">
        {/* App Preview Cards */}
        <AppPreviewCard />

        {/* App Name */}

        <h1
          ref={appNameRef}
          className="text-5xl md:text-6xl font-bold text-gray-800 mb-4"
        >
          PromptChain
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Test your chatbot prompts with LangChain
        </p>

        {/* Get Started Button */}
        <button className="group relative px-12 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white text-xl font-bold rounded-full shadow-2xl hover:shadow-orange-300 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden mb-12">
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
          <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-orange-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </button>

        {/* Floating decorative elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-orange-400 rounded-full opacity-40 animate-pulse"></div>
        <div
          className="absolute top-40 right-20 w-3 h-3 bg-green-400 rounded-full opacity-40 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-32 left-1/4 w-5 h-5 bg-orange-300 rounded-full opacity-30 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
    </div>
  );
}
