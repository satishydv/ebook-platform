import BoxTest from '@/components/Helper/BoxTest'
import React from 'react'
import ReviewSlider from './ReviewSlider'

const Review = () => {
  return (
    <div className='pt-16 pb-16'>
        <div className='text-center'>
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
        </div>
            {/* slider */}
            <div className='w-[80%] mx-auto mt-16'>
                <ReviewSlider/>
            </div>
    </div>
  )
}

export default Review