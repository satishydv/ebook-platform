import React from 'react'

type Props = {
    text: string;
};

const BoxTest = ({text}: Props) => {
  return (
    <div>
        <p className='text-sm sm:text-base rounded-lg font-bold text-white px-4 py-1 bg-orange-600 w-fit'>
            {text}
        </p>
    </div>
  )
}

export default BoxTest