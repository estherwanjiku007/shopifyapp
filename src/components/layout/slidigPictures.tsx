"use client";
import React, { useState, useEffect } from "react";

import Image from "next/image";

// import "./HeroSection.css";
export default function MarketingSections() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const pictures :string[]=[
    "https://media.istockphoto.com/id/882354846/photo/portrait-of-a-young-woman.jpg?s=1024x1024&w=is&k=20&c=ddn7kgWy-fUHPqLOWg5QPvOU49GJcvAQcqfmFzqoJh4=",
    "https://media.istockphoto.com/id/481090958/photo/the-season-for-snuggly-sweaters.webp?a=1&b=1&s=612x612&w=0&k=20&c=nUqkLjj1LAC1kFYm74uTK7ZUCpo5qO5bL1jQEBRR5wM=",
    "https://media.istockphoto.com/id/498772018/photo/portrait-of-beautiful-blond-woman.webp?a=1&b=1&s=612x612&w=0&k=20&c=rZKAmTlgr4udsHc94QX2jlRpYG5z32aZoHtEMiv32c0=",
    "https://media.istockphoto.com/id/498772018/photo/portrait-of-beautiful-blond-woman.webp?a=1&b=1&s=612x612&w=0&k=20&c=rZKAmTlgr4udsHc94QX2jlRpYG5z32aZoHtEMiv32c0=",
    "https://media.istockphoto.com/id/1846939399/photo/smiling-woman-in-beige-sweater-mittens-and-hat-against-beige.jpg?s=612x612&w=0&k=20&c=8V4ONCrbqzwL6M15qkV34CAaaZGM6-V_mEL0a-rLNAk="
]
    
  

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % pictures.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, [pictures.length]);

  return (
    <div className="hero-container relative w-full h-full overflow-hidden">
      <div className="relative w-full h-[500px] mx-2">
        <Image
          src={pictures[1]}
          alt={`Slide ${0 + 1}`}  
          fill          
          className="object-cover transition-opacity duration-1000 rounded-lg border-slate-300"
        />
        <div className="absolute inset-0 flex items-center bg-black-40 text-gray-800 text-4xl font-bold p-4 justify-center">
          Walk in style when you purchase the best cardigans for women
          <br />
         using the most affordable prices in the maket
        </div>
      </div>
    </div>
  );
}