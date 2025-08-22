"use client";
import { Menu} from "lucide-react";
import { IoMdHome } from "react-icons/io";
import { HiInformationCircle } from "react-icons/hi2";
import React, { useState } from "react";
import Link from "next/link";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { BiColor } from "react-icons/bi";
export default function NavBar() { 
  const [isMenuOpen,setIsMenuOpen ]=useState<boolean>(false)  

const urlEndValues=[
    {
        value:"search",
        icon:FaSearch
      },
    {
        value:"cart",
        icon:FaShoppingCart
      },

]
  const urlValues=[
      {
        value:"all",
        icon:IoMdHome
      },
      {
        value:"standard",
        icon:HiInformationCircle
      },
      {
        value:"show-color-variations",
        icon:BiColor
      }      
  ]  
  
  return (
    <nav className=" w-full h-full  flex items-between justify-between bg-white">
      <div className=" flex items-center justify-center">
        {/* Logo */}
        <div className="text-xl font-bold text-gray-800">
          CTRECRUITING
        </div>
      </div>

      <div className="
      h-full sm:w-full md:w-full   flex flex-col lg:hidden w-full space-x-2 items-end justify-end"
      
      >
        
        <button className="text-gray-600 lg:hidden" onClick={()=>setIsMenuOpen(!isMenuOpen)}>
          <Menu className="w-6 h-6 "/>
        </button>
        <div className="lg:hidden">
           {isMenuOpen &&
        <div className="w-full h-full flex flex-col bg-white ">
          <button className="w-full h-full text-black" onClick={()=>setIsMenuOpen(!isMenuOpen)}>X</button>
          {urlValues.map((item,index)=>{
            const Icon=item.icon
            return (
              <div key={index} className=" flex flex-row space-x-1">              
              <Icon className="w-8 h-8 rounded-lg hover:text-blue-500 p-2"/>
              <Link href={`/collections/${item.value}`} className="text-gray-700 text-sm hover:text-blue-500">{item.value}</Link>
             </div>
            )
          }
             
            )}
            {urlEndValues.map((item,index)=>{
            const Icon=item.icon
            return (
              <div key={index} className=" flex flex-row space-x-1">              
              <Icon className="w-8 h-8 rounded-lg hover:text-blue-500 p-2"/>
              <Link href={`/collections/${item.value}`} className="text-gray-700 text-sm hover:text-blue-500">{item.value}</Link>
             </div>
            )
          }
             
            )}
        </div>
        
        }
        </div>
      </div>
      <div className="hidden lg:flex lg:flex-row lg:items-center lg:space-x-4"
      //  w-full  mb-5 flex-row sm:flex-row md:flex-row lg:flex-row hidden lg:flex mt-8
      >
        {/* hidden lg:flex lg:flex-row lg:items-center lg:space-x-4 */}
        {urlValues.map((item,index)=>{
            const Icon=item.icon
            return (
              <div key={index} className=" flex flex-col space x-1 m-2 mb-4 ">              
                <Icon className="w-6 h-6 rounded-lg hover:text-blue-500"/>
                <Link href={`/collections/${item.value}`} className="text-gray-700 text-sm hover:text-blue-500">{item.value==="show-color-variations"?"color":`${item.value}`}</Link>
             </div>
            )
          }
             
            )}
        {urlEndValues.map((item,index)=>{
            const Icon=item.icon
            return (
              <div key={index} className=" flex flex-col space x-1 m-2 mb-4 ">              
                <Icon className="w-6 h-6 rounded-lg hover:text-blue-500"/>
                {/* <Link href={item.value} className="text-gray-700 text-sm hover:text-blue-500">{item.value}</Link> */}
             </div>
            )
          }
             
            )}
      </div>     
    
    </nav>
  );
}
