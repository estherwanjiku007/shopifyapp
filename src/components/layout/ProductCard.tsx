"use client";
import { Product } from "../../../types/types";
import {
    Link as LucideLink,
  ShoppingCart,
  OptionIcon,  
  HandPlatterIcon
} from "lucide-react";
import Link from "next/link";
import ProductImageCard from "./ProductImageCard";
export default function ProductCard({ product}: { product:Product }) { 
  const totalVariants=product && product.variants.length?product.variants.length:null
  const slicedOptions=product && product.options.length>=4?product.options.slice(0,3):product.options
  const slicedProductImages=product && product.images && product.images.length>=4?product.images.slice(0,4):product.images
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-[1.02] w-full h-full">      
      <div className="relative h-full w-full">    
     {slicedProductImages && slicedProductImages && slicedProductImages.length>0?
        <div className="w-full h-full flex flex-col">
           {slicedProductImages && slicedProductImages.length>0?
             <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {/* {slicedProductImages.map(((productImage,index)=><ProductImageCard key={index} productImage={productImage} className="w-[95%] h-full flex items-center justify-center" />))} */}
               {slicedProductImages.map((image,index)=>(
                <div className="w-full h-full "  key={index}>
                    <ProductImageCard productImage={image}/>
                     <div className="p-4 space-y-3">
        <div className="w-full h-full flex flex-row space-x-4">
          <h2 className="text-lg font-semibold text-gray-800">{product.handle}</h2>
          <div className="w-full h-full flex flex-row p-2 items-center justify-center">
            <LucideLink className=" w-6 h-6 rounded-full text-blue-500"/>
            <Link href={`/collections/${product.id}`} className=" text-blue-500 hover:text-blue-500">View</Link>
          </div>
        </div>

        <div className="flex  flex-col items-center text-sm text-gray-600 space-x-2">
          <OptionIcon className="w-5 h-5 text-gray-500" />
           {slicedOptions && slicedOptions.length>0 && slicedOptions.map((option)=>(
            <span key={option.id} className="text-gray-700 font-bold">{option.name}</span>
           ))}         
        </div>

        <div className="flex justify-between items-center text-sm text-gray-700">
          <div className="flex items-center space-x-1">
            <ShoppingCart className="w-5 h-5 text-blue-500" />
            <span>{product.vendor} Parking</span>
          </div>
          <div className="flex items-center space-x-1">
            {/* < className="w-5 h-5 text-green-500" /> */}
            {totalVariants && <span>{totalVariants} variants Available</span>}
          </div>
        </div>

        <div className="flex flex-row space-x-2  text-sm text-gray-600">
          <div className=" flex flex-row space-x-2 ">
            <HandPlatterIcon className="w-5 h-5 mr-1 text-pink-500" />
            <span>
              {product && product.handle && <span>{product.handle}</span>}
            </span>
          </div>
          <div className=" flex flex-row space-x-2 ">
            <OptionIcon className="w-5 h-5 text-green-500" />
            {slicedOptions && slicedOptions.length && <span>{slicedOptions.length}</span>}
          </div>
        </div>

        
      </div>
                </div>
               ))}
             </div>:
             <div>
                <p>Sorry no image found</p>
             </div>
           }

        </div>
      :<div>
       <h3>Sorry no image found</h3>
      </div>}
   
    </div>
            
      
    </div>
  ) 
}
