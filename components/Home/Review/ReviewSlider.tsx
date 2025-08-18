"use client";
import React from 'react'

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import ReviewCard from './ReviewCard';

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

const ReviewSlider = () => {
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
      <div>
        <ReviewCard name='john doe' role='teacher' image='/images/user1.jpg'/>
      </div>
      <div>
        <ReviewCard name='Abhishek' role='teacher' image='/images/user2.jpg'/>
      </div>
      <div>
        <ReviewCard name='john doe' role='teacher' image='/images/user3.jpg'/>
      </div>
      <div>
        <ReviewCard name='john doe' role='teacher' image='/images/user4.jpg'/>
      </div>
      <div>
        <ReviewCard name='john doe' role='teacher' image='/images/user1.jpg'/>
      </div>
    </Carousel>
  )
}

export default ReviewSlider