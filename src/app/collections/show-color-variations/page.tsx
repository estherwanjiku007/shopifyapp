"use client";
import { GlobalAppContext } from "@/app/GlobalShopifyContext"
import ProductCard from "@/components/layout/ProductCard"
import { LoaderCircle } from "lucide-react"
import { useContext } from "react"

export default function ShowColorVariations(){
 const { ProductsIsLoading,
   allFlattennedProducts
  }=useContext(GlobalAppContext)
  const firstProduct=allFlattennedProducts && allFlattennedProducts.length>0?allFlattennedProducts[0]:null
  return ( 
    <div className="w-full h-full flex flex-col">
        <h4 className="text-gray-800 text-lg font-semibold flex items-center justify-center">Color Variations</h4>
        {ProductsIsLoading?
          <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
                <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
        </div>:
          <div className="w-full h-full flex flex-col bg-white">            
            {firstProduct?           
            <ProductCard product={firstProduct}/>
            :
            <div>
              <h3 className=" text-gray-800 font-bold text-lg">Sorry there are no cardigans</h3>
            </div>
            }
          </div>
        }
    </div>
  )
}