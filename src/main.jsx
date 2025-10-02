import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Layouts from "./Layouts/Layouts.jsx";
import PlantDetails from "./Pages/PlantDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layouts,
    children: [
      {
        index: true,
        // index true means ei child ke root er sathe open kora
        // path:"/Home",
        // element: <div>Hello World</div>,
        Component: Home,
        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },
      {
        path: "/About",
        Component: About,
      },
      {
        path: "/Contact",
        Component: Contact,
      },
      {
        path: "/PlantDetails/:id",
        Component: PlantDetails ,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
