import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="flex-shrink-0 w-36 sm:w-44 md:w-52 rounded-lg overflow-hidden bg-vamCard border border-white/5 space-y-3 pb-3 animate-pulse">
      {/* Aspect Ratio Box representing the Poster */}
      <div className="w-full aspect-[2/3] shimmer-loader"></div>
      
      {/* Title Placeholder */}
      <div className="px-3 space-y-2">
        <div className="h-4 bg-white/10 rounded w-4/5 shimmer-loader"></div>
        <div className="flex justify-between items-center">
          <div className="h-3 bg-white/10 rounded w-1/4 shimmer-loader"></div>
          <div className="h-3 bg-white/10 rounded w-1/3 shimmer-loader"></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonHero = () => {
  return (
    <div className="w-full min-h-[60vh] md:min-h-screen bg-vamBackground relative flex items-center px-4 md:px-8 border-b border-white/5">
      <div className="absolute inset-0 shimmer-loader opacity-30"></div>
      <div className="max-w-2xl space-y-6 z-10 w-full">
        <div className="h-4 bg-white/10 rounded w-1/4 shimmer-loader"></div>
        <div className="h-12 bg-white/10 rounded w-3/4 shimmer-loader"></div>
        <div className="h-6 bg-white/10 rounded w-1/2 shimmer-loader"></div>
        <div className="h-20 bg-white/10 rounded w-full shimmer-loader"></div>
        <div className="flex gap-4">
          <div className="h-10 bg-white/10 rounded w-32 shimmer-loader"></div>
          <div className="h-10 bg-white/10 rounded w-32 shimmer-loader"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
