import React from 'react'
import { BiBook, BiLink, BiVideo } from 'react-icons/bi'
import { MdEco } from 'react-icons/md'
import BoxTest from '../Helper/BoxTest'
import Image from 'next/image'

const benefits = [
 {
    title: 'Cost-Effective option',
    description: 'Ebooks Tend to be more affordable than printed books, making them a cost-effective option for readers.',
    icon: <BiVideo className='h-6 w-6 text-white'/>
 },
 {
    title: 'Convenience and Portability',
    description: 'Ebooks can be easily stored on devices, allowing readers to carry an entire library with them.',
    icon: <MdEco className='h-6 w-6 text-white'/>
 },
 {
    title: 'Instant Access',
    description: 'Readers can purchase and download ebooks instantly, eliminating the need to visit a bookstore.',
    icon: <BiBook className='h-6 w-6 text-white'/>
 },
 {
    title: 'Environmentally Friendly',
    description: 'Ebooks reduce the need for paper, contributing to environmental conservation.',
    icon: <BiLink className='h-6 w-6 text-white'/>
 }
]

const Benefits = () => {
  return (
    <div className='pt-16 pb-16'>
        <div className='py-16 px-4 w-[90%] md:w-[80%] mx-auto text-center '>
            {/* Box text */}
            <div className='w-fit mx-auto mb-4'>
                <BoxTest text='Benefits'/>
            </div>
            <h1 className='text-2xl mb-6 md:text-4xl font-extrabold text-blue-950' style={{ color: 'var(--foreground)' }}>
                Why Choose Ebooks?
                </h1>
                 <p className='text-gray-600 text-sm md:text-base font-medium max-w-xl mx-auto mb-8'>
                    Ebooks offer a range of benefits that enhance the reading experience. From cost-effectiveness to environmental sustainability
                </p>
                <div className='mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 items-center'>
                    {/* Left card */}
                <div className='grid gap-6'>
                    {
                    benefits.slice(0, 2).map((benefit, index) => (
                        <div key={index} 
                        className='p-6 bg-white rounded-lg shadow-md text-left border border-gray-200'>
                        <div>
                            <div className='w-12 h-12 mb-4 rounded-full bg-orange-500 flex items-center justify-center'>
                                <span className='text-3xl'>
                                    {benefit.icon}
                                </span>
                            </div>
                            <h3 className='text-lg font-semibold '>{benefit.title}</h3>
                            <p className='text-gray-600 text-sm'>
                                {benefit.description}
                            </p>
                        </div>
                        </div>
                    ))
                }
                </div>
                 {/* Center Image */}
                <div className='flex justify-center'>
                    <Image
                    src="/images/b.jpg"
                    width={900}
                    height={900}
                    alt='image'
                    className='rounded-xl shadow-md'
                    />
                </div>
                {/* Right card */}
                   <div className='grid gap-6'>
                    {
                    benefits.slice(2, 4).map((benefit, index) => (
                        <div key={index} 
                        className='p-6 bg-white rounded-lg shadow-md text-left border border-gray-200'>
                        <div>
                            <div className='w-12 h-12 mb-4 rounded-full bg-orange-500 flex items-center justify-center'>
                                <span className='text-3xl'>
                                    {benefit.icon}
                                </span>
                            </div>
                            <h3 className='text-lg font-semibold '>{benefit.title}</h3>
                            <p className='text-gray-600 text-sm'>
                                {benefit.description}
                            </p>
                        </div>
                        </div>
                    ))
                }
                </div>
                </div>
                {/* Button */}
                <div className='mt-6'>
                    <button className='bg-orange-400 hover:bg-orange-800 py-3 px-8 rounded-lg text-white'>
                                    Read More &rarr;
                    </button>
                </div>
               
                
        </div>
    </div>
  )
}

export default Benefits