import React from "react";
import { Link } from "react-router";

const PlantCard = ({ plant }) => {
  // console.log(plant);

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="h-64 overflow-hidden">
          <img src={plant.image} alt="Plants" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{plant.category}</h2>
          <p>{plant.description}</p>

          <div className="card-actions justify-end">
            <p className="font-bold ">Price:{plant.price}</p>
            <Link to={`/PlantDetails/${plant.id}`} className="btn btn-primary">Add to Card</Link>
          </div>
        </div>
      </div>
    </div>
  ); 
};

export default PlantCard;
