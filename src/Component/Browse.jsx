import React, { useEffect, useState } from "react";
import BrowseHeader from "./BrowseHeader";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/MockData";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

const Browse = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filterRestaurants, setFilterRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // Abhi MockData use kar rahe hain
    setRestaurants(resList);
    setFilterRestaurants(resList);
  };

  useEffect(() => {
    const filteredData = restaurants.filter((restaurant) =>
      restaurant.data.name.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilterRestaurants(filteredData);
  }, [searchText, restaurants]);

  const handleTopRated = () => {
    const topRatedRestaurants = restaurants.filter(
      (restaurant) => restaurant.data.avgRating >= 4,
    );

    setFilterRestaurants(topRatedRestaurants);
  };

  if (restaurants.length === 0) {
    return <Shimmer />;
  }

  return (
    <div>
      <BrowseHeader />

      <div className="flex items-center gap-4 mx-6 my-8">
        <input
          className="px-4 py-3 text-xl text-black border-2 rounded-lg"
          type="text"
          placeholder="Search Restaurant"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button
          onClick={handleTopRated}
          className="border-2 bg-gray-600 text-white rounded-2xl px-5 py-2 ml-35 hover:border-red-600 hover:cursor-pointer hover:scale-110 transition-transform duration-300"
        >
          Top Rated Restaurants
        </button>
      </div>

      <div className="flex flex-wrap gap-4">
        {filterRestaurants.map((restaurant) => (
          <Link
            key={restaurant.data.id}
            to={`/restaurant/${restaurant.data.id}`}
          >
            <RestaurantCard
              name={restaurant.data.name}
              cuisine={restaurant.data.cuisines.join(", ")}
              avgRating={restaurant.data.avgRating}
              costForTwo={restaurant.data.costForTwoString}
              deliveryTime={restaurant.data.deliveryTime}
              imageId={restaurant.data.cloudinaryImageId}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Browse;
