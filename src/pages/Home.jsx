
export default function Home(){
    return(
        <>
        <div className="page-banner">
            <div className="page-banner_details w-full h-[50vh] bg-pink-700 flex items-center justify-center">
                <div className="page-banner_details_title flex 
                 justify-center ">
                    <h1 className="text-center font-bold text-4xl 
                    text-amber-300 font-serif 
                    ">Our E-commerce Website</h1>
                </div>
            </div>
        </div>
        <div className="section  flex flex-row items-center justify-center">
            <div className="container w-full h-[50vh] ">
                <div className="section_head page-banner_details  
                 justify-center ">
                  <div className="product_details page-banner_details_title  ">
                    <h2 className=" font-bold text-4xl 
                    text-pink-800 py-20 mt-20 font-serif text-center
                    ">All Products</h2>
                    
                  </div>
                </div>
            </div>
        </div>
        </>
    )
}