import React from "react";

const Shimmer = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <div className="w-72 h-80 bg-gray-300 rounded-lg animate-pulse"></div>
      <div className="w-72 h-80 bg-gray-300 rounded-lg animate-pulse"></div>
      <div className="w-72 h-80 bg-gray-300 rounded-lg animate-pulse"></div>
      <div className="w-72 h-80 bg-gray-300 rounded-lg animate-pulse"></div>
    </div>
  );
};

export default Shimmer;