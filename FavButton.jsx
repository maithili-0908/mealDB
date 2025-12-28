import React from 'react';

const FavButton = ({ meal, onToggle, isFav }) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation(); // optional, prevents card click
        onToggle(meal);
      }}
      className={`cursor-pointer absolute right-2 top-1 px-2.5 py-1 rounded-full text-xl 
        ${isFav ? "bg-red-500 text-white" : "bg-white text-gray-500"}`}
    >
      {isFav ? "♥" : "♡"}
    </button>
  );
};

export default FavButton;