import React, { lazy, Suspense } from "react";
import Login from "./Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Browse from "./Browse";
import ProtectedRoute from "./ProtectedRoute";
import Error from "./Error";
import RestaurantMenu from "./RestaurantMenu";
import About from "./About";
import Contact from "./Contact";
import Layout from "./Layout";
//import Grocery from "./Grocery";

const Body = () => {
  const Grocery = lazy(() => import("./Grocery"));
  

  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
      errorElement: <Error />,
    },
    {
      path: "/browse",
      element: (
        <ProtectedRoute>
          <Browse />
        </ProtectedRoute>
      ),
    },

    {
      element: <Layout />,
      children: [
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/restaurants/:id",
          element: <RestaurantMenu />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/grocery",
          element: (
            <Suspense fallback={<h1>Loading....</h1>}>
              <Grocery />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={appRouter} />;
};

export default Body;
