import { Outlet } from "react-router-dom";
import Nav from "../navigation/Nav";

export default function RootLoayout(){
    return(
        <>
        <Nav/>
        <Outlet/>
        </>
    )
}