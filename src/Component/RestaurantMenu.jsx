import { useParams } from "react-router-dom";
import resList from "../utils/MockData";
import { CDN_URL } from "../utils/Constant";

const RestaurantMenu = () => {
  const { id } = useParams();

 
  const restaurant = resList.find(
    (res) => String(res.data.id) === String(id)
  );

  if (!restaurant) {
    return (
      <div>
        <h1>Restaurant Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-3xl shadow-lg overflow-hidden">
      <img
        className="w-full h-72 object-cover"
        src={CDN_URL + restaurant.data.cloudinaryImageId}
        alt={restaurant.data.name}
      />

      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800">
          {restaurant.data.name}
        </h1>

        <p className="text-gray-500 mt-2">
          {restaurant.data.cuisines.join(", ")}
        </p>

        <div className="flex items-center gap-4 mt-4">
          <span className="bg-green-600 text-white px-3 py-1 rounded-md font-semibold">
            ⭐ {restaurant.data.avgRating}
          </span>

          <span className="text-gray-700 font-medium">
            {restaurant.data.costForTwoString}
          </span>

          <span className="text-gray-700 font-medium">
            🚚 {restaurant.data.deliveryTime} mins
          </span>
        </div>

        <hr className="my-6" />

        <h2 className="text-2xl font-bold mb-4">
          Restaurant Details
        </h2>

        <div className="space-y-3 text-gray-700">
          <p>
            <span className="font-semibold">📍 Address:</span>{" "}
            {restaurant.data.address}
          </p>

          <p>
            <span className="font-semibold">🏠 Locality:</span>{" "}
            {restaurant.data.locality}
          </p>

          <p>
            <span className="font-semibold">⭐ Ratings:</span>{" "}
            {restaurant.data.totalRatingsString}
          </p>

          <p>
            <span className="font-semibold">🚴 Distance:</span>{" "}
            {restaurant.data.lastMileTravelString}
          </p>

          <p>
            <span className="font-semibold">⏱ Delivery Time:</span>{" "}
            {restaurant.data.slaString}
          </p>

          <p>
            <span className="font-semibold">🍽 Cuisines:</span>{" "}
            {restaurant.data.cuisines.join(", ")}
          </p>

          <p>
            <span className="font-semibold">💰 Cost For Two:</span>{" "}
            {restaurant.data.costForTwoString}
          </p>

          <p>
            <span className="font-semibold">🟢 Status:</span>{" "}
            {restaurant.data.availability.opened ? "Open" : "Closed"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;