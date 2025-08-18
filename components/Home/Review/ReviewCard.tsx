import React from 'react'
import Image from 'next/image';

interface Props {
  image: string;
  name: string;
  role: string;
}
const ReviewCard = ({image,name,role}: Props) => {
  return (
    <div>
        <div className='flex items-center space-x-6'>
            <Image
                src={image}
                alt={name}
                width={100}
                height={100}
                className='w-16 h-16 rounded-full object-cover'
            />
            <div>
                <h2 className='text-lg font-semibold text-blue-950'>{name}</h2>
                <p className='text-gray-600 text-sm'>{role}</p>
            </div>
        </div>
        <p className='mt-4 text-gray-700 text-sm w-[80%]'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
    </div>
  )
}

export default ReviewCard