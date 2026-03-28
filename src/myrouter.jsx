import { createBrowserRouter } from "react-router-dom";
import {Login} from "./components/login";
import { Getotp } from "./components/Getotp";
import Homepage from "./components/Homepage";
import Reportitem from "./components/Reportitem"
export const myrouter=createBrowserRouter([
    {
        path:"/",
        element:<Homepage/>
    },
    {
        path:"/signup",
        element:<Getotp/>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/reportitem/:type",
        element:<Reportitem/>
    }
])

