import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom";
import { auth } from "../../fireBase";
import signinWithGoogle from "./SignInwithGoogle";
import signinWithGitHub from "./SigninWithGitHub";
import SigwithGiHub from "./SigninWithGitHub";
import SigninWithGoogle from "./SignInwithGoogle";

export default function Login(){

  const [ user, setUser ] = useState({
    email:"",
    password: "",
  });

  const [ isLoading , setIsLoading ] = useState(false);
  const [ errorMessage , setErrorMessage ] = useState("");
  const [ isSuccess , setIsSuccess ] = useState(false)
  const navigate = useNavigate()


  const handleChange = (e) => {
    setUser({...user, [e.target.name]: e.target.value})
  }

  const submitHandler = async (e) => {
       e.preventDefault();
       setIsLoading(true);
       try{
        const res = await signInWithEmailAndPassword(auth,
          user.email,
          user.password,
         );
         if(res.user){
          setIsLoading(false);
          setErrorMessage("");
          setIsSuccess(true);
          setTimeout(()=>{
            navigate("/home");
          },1500)
         }
       }catch(error){
        setIsLoading(false);
        setErrorMessage(error.message);
        setIsSuccess(false);
       }
       setUser({
        email:"",
        password:"",
       })
  }

    //  useEffect(()=>{
    //   if(isSuccess){
    //         alert("Login Successful")
    //   }
    //  },[isSuccess])
  

    
    return(
         <main className="flex justify-center pt-4">
            <section className="p-5 w-[300px] md:w-[600px] bg-pink-500 text-amber-50 rounded">
              <h1 className="text-center font-extralight text-[20px] font-serif">Please login</h1>
              <form className="" 
                onSubmit={submitHandler}
              >
                <div className="flex flex-col justify-center items-center">
                <label htmlFor="email" className="p-3 font-serif">Your Email</label>
                <input
                className="bg-pink-200 w-[280px] md:w-[450px] h-[40px] rounded  text-black"
                type="email"
                name="email"
                required
                 value={user.email}
                 onChange={handleChange}
                />
              </div>

              <div className="flex flex-col justify-center items-center">
                <label htmlFor="password" className="p-3 font-serif">Your Password</label>
                <input
                type="password"
                name="password"
                required
                className="bg-pink-200 w-[280px] md:w-[450px] h-[40px] rounded  text-black"
                  value={user.password}
                  onChange={handleChange}
                />
              </div>
              <div className="pb-5 flex flex-col items-center gap-3 justify-center mt-3">
               
               
                {!isLoading && <button className="px-4 py-2 mt-4 justify-center rounded-lg border-3 border-amber-50 bg-pink-400 hover:bg-pink-700 font-serif">Login</button>}
                {isLoading && <p className="w-[300px] text-pink-950 font-bold bg-pink-300 p-3 rounded">Doing login process</p>}
                {errorMessage && (
                  <p style={{color : ""}} className="w-[300px] text-pink-950 font-bold bg-pink-300 p-3 rounded">{errorMessage}</p>
                )}
                 {isSuccess && <p className="w-[300px] text-pink-950 font-bold bg-pink-300 p-3 rounded">Login Successful</p>} 
              </div>
              </form>
                   <h2 className="text-red-950 font-light text-[20px] pt-5 font-serif">You can log with Googl or GitHub</h2>            
                <div className="md:flex gap-5">
                 <SigninWithGoogle/>
                 <SigwithGiHub/>
                
                </div>
            </section>
        </main>
    )
}