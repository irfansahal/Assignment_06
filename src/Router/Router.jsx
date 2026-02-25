
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import RootLoayout from "../pages/RootLayout";
import PrivateHome from "../pages/PrivateHome";

const OurRoutr = createBrowserRouter([
    { path : "/" , element :  <RootLoayout/> , children: [
     { path : "/" , index : true , element :  <Login/>},
     { path : "/register" , element : <Register/>},
    { path : "/home" , element : <PrivateHome>
        <Home/>
    </PrivateHome>  } 
    ]
},
    
]);

export default OurRoutr