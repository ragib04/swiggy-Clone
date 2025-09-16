// // RestaurantCard.js
//  THE OLDER CODE
// // 3. Restaurant Card
// const RestaurantCard = (props) => {
//     const { resData } = props;
  
//     return (
//       <div className="res-card">
//         <img className="res-logo" src={resData.image} alt={resData.name} />
//         <h3>{resData.name}</h3>
//         <h4>{resData.receipe}</h4>
//         <h4>{resData.rating}</h4>
//         <h4>{resData.deliveryTime}</h4>
//         <h4>{resData.price}</h4>
//       </div>
//     );
//   };
  
//   export default RestaurantCard;
  

// RestaurantCard.js
    // const RestaurantCard = ({ resData }) => {
    //     const {
    //     name,
    //     cuisines,
    //     avgRating,
    //     sla,
    //     costForTwo,
    //     cloudinaryImageId,
    //     } = resData;
    
    //     return (
    //     <div className="res-card">
    //         <img
    //         className="res-logo"
    //         src={`https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`}
    //         alt={name}
    //         />
    //         <h3>{name}</h3>
    //         <h4>{cuisines?.join(", ")}</h4>
    //         <h4>⭐ {avgRating}</h4>
    //         <h4>{sla?.deliveryTime} mins</h4>
    //         <h4>{costForTwo}</h4>
    //     </div>
    //     );
    // };
    
    // export default RestaurantCard;
    




import { IMG_CDN_URL } from "../../../public/Common/constants";

// Restaurant card component: Image, name, cuisine
const RestaurantCard = ({
  cloudinaryImageId,
  name,
  cuisines,
  areaName,
  sla,
  costForTwo,
  avgRatingString,
}) => {
  return (
    <div className="card">
      <img src={IMG_CDN_URL + cloudinaryImageId} />
      <h3>{name}</h3>
      <h5>{cuisines.join(", ")}</h5>
      <h5>{areaName}</h5>
      <span>
        <h4
          style={
            avgRatingString < 4
              ? { backgroundColor: "var(--light-red)" }
              : avgRatingString === "--"
                ? { backgroundColor: "white", color: "black" }
                : { color: "white" }
          }
        >
          <i className="fa-solid fa-star"></i>
          {avgRatingString}
        </h4>
        <h4>•</h4>
        <h4>{sla?.lastMileTravelString ?? '2.0 km'}</h4>
        <h4>•</h4>
        <h4>{costForTwo ?? '₹200 for two'}</h4>
      </span>
    </div>
  );
};

export default RestaurantCard;
