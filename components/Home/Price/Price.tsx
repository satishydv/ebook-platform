import BoxTest from '@/components/Helper/BoxTest'
import React from 'react'

const plans = {
    basic: {
        price: 9.99,
        features: [
        "Access to basic content",
        "Limited downloads",
        "Email support",
        "Monthly updates"
        ]
    },
    premium: {
        price: 19.99,
        features: [
        "Access to all content",
        "Unlimited downloads",
        "Priority email support",
        "Weekly updates",
        ]
    },
    pro: {
        price: 29.99,
        features: [
        "Access to exclusive content",
        "Unlimited downloads",
        "24/7 support",
        "Daily updates",
        ]
    }
}

const Price = () => {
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
                {/* Price cards */}
                <div className='mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 '>
                   {
                     Object.entries(plans).map(([key, plan], index) =>(
                       <div key={key} className='bg-white border border-gray-200 rounded-lg p-6 shadow-sm h-[500px] flex flex-col'>
                         <h3 className='text-xl font-bold text-gray-800 mb-8 capitalize '>
                           {key === 'basic' ? 'Basic Plan' : key === 'premium' ? 'Advanced Plan' : 'Premium Plan'}
                         </h3>
                         <div className='mb-6'>
                           <span className='text-4xl mb-6 font-bold text-orange-500'>${plan.price}</span>
                           <span className='text-gray-600 text-sm'>/ month</span>
                         </div>
                         <div className='space-y-3 mb-6 flex-1'>
                           {plan.features.map((feature, featureIndex) => (
                             <div key={featureIndex} className={`${featureIndex < plan.features.length - 1 ? 'border-b border-gray-100' : ''} pb-2`}>
                               <p className='text-gray-500 text-xl font-bold'>{feature}</p>
                             </div>
                           ))}
                         </div>
                         <button className='w-full bg-gray-800 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors mt-auto'>
                           Download
                         </button>
                       </div>
                     ))
                   }
                </div>
                
               
        </div>
    </div>
  )
}

export default Price