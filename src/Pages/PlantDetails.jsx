import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const PlantDetails = () => {
  const { id } = useParams();
//   console.log(params);
  const [plant, setPlant] = useState({});
 useEffect(() => {
  axios(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((data) => {
      // Find the plant with the matching id
      const found = data.data.plants.find((p) => p.id === id);
      setPlant(found || {}); // Set to found plant or empty object
    });
}, [id]);
  const {description,category,price,image} = plant;
  //   use effect e 2 ta parameter hoy
  return (
    <div>
    
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="h-64 overflow-hidden">
          <img src={image} alt="Plants" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{category}</h2>
          <p>{description}</p>

          <div className="card-actions justify-end">
            <p className="font-bold ">Price:{price}</p>
            <button className="btn btn-primary">Add to Card</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
