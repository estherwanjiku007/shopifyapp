"use client"
import React, { useContext } from "react";
import { GlobalAppContext } from "./GlobalShopifyContext";
import HeroSection from "./HeroSection";
import InfiniteScroll from "react-infinite-scroll-component";
import { LoaderCircle } from "lucide-react";
import ProductCard from "@/components/layout/ProductCard";
import { Product } from "../../types/types";
import WomanWearingCardigan from "@/components/layout/WomanWearingCardigan";
import MarketingSections from "@/components/layout/slidigPictures";

export default function Home() {
  const {
     ProductsIsLoading,
    allFlattennedProducts}=useContext(GlobalAppContext)    
    const firstProduct=allFlattennedProducts && allFlattennedProducts.length && allFlattennedProducts.length>0?allFlattennedProducts[0]:null
    return (    
    <div className="w-full h-full flex flex-col bg-slate-200">   
    <HeroSection/> 
    <div className="w-full h-full flex flex-col">
      {ProductsIsLoading?
     <div className="w-full p-3 h-full flex flex-col items-center justify-center gap-2">
       <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
      </div>
      :
      <div className="w-full h-full flex items-center space-x-2">
         {firstProduct?
         <ProductCard product={firstProduct}/>:
         <h4>Sorry no image found</h4>
         }
       </div>
      }
    </div>
    <WomanWearingCardigan/>
    <MarketingSections/>
    </div>
  );
}
