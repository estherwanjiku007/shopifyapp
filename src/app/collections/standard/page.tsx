"use client"
import { GlobalAppContext } from "@/app/GlobalShopifyContext"
import ProductCard from "@/components/layout/ProductCard"
import { Loader, LoaderCircle } from "lucide-react"
import { useContext } from "react"
import InfiniteScroll from "react-infinite-scroll-component"

export default function  MainCollection(){
const {    
    ProductHasNextPage,
    ProductsFetchNextPage,    
     ProductsIsLoading,
   allFlattennedProducts
  }=useContext(GlobalAppContext)
  const firstProduct=allFlattennedProducts && allFlattennedProducts.length>0?allFlattennedProducts[0]:null;

  return (
    <div className="w-full h-full flex flex-col">
       <h4>Standard</h4>
        {ProductsIsLoading?
          <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
                <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
        </div>:
          <div className="w-full h-full flex flex-col bg-white">            
           {firstProduct?
           <div className="w-full h-full flex flex-col">
            <ProductCard product={firstProduct}/>
           </div>
           :
           <div>
            <h3>Sorry there are no cardigans currently</h3>
           </div>
           }
          </div>
        }
    </div>
  )
}