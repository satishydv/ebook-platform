import React from 'react'
import BoxTest from '../Helper/BoxTest'
import Image from 'next/image'

const Hero = () => {
  return (
    <div className='relative w-full h-screen flex justify-center flex-col'>
        <div className='w-[90%] md:w-[80%] mx-auto items-center grid grid-cols-1 md:grid-cols-2 gap-10'>
            {/* Text content */}
            <div className='flex flex-col gap-6'>
                <BoxTest text='digital Book'/>
                {/* Heading */}
                <h1 className='text-2xl md:text-4xl font-extrabold text-blue-950' style={{ color: 'var(--foreground)' }}>
                    Discover the Future of Reading with Our <span className='text-orange-500'>Digital Books</span>
                </h1>
                <p className='text-gray-600 text-sm md:text-base font-medium'>
                    Dive into a world of knowledge and imagination with our extensive collection of digital books. Whether you're looking for the latest bestsellers or timeless classics, we have something for every reader. Enjoy the convenience of reading anytime, anywhere with our user-friendly platform.
                </p>
                {/* Buttons */}
                <div className='flex flex-col sm:flex-row gap-4 w-fit'>
                    {/* Button 1 */}
                <a href="#_" className="relative px-10 py-3 font-medium text-white transition duration-300 bg-rose-800 rounded-md hover:bg-green-500 ease">
    <span className="absolute bottom-0 left-0 h-full -ml-2">
        <svg viewBox="0 0 487 487" className="w-auto h-full opacity-100 object-stretch" xmlns="http://www.w3.org/2000/svg"><path d="M0 .3c67 2.1 134.1 4.3 186.3 37 52.2 32.7 89.6 95.8 112.8 150.6 23.2 54.8 32.3 101.4 61.2 149.9 28.9 48.4 77.7 98.8 126.4 149.2H0V.3z" fill="#FFF"></path></svg>
    </span>
    <span className="absolute top-0 right-0 w-12 h-full -mr-3">
        <svg viewBox="0 0 487 487" className="object-cover w-full h-full" xmlns="http://www.w3.org/2000/svg"><path d="M487 486.7c-66.1-3.6-132.3-7.3-186.3-37s-95.9-85.3-126.2-137.2c-30.4-51.8-49.3-99.9-76.5-151.4C70.9 109.6 35.6 54.8.3 0H487v486.7z" fill="#FFF"></path></svg>
    </span>
    <span className="relative">Download Now</span>
</a>
                    {/* Button 2 */}
                    <a href="#_" className="relative px-10 py-3 font-medium text-white transition duration-300 bg-green-600 rounded-md hover:bg-blue-500 ease">
                        <span className="absolute bottom-0 left-0 h-full -ml-2">
                            <svg viewBox="0 0 487 487" className="w-auto h-full opacity-100 object-stretch" xmlns="http://www.w3.org/2000/svg"><path d="M0 .3c67 2.1 134.1 4.3 186.3 37 52.2 32.7 89.6 95.8 112.8 150.6 23.2 54.8 32.3 101.4 61.2 149.9 28.9 48.4 77.7 98.8 126.4 149.2H0V.3z" fill="#FFF"></path></svg>
                        </span>
                        <span className="absolute top-0 right-0 w-12 h-full -mr-3">
                            <svg viewBox="0 0 487 487" className="object-cover w-full h-full" xmlns="http://www.w3.org/2000/svg"><path d="M487 486.7c-66.1-3.6-132.3-7.3-186.3-37s-95.9-85.3-126.2-137.2c-30.4-51.8-49.3-99.9-76.5-151.4C70.9 109.6 35.6 54.8.3 0H487v486.7z" fill="#FFF" ></path></svg>
                        </span>
                        <span className="relative">Browse Books</span>
                    </a>
                </div>
            </div>
            {/* Image content */}
            <div className='justify-center items-center hidden lg:flex
            '>
                <Image
                src={'/images/hero.jpg'}
                alt='Hero Image'
                width={500}
                height={500}
                className='rounded-t-full'
                />
            </div>

        </div>
    </div>
  )
}

export default Hero