import React from "react";
import { CDN_URL } from "../utils/Constant";
import { Link } from "react-router-dom";

const RestaurantCard = ({
  id,
  name,
  cuisine,
  avgRating,
  costForTwo,
  deliveryTime,
  imageId,
}) => {
  return (
    <Link to={`/restaurants/${id}`}>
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
    </Link>
  );
};

// (HOC  higher order component)
// input - restaurantCard ==> restaurantCardPromoted
 export const withPromotedLabel = (RestaurantCard) =>{
  return (props) =>{
    return(
      <div>
        <label className="absolute bg-black text-white m-2 p-2  rounded-md shadow-md z-10">Promoted</label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}

export default RestaurantCard;
