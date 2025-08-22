import { useContext } from "react";
import { ProductImage } from "../../../types/types";
import { GlobalAppContext } from "@/app/GlobalShopifyContext";
import { LoaderCircle } from "lucide-react";
import Image from "next/image";

export default function ProductImageCard({productImage}:{productImage:ProductImage}){
 
   const {ProductsIsLoading,
   }=useContext(GlobalAppContext) 

     return (
        <div className="w-full h-full flex flex-col bg-white">
          <div className="w-full h-full flex flex-col">
            {ProductsIsLoading?
                <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
                            <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
                </div>:
                <div className="w-full h-full flex flex-col p-2">
                    <div className=" relative h-[95%] w-[95%]]">    
                        {
                        productImage && productImage.src?
                            <div className="w-full h-full hover:scale-102">
                            <Image src={productImage.src} alt={`Room ${productImage.alt?productImage.alt:"unknown image"}Image`}
                            fill className="object-cover rounded-t-xl transition-all duration-500"
                            />
                            </div>
                        :<div>
                        <h3>Sorry no image found</h3>
                        </div>                        
                        }   
                    </div>
            
     
                </div>
            }
          </div>
        </div>
     )

}