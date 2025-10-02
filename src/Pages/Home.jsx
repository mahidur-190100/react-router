import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Home = () => {
  // component er vitore  data fetch korbo useState ar useEffect diye
  const [plants, setPlants] = useState([]);
  useEffect(() => {
    fetch("https://openapi.programming-hero.com/api/plants")
      .then((res) => res.json())
    //   .then((data) => console.log(data.plants));
        .then((data) => setPlants(data?.plants));
  }, []);

  return (
    <div>
      <p>  Welcome home </p>
      <p>Plant Card</p>
      {plants.map((plant) => (
        <p>{plant.name}</p>
      ))}
    </div>
  );
};

export default Home;
