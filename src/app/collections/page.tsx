"use client"
import { useContext } from "react";
import { GlobalAppContext } from "../GlobalShopifyContext";
import {  LoaderCircle } from "lucide-react";
import ProductCard from "@/components/layout/ProductCard";
export default function CollectionsPage(){
  const {
     
     ProductsIsLoading,
   allFlattennedProducts
  }=useContext(GlobalAppContext)
  const firstProduct=allFlattennedProducts && allFlattennedProducts.length>0?allFlattennedProducts[0]:null
  return (
    <div className="w-full h-full flex flex-col">
        {ProductsIsLoading?
          <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
                <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
        </div>:
          <div className="w-full h-full flex flex-col bg-white">
            <h4 className=" p-2 text-gray-800 font-semibold text-2xl flex items-center justify-center">Collections</h4>
            {
                firstProduct ?
                <ProductCard product={firstProduct}/>:
                <h4>Sorry no product found</h4>
            
            }
          </div>
        }
    </div>
  )
}
