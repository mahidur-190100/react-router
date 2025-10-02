
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import PlantCard from "../Components/PlantCard";
import { useLoaderData } from "react-router";

const Home = () => {
  // component er vitore  data fetch korbo useState ar useEffect diye
  // const [plant, setPlants] = useState([]);
  // // usestae e dekhte hobe amar datata ki array naki stirng naki number oi hishabe boshate hobe bracket
  // useEffect(() => {
  //   fetch("https://openapi.programming-hero.com/api/plants")
  //     .then((res) => res.json())
  //     //   .then((data) => console.log(data.plants));
  //     .then((data) => setPlants(data?.plants));
  // }, []);
  // use effect e 2 ta parameter hoy

  // react er load er maddhome data fetch
  // diustructure kore nilam mane amar data er modde plants array ase tai plants ke destructure kore nilam
  const {plants} = useLoaderData();
  // console.log(plants);

  return (
    <div>
     <div className="w-11/12 mx-auto justify-center">
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 py-10">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant}></PlantCard>
        ))}
      </div>
     </div>
    </div>
  );
};

export default Home;
