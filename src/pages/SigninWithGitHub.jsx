
import { GithubAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, db } from "../../fireBase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
// import { useNavigate } from "react-router";

export default function SigwithGiHub(){

 const Provider = new GithubAuthProvider();
 const  navigate = useNavigate() 
 const [ isSuccess , setIsSuccess ] = useState("")

const signinWithGitHub = async () => {

    try{
      const result = await  signInWithPopup(auth,  Provider);
      const user = result.user

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if(!docSnap.exists()){
       await setDoc(docRef,{
        email: user.email,
        role: "user",
        createdAt: new Date()
       })
    }
     return user  
   }catch(error){
      console.log(error.message);
      alert(error.message)
      return null
   }

}

const handleGithublogin = async () => {
      const user = await signinWithGitHub();

      if(user){ 
          setIsSuccess("GitHub Login Successfully Completed ")
         setTimeout(()=>{   
             navigate("/home");
         },1500)
      }
    }



   return(
      <div className="flex flex-col gap-2 w-[250px]">
       <button className="px-4 py-2 mt-4 justify-center rounded-lg border-3 text-red-950 border-red-950 bg-pink-400 hover:bg-pink-700 font-serif"
                onClick={handleGithublogin}
               >Login with GitHub </button>
        {isSuccess && <p className="bg-amber-50 text-black p-2 rounded">{isSuccess}</p>} 
   </div>
   )
}


