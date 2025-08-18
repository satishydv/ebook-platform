import BoxTest from '@/components/Helper/BoxTest'
import React from 'react'
import Slider from './Slider'

const BestSelling = () => {
  return (
    <div className='pt-1 pb-6'>
        <div className='py-16 px-4 w-[90%] md:w-[80%] mx-auto text-center '>
            {/* Box text */}
            <div className='w-fit mx-auto mb-4'>
                <BoxTest text='Best Selling Books'/>
            </div>
            <h1 className='text-2xl mb-6 md:text-4xl font-extrabold text-blue-950' style={{ color: 'var(--foreground)' }}>
                Discover Our Best Sellers
                </h1>
                 <p className='text-gray-600 text-sm md:text-base font-medium max-w-xl mx-auto mb-8'>
                    Explore our curated selection of best-selling books that have captured the hearts of readers worldwide. From timeless classics to contemporary masterpieces, find your next great read.
                </p>
                <div className='mt-16'>
                    {/* Slider component */}
                    <Slider />
                    </div>
        </div>
    </div>
  )
}

export default BestSelling