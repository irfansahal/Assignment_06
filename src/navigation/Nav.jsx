import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../fireBase";
import { useAuth } from "../Contexts/AuthContext";

export default function Nav(){
    const { userLoggedIn  } = useAuth()

    return(
        <div className=" flex justify-center">
        <ul className="flex flex-col sm:flex sm:flex-row gap-5 p-5">
           {userLoggedIn && (
             <li className="px-5 py-2 bg-pink-500  text-amber-50 rounded-2xl hover:bg-pink-700">
              <Link to="/home">Home</Link>
            </li>
           )}
            <li className="px-5 py-2 bg-black text-amber-50 rounded hover:bg-blue-950">
                <Link to="/register">Register here</Link>
            </li>
            <li className="px-5 py-2 bg-black text-amber-50 rounded hover:bg-blue-950">
                <Link to="/">Log in</Link>
            </li>

            {userLoggedIn && ( <button className="px-5 py-2 bg-pink-500  text-amber-50 rounded-2xl hover:bg-pink-700"
             onClick={()=>signOut(auth)}
             >
                Log Out
            </button>)}  
        </ul>
        </div>
    )
}