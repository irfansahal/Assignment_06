import { Navigate, useNavigate } from "react-router-dom";
import { auth, db } from "../../fireBase";
import { GoogleAuthProvider, signInWithPopup} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useState } from "react";


export default function SigninWithGoogle(){
  
  const Provider = new GoogleAuthProvider();
  const  navigate = useNavigate()
  const [ isSuccess , setIsSuccess ] = useState("")

const signinWithGoogle =async () => {
  
  try{
    const result = await signInWithPopup(auth, Provider)
    const user = result.user;
    
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);
    
    if(!docSnap.exists()){
     await setDoc(docRef,{
      email: user.email,
      role: "user",
      createdAt : new Date()
     })
      }
      return user
  }catch(errr){
    console.log(errr.message);
    alert(errr.message)
    return null
  }
}  

  const handleGoogleLogin = async () => {
      const user = await signinWithGoogle();
      if(user){
       setIsSuccess("Google Login Successfully Completed ")

       setTimeout(()=>{
         navigate("/home");
       },1500)
      }
    }
  return(
    <div className="flex flex-col w-[250px] gap-2">
    <button className="px-4 py-2 mt-4 justify-center text-red-950 rounded-lg border-3 border-red-950 bg-pink-400 hover:bg-pink-700 font-serif"
                   type="button"
                   onClick={handleGoogleLogin}
                   >Login with Google</button>

    {isSuccess && <p className="bg-amber-50 text-black p-2 rounded">{isSuccess}</p>}                
  </div>)
}


