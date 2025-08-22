"use client";

import { useContext } from "react";
import HotelCard from "./HotelCard";
import {  ArrowRightIcon, LoaderCircle} from "lucide-react";

import { GlobalAppContext } from "@/app/GlobalContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function HotelCardType() {
  //Shows the different hotel types
  
  const {allFlattennedHotels,fetchHotelIsLoading}=useContext(GlobalAppContext)
  const slicedHotels=allFlattennedHotels && allFlattennedHotels.length>4?allFlattennedHotels.slice(0,4):allFlattennedHotels
 
const router=useRouter()
  
  
  
  return (
    <div className=" w-full h-full flex flex-col space-x-2 border rounded-lg my-4">      
      <div className="w-full h-full flex flex-col">
                
          <div className="w-full h-full flex flex-col justify-between space-y-4">
               
            <div className=" w-full h-full flex flex-col">
              <div className="w-full h-full flex flex-col" onClick={()=>router.push("/Hotels")}>
                  <button className="bg-blue-500 rounded-lg w-16 h-6 mt-2 flex flex-col items-center justify-center">
                           <ArrowRightIcon className=" w-12 h-4 mt-2"/>                           
                  </button>
                  <Link href={`/Hotels`} className=" text-gray-700 hover:text-blue-500">View Hotels</Link>                       
              </div>
               {fetchHotelIsLoading?
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                            <LoaderCircle className="w-12 h-12 rounded-full animate-spin text-blue-500 mt-4 "/>
                  </div>:
                  <div className="w-full h-full flex flex-col">
                    {slicedHotels && slicedHotels.length>0?
                      <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-x-2 ">
                        {slicedHotels.map((hotel)=><div className="w-full h-full p-3 hover:scale-105 " key={hotel._id}>
                          <HotelCard hotel={hotel}/>
                        </div>)}
                      </div>:
                      <div></div>
                    }
                  </div>
               }
            </div>
    </div>
     </div>   
      
    </div>
  
  );
}
