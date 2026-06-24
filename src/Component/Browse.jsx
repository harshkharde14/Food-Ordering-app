import React, { useEffect, useState } from "react";

import BrowseHeader from "./BrowseHeader";
import RestaurantCard, { withPromotedLabel } from "./RestaurantCard";
import resList from "../utils/MockData";
import useOnlineStatus from "../utils/useOnlineStatus";

const Browse = () => {
  const [restaurants, setRestaurants] = useState(resList);
  const [filteredRestaurants, setFilteredRestaurants] = useState(resList);
  const [searchText, setSearchText] = useState("");

  console.log(restaurants);
  // Higher Order Component
  const PromotedRestaurantCard = withPromotedLabel(RestaurantCard);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/recipes");
    const json = await response.json();
    console.log(json);
  };

  //constome hooks
  const OnlineStatus = useOnlineStatus();

  if (OnlineStatus === false)
    return (
      <h1>
        loosks like you are offline !! please check your internet connections
      </h1>
    );

  return (
    <div>
      <BrowseHeader />

      <div className="m-4">
        <button
          onClick={() => {
            const filteredList = restaurants.filter(
              (restaurant) => restaurant.data.avgRating >= 4,
            );

            setFilteredRestaurants(filteredList);
          }}
          className="px-5 py-2 text-white bg-gray-600 border-2 rounded-2xl hover:scale-105"
        >
          Top Rated Restaurants
        </button>

        <input
          className="ml-80 px-4 py-2 border text-black border-gray-900 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-70"
          type="text"
          placeholder="Search Restaurants"
          value={searchText}
          onChange={(e) => {
            const text = e.target.value;
            setSearchText(text);

            const filteredList = restaurants.filter((restaurant) =>
              restaurant.data.name.toLowerCase().includes(text.toLowerCase()),
            );

            setFilteredRestaurants(filteredList);
          }}
        />
      </div>

      <div className="flex flex-wrap gap-4">
        {filteredRestaurants.map((restaurant) =>
          restaurant.data.promoted ? (
            <PromotedRestaurantCard
              key={restaurant.data.id}
              id={restaurant.data.id}
              name={restaurant.data.name}
              cuisine={restaurant.data.cuisines.join(", ")}
              avgRating={restaurant.data.avgRating}
              costForTwo={restaurant.data.costForTwoString}
              deliveryTime={restaurant.data.deliveryTime}
              imageId={restaurant.data.cloudinaryImageId}
            />
          ) : (
            <RestaurantCard
              key={restaurant.data.id}
              id={restaurant.data.id}
              name={restaurant.data.name}
              cuisine={restaurant.data.cuisines.join(", ")}
              avgRating={restaurant.data.avgRating}
              costForTwo={restaurant.data.costForTwoString}
              deliveryTime={restaurant.data.deliveryTime}
              imageId={restaurant.data.cloudinaryImageId}
            />
          ),
        )}
      </div>
    </div>
  );
};

export default Browse;
