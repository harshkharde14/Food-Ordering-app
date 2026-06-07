import React from "react";
import { CDN_URL } from "../utils/Constant";

const RestaurantCard = ({
  name,
  cuisine,
  avgRating,
  costForTwo,
  deliveryTime,
  imageId,
}) => {
  return (
    <div className="w-64 p-4 border rounded-lg shadow-md  cursor-pointer transition-transform duration-300 hover:scale-105">
      <img
        className="w-full h-40 object-cover rounded-lg"
        src={CDN_URL + imageId}
        alt={name}
      />

      <h2 className="text-xl font-bold mt-2">{name}</h2>
      <p>{cuisine}</p>
      <p>⭐ {avgRating}Star</p>
      <p>{costForTwo}</p>
      <p>🚚 {deliveryTime}minutes</p>
    </div>
  );
};

export default RestaurantCard;
