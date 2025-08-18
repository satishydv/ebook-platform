'use client'
import Image from 'next/image';
import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 3000, min: 1324 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};

const images = ["s1.jpg", "s2.jpg", "s3.jpg", "s4.jpg", "s5.jpg", "s6.jpg"];

const Slider = () => {
  return (
    <Carousel
  swipeable={false}
  draggable={false}
  showDots={true}
  responsive={responsive}
  // ssr={true} // means to render carousel on server-side.
  infinite={true}
  autoPlay={true}
  autoPlaySpeed={1000}
  keyBoardControl={true}
>
  {
    images.map((image, index) => (
      <div key={index} className="h-[500px] m-3 relative">
        <Image
        src={`/images/${image}`}
        alt="slider image"
        width={500}
        height={500}
        className="w-full h-full object-cover rounded-lg"
        />
        <div className="absolute bottom-0 p-4 text-white text-lg font-bold bg-orange-500 w-full">
          Book Name {index + 1}
        </div>
      </div>
    ))
  }
</Carousel>
  )
}

export default Slider