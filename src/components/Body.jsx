import { CDN_URL } from "../utils/constants";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState } from "react";


const Body = () => {

const[ListofRestro,setListofRestro]= useState(resList)
  return (
    <div className="body">
      <div className="filter">
        <button
          className="rating-btn"
          onClick={() => {
            const filteredList = ListofRestro.filter((res) => res.data.avgRating > 4);
            setListofRestro(filteredList)
          }}
        >
          Top Restaurant 
        </button>
      </div>
      <div className="res-container">
  
        {ListofRestro.map((restaurant) => (
          <RestaurantCard key={restaurant.data.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
