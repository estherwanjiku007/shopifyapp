"use client";
import React, { useState, useEffect } from "react";

import Image, { StaticImageData } from "next/image";
import Image1 from "../assets/image1.jpg"
import Image2 from "../assets/image2.jpg"
import Image3 from "../assets/image3.jpg"
export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
const images:StaticImageData[]=[
Image1,Image2,Image3,
]
  const hotels = [
    {
      title: "Luxury Grand Palace",
      type: "Luxury",
      availableRooms: 5,
      totalRooms: 20,
      bookedRooms: [101, 102],
      city: "Los Angeles",
      state: "California",
      zipCode: 90001,
      country: "USA",
      lat: 34.0522,
      long: -118.2437,
      floors: 5,
      parking: 10,
      features: ["Free Wi-Fi", "Swimming Pool", "Spa", "Gym", "24/7 Service"],
      images: [
        "https://plus.unsplash.com/premium_photo-1661903136240-a97367001a64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwaG90ZWxzfGVufDB8fDB8fHww",
      ],
      videos: [
        "https://plus.unsplash.com/premium_photo-1661903136240-a97367001a64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwaG90ZWxzfGVufDB8fDB8fHww",
      ],
      rooms: [
        {
          roomNo: 101,
          price: 250,
          bathRooms: 2,
          bedrooms: 3,
          children: 2,
          features: ["Balcony", "TV", "Air Conditioning"],
          imageUrl: [
            "https://plus.unsplash.com/premium_photo-1661962495669-d72424626bdc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
          ],
          isBooked: true,
        },
        {
          roomNo: 103,
          price: 260,
          bathRooms: 2,
          bedrooms: 3,
          children: 2,
          features: ["Jacuzzi", "King Bed"],
          imageUrl: [
            "https://images.unsplash.com/photo-1669043962136-224323f6fa1a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
          ],
          isBooked: false,
        },
      ],
    },

    {
      title: "Urban Retreat Hotel",
      type: "Boutique",
      availableRooms: 4,
      totalRooms: 12,
      bookedRooms: [201],
      city: "Chicago",
      state: "Illinois",
      zipCode: 60601,
      country: "USA",
      lat: 41.8781,
      long: -87.6298,
      floors: 3,
      parking: 5,
      features: ["Rooftop Bar", "City View", "Pet Friendly"],
      images: [
        "https://images.unsplash.com/photo-1563573143765-fb9f46ff7e45?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
      ],
      videos: [
        "https://images.unsplash.com/photo-1563573143765-fb9f46ff7e45?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
      ],
      rooms: [
        {
          roomNo: 201,
          price: 180,
          bathRooms: 1,
          bedrooms: 2,
          children: 1,
          features: ["City View", "Smart TV"],
          imageUrl: [
            "https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
          ],
          isBooked: true,
        },
        {
          roomNo: 202,
          price: 190,
          bathRooms: 1,
          bedrooms: 2,
          children: 1,
          features: ["Mini Bar", "Balcony"],
          imageUrl: [
            {
              protocol: "https",
              hostName: "plus.unsplash.com",
              pathName:
                "https://plus.unsplash.com/premium_photo-1661964402307-02267d1423f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
            },
          ],
          isBooked: false,
        },
      ],
    },

    {
      title: "Coastal View Resort",
      type: "Resort",
      availableRooms: 10,
      totalRooms: 30,
      bookedRooms: [301, 302],
      city: "Miami",
      state: "Florida",
      zipCode: 33101,
      country: "USA",
      lat: 25.7617,
      long: -80.1918,
      floors: 6,
      parking: 20,
      features: ["Beach Access", "Infinity Pool", "All-Inclusive"],
      images: [
        "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
      ],
      videos: [
        "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
      ],
      rooms: [
        {
          roomNo: 301,
          price: 300,
          bathRooms: 2,
          bedrooms: 3,
          children: 2,
          features: ["Ocean View", "Private Pool"],
          imageUrl: [
            {
              protocol: "https",
              hostName: "images.unsplash.com",
              pathName:
                "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
            },
          ],
          isBooked: true,
        },
        {
          roomNo: 303,
          price: 280,
          bathRooms: 2,
          bedrooms: 3,
          children: 2,
          features: ["Cabana Access", "Luxury Bed"],
          imageUrl: [
            {
              protocol: "https",
              hostName: "images.unsplash.com",
              pathName:
                "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
            },
          ],
          isBooked: false,
        },
      ],
    },

    {
      title: "Mountain Escape Lodge",
      type: "Lodge",
      availableRooms: 5,
      totalRooms: 15,
      bookedRooms: [],
      city: "Aspen",
      state: "Colorado",
      zipCode: 81611,
      country: "USA",
      lat: 39.1911,
      long: -106.8175,
      floors: 2,
      parking: 8,
      features: ["Fireplace", "Hiking Trails", "Hot Tub"],
      images: [
        "https://plus.unsplash.com/premium_photo-1661929519129-7a76946c1d38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bHV4dXJ5JTIwaG90ZWxzfGVufDB8fDB8fHww",
      ],
      videos: [
        "https://plus.unsplash.com/premium_photo-1661929519129-7a76946c1d38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bHV4dXJ5JTIwaG90ZWxzfGVufDB8fDB8fHww",
      ],
      rooms: [
        {
          roomNo: 401,
          price: 160,
          bathRooms: 1,
          bedrooms: 2,
          children: 1,
          features: ["Fireplace", "Mountain View"],
          imageUrl: [
            "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
          ],
          isBooked: false,
        },
        {
          roomNo: 402,
          price: 170,
          bathRooms: 1,
          bedrooms: 2,
          children: 2,
          features: ["Wood Interior", "Private Deck"],
          imageUrl: [
            "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGx1eHVyeSUyMGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D",
          ],
          isBooked: false,
        },
      ],
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % hotels.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [hotels.length]);

  return (
    <div className="hero-container relative w-full h-full overflow-hidden">
      <div className="relative w-full h-[500px] mx-2">
        <Image
          src={images[currentIndex]}
          alt={`${images[currentIndex]}`}
          fill
          objectFit="cover"
          className="object-cover transition-opacity duration-1000 rounded-lg border-slate-300"
        />
        <div className="absolute inset-0 flex items-center bg-black-40 text-gray-800 text-4xl font-bold p-4 justify-center">
          Welcome to  CTrecruting.
          <br />
          Wrap yourself in warmth and style with our latest women’s cardigans.
    Designed for comfort, crafted with care, and perfect for layering—
    these timeless pieces keep you chic even on the chilliest days.
        </div>
      </div>
    </div>
  );
}