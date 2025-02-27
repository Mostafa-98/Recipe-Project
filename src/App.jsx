import { createHashRouter, RouterProvider } from "react-router-dom"
import Home from "./Components/Home/Home"
import Layout from "./Components/Layout/Layout"
import Beef from './Components/Beef/Beef';
import BreakFast from './Components/BreakFast/BreakFast';
import Chiken from './Components/Chiken/Chiken';
import Lamb from './Components/Lamb/Lamb';
import Desert from './Components/Desert/Desert';
import Miscellaneous from './Components/Miscellaneous/Miscellaneous';
import Pasta from './Components/Pasta/Pasta';
import SeaFood from './Components/SeaFood/SeaFood';
import Side from './Components/Side/Side';
import Starter from './Components/Starter/Starter';
import Vegan from './Components/Vegan/Vegan';
import Vegetarian from './Components/Vegetarian/Vegetarian';
import ContextProvider from './Components/Context/Context';
import Goat from './Components/Goat/Goat';
import Pork from './Components/Pork/Pork';
import { QueryClient, QueryClientProvider } from "react-query";
import ProductDetails from "./Components/ProductDetails/ProductDetails";


function App() {

  const x = new QueryClient()


  const router = createHashRouter([
    {
      path: '', element: <Layout />, children: [
        { path: "/", element: <Home /> },
        { path: "/beef", element: <Beef /> },
        { path: "/breakfast", element: <BreakFast /> },
        { path: "/chicken", element: <Chiken /> },
        { path: "/desert", element: <Desert /> },
        { path: "/lamb", element: <Lamb /> },
        { path: "/miscellaneous", element: <Miscellaneous /> },
        { path: "/productdetails/:id", element: <ProductDetails /> },
        { path: "/pasta", element: <Pasta /> },
        { path: "/seafood", element: <SeaFood /> },
        { path: "/side", element: <Side /> },
        { path: "/starter", element: <Starter /> },
        { path: "/vegan", element: <Vegan /> },
        { path: "/vegetarian", element: <Vegetarian /> },
        { path: "/goat", element: <Goat /> },
        { path: "/pork", element: <Pork /> },



      ]
    }
  ])


  return (
    <>

      <QueryClientProvider client={x}>
        <ContextProvider>
          <RouterProvider router={router} />
        </ContextProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
