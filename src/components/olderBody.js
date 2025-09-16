    // import RestaurantCard from "./RestaurantCard";
    // import resList from "../utils/mockData";
    // import { useState } from "react";
    // import CardShimmer from "./shimmer";

    // // 2. Body Component
    // const Body = () => {
    // // using mock data directly
    // const [listofRestaurants, setListofRestaurants] = useState(resList);
    // const [filteredRestaurant, setFilteredRestaurant] = useState(resList);
    // const [searchText, setSearchText] = useState("");

    // console.log("Body is rendered");

    // return listofRestaurants.length === 0 ? (
    //     <CardShimmer />
    // ) : (
    //     <div className="body">
    //     <div className="filter">
    //         <div className="search">
    //         <input
    //             type="text"
    //             className="search-box"
    //             value={searchText}
    //             onChange={(e) => {
    //             setSearchText(e.target.value);
    //             }}
    //         />
    //         <button
    //             onClick={() => {
    //             console.log(searchText);

    //             const filteredRestaurant = listofRestaurants.filter((res) =>
    //                 res.name.toLowerCase().includes(searchText.toLowerCase())
    //             );
    //             setFilteredRestaurant(filteredRestaurant);
    //             }}
    //         >
    //             Search
    //         </button>
    //         </div>
    //         <button
    //         className="filter-btn"
    //         onClick={() => {
    //             const filterLists = listofRestaurants.filter(
    //             (res) => res.rating > 4.3
    //             );
    //             setFilteredRestaurant(filterLists);
    //         }}
    //         >
    //         Top Rated Restaurant
    //         </button>
    //     </div>
    //     <div className="res-container">
    //         {filteredRestaurant.map((restaurant) => (
    //         <RestaurantCard key={restaurant.id} resData={restaurant} />
    //         ))}
    //     </div>
    //     </div>
    // );
    // };

    // export default Body;


    /** 
       const fetchData = async () => {
        const url =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.5118337&lng=88.4161599&collection=83639&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2&offset=0&page_type=null";

        const response = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));

        const json = await response.json();

        // Correct path to the restaurant data for the "collection" endpoint
        const restaurants = json?.data?.cards[4]?.card?.card?.gridElements?.infoW?.restaurants;
        setListOfRestaurants(restaurants);
        setFilteredRestaurant(restaurants);
    };
     */


    /*ep7*
    import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import CardShimmer from "./shimmer";

// Body Component
const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchText, setSearchText] = useState("");

    console.log("Body is rendered");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const url =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.5118337&lng=88.4161599&collection=83639&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2&offset=0&page_type=null";

        const response = await fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(url));

        const json = await response.json();

        // Correct path to the restaurant data for the "collection" endpoint
        const restaurants = json?.data?.cards[4]?.card?.card?.gridElements?.infoW?.restaurants;
        setListOfRestaurants(restaurants);
        setFilteredRestaurant(restaurants);
    };

    // Conditional rendering for shimmer effect
//     if (listOfRestaurants === null || listOfRestaurants.length === 0) {
//         return <CardShimmer />;
//     }

//     return (
//         <div className="body">
//             <div className="filter">
//                 <div className="search">
//                     <input
//                         type="text"
//                         className="search-box"
//                         value={searchText}
//                         placeholder="Search restaurants..."
//                         onChange={(e) => setSearchText(e.target.value)}
//                     />
//                     <button
//                         onClick={() => {
//                             const filtered = listOfRestaurants.filter((res) =>
//                                 res?.name?.toLowerCase().includes(searchText.toLowerCase())
//                             );
//                             setFilteredRestaurant(filtered);
//                         }}
//                     >
//                         Search
//                     </button>
//                 </div>

//                 <button
//                     className="filter-btn"
//                     onClick={() => {
//                         const topRated = listOfRestaurants.filter(
//                             (res) => res?.avgRating > 4.3
//                         );
//                         setFilteredRestaurant(topRated);
//                     }}
//                 >
//                     Top Rated Restaurant
//                 </button>
//             </div>
//             <div className="res-container">
//                 {filteredRestaurant && filteredRestaurant.map(restaurant => (
//                     <RestaurantCard key={restaurant.id} resData={restaurant} />
//                 ))}
//             </div>
//         </div>
//     );
// };

return listOfRestaurants.length === 0 ? (
    <CardShimmer />
    ) : (
        <div className="body">
        <div className="search-box">
            <input
            type="text"
            value={searchRestaurant}
            onChange={(e) => setSearchRestaurant(e.target.value)}
            placeholder="search a restaurant you want..."
            />
            <button className="search" onClick={handleSearch}>
            Search
            </button>
        </div>

        <div className="restaurant-container">
            {filteredRestaurants.length !== 0 ? (
            filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant?.info?.id} {...restaurant?.info} />
            ))
            ) : (
            <h2>Sorry, we couldn't find any restaurant for "{restaurantName}"</h2>
            )}
        </div>
        </div>
  );
};  

export default Body;
    */