// components/Loading.tsx
"use client";
import React from "react";

interface LoadingProps {
  message?: string;
  size?: number; // spinner size in px
}

const Loading: React.FC<LoadingProps> = ({
  message = "Loading...",
  size = 50,
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full min-h-[200px]">
      {/* Spinner */}
      <div
        className="border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
        style={{ width: size, height: size }}
      ></div>

      {/* Loading message */}
      <p className="mt-4 text-gray-600 text-lg font-medium">{message}</p>
    </div>
  );
};

export default Loading;
