import React from 'react'
import Image from 'next/image'
import BoxTest from '../Helper/BoxTest'
import { BiCheck } from 'react-icons/bi'

const About = () => {
  return (
    <div className='pt-16 pb-16 ' style={{ color: 'var(--foreground)' }}>
        <div className='w-[90%] md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-5 gap-14'>
          {/* Image section */}
          <div className='md:col-span-2'>
           <Image
           src="/images/about.jpg"
           alt="about"
           width={500}
           height={500}
           className="rounded-xl"
           />
          </div>
            {/* Text section */}
            <div className='md:col-span-3 flex flex-col gap-6 justify-center'>
              <BoxTest text="About us"/>
               <h1 className='text-2xl md:text-4xl font-extrabold text-blue-950' style={{ color: 'var(--foreground)' }}>
                    Discover the World of Digital Books with Us
                </h1>
                 <p className='text-gray-600 text-sm md:text-base font-medium'>
                    Dive into a world of knowledge and imagination with our extensive collection of digital books. Whether you're looking for the latest bestsellers or timeless classics, we have something for every reader. Enjoy the convenience of reading anytime, anywhere with our user-friendly platform.
                </p>
                {/* List section */}
                <ul className='space-y-5 mt-10'>
                    <li className='flex items-center gap-2'>
                      <BiCheck className='text-orange-800 w-7 h-7' />
                      <span className='text-gray-800 text-sm md:text-base font-semibold' style={{ color: 'var(--foreground)' }}>Wide range of genres and titles</span>
                    </li>
                    <li className='flex items-center gap-2'>
                      <BiCheck className='text-orange-800 w-7 h-7' />
                      <span className='text-gray-800 text-sm md:text-base font-bold' style={{ color: 'var(--foreground)' }}>User-friendly interface for easy navigation</span> 
                    </li>
                    <li className='flex items-center gap-2'>
                      <BiCheck className='text-orange-800 w-7 h-7' />
                      <span className='text-gray-800 text-sm md:text-base font-semibold' style={{ color: 'var(--foreground)' }}>Access to exclusive content and author interviews</span>
                    </li>
                    <li className='flex items-center gap-2'>
                      <BiCheck className='text-orange-800 w-7 h-7' />
                      <span className='text-gray-800 text-sm md:text-base font-semibold' style={{ color: 'var(--foreground)' }}>Regular updates with new releases</span>
                    </li>
                </ul>
                {/* Button section */}
                <div className='mt-2'>
                    <a href="#_" className=" rounded px-5 py-2.5 overflow-hidden group bg-green-500 hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300">
    <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
    <span className="relative">Read More  &rarr;</span>
</a>
                </div>
            </div>
        
        </div>
       
    </div>
  )
}

export default About