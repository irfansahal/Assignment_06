
import { doc, getDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../../fireBase";
import { onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext)
}

const AuthProvider = ({children}) => {

    const [ currentUser , setCurrentUser ] = useState(null);
    const [ userLoggedIn , setUserLoggedIn ] = useState(false);
    const [ role , setRole ] = useState("")
    const [ isloading , setIsLoading ] = useState(true);

    const initialaize = async (authUser) => {
        if(authUser){
        //    setCurrentUser({...authUser});
        //    const docRef = doc(db, "users" , authUser.uid);
        //    const docSnap = await getDoc(docRef);
        //    const role = docSnap.data().role;
        //    setRole(role);
        //    setUserLoggedIn(true);

        setCurrentUser({...authUser});

        const docRef = doc(db, "users" , authUser.uid);
        const docSnap = await getDoc(docRef)

        if(docSnap.exists()){
          const userData = docSnap.data();
          setRole(userData.role || "");
        }else{
            setRole("");
        }
        setUserLoggedIn(true);
        }else{
          setCurrentUser(null);
          setUserLoggedIn(false);
          setRole("");
        }
        setIsLoading(false);
    }

    useEffect(()=>{
         const unSubscribFunction = onAuthStateChanged(auth, initialaize);

         return unSubscribFunction;
    },[])
    

    const value = {
        currentUser ,
        userLoggedIn,
        role,
        isloading,
    }
    return(
        <AuthContext.Provider value={value}>
          {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider