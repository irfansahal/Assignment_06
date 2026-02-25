
import { Navigate } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext"
import { useNavigate } from "react-router-dom";

export default function PrivateHome({children}){
    const {  userLoggedIn , isloading } = useAuth();
    // const navigate = useNavigate()

    if(isloading){
     return <p>Loading ......</p>
     }
     //else{
    // return  userLoggedIn ? children : navigate("/") ;
    // }
    if (!userLoggedIn) {
        return <Navigate to="/" replace />;
    }

    return children;

}