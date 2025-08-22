" use client"
import Image from "next/image"
import SmilingWomanImage from "../../assets/SmilingWoman.jpg"
import Link from "next/link"
export default function WomanWearingCardigan(){
  return (
    <div className=" p-3 w-full h-full flex flex-col sm:flex-col md:flex-row lg:flex-row items-center justify-center">
          <div className="relative w-full  sm:w-full md:w-[50%] lg:w-[50%] flex flex-col p-6 gap-3 bg-white rounded-2xl h-[500px] shadow-lg">
            <Image src={SmilingWomanImage} alt={`${SmilingWomanImage}`}   fill
          objectFit="cover"
          className="object-cover transition-opacity duration-1000 rounded-2xl border-slate-300 w-full h-full"/>
          </div>
          <div className="w-full h-full md:w-1/2 sm:w-full  flex flex-col md:text-current space-y-4">
  <p className="text-blue-600 font-medium text-sm uppercase tracking-wide">
    New Winter Collection
  </p>
  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 leading-snug">
    Embrace the Season with Warmth & Style
  </h2>
  <p className="text-gray-600 text-base">
    Discover our cozy, hand-crafted cardigans designed to keep you warm on
    chilly days without compromising on elegance. Soft fabrics, modern cuts,
    and timeless comfort — perfect for layering or wearing on their own.
  </p>
  <p className="text-gray-600 text-base">
    From casual mornings to evening outings, feel confident, comfortable,
    and stylish all season long.
  </p>
  <button className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
    <Link href="/collections"></Link>
    Shop the Collection 
  </button>
</div>

    </div>
  )
}