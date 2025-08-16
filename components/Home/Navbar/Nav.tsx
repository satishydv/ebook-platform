"use client"
import Logo from '@/components/Helper/Logo'
import React, { useEffect, useState } from 'react'
import { navLinks } from '@/constant/constant'
import Link from 'next/link'
import { FiDownload } from 'react-icons/fi'
import { HiBars3BottomRight } from 'react-icons/hi2'
import ThemeToggle from '@/components/Helper/ThemeToggle'

type Props = {
  openNav: () => void;
}

const Nav = ({openNav}:Props) => {
  const [navBg, setNavBg] = useState(false);

  

useEffect(() => {
  const handler = () => {
    if (window.scrollY > 90) {
      setNavBg(true);
    } else {
      setNavBg(false);
    }
  };
  window.addEventListener('scroll', handler);
  return () => {
    window.removeEventListener('scroll', handler);
  };
}, []);

  return (
    <div className={`transition-all ${navBg ? 'bg-white dark:bg-black shadow-md' : 'bg-transparent dark:bg-transparent'} duration-200 h-[12vh] z-[100] fixed w-full`}>
      <div className='flex items-center justify-between h-full w-full mx-auto'>
        <Logo/>
        {/* NAVLINKS */}
        <div className='hidden md:flex items-center space-x-6'>
          {navLinks.map((link) => {
            return (
              <Link
              href={link.url}
              key={link.id}
              className='text-gray-800 hover:text-orange-500 font-semibold transition-all duration-200'
              style={{ color: 'var(--foreground)' }}
              >
              {link.label}
              </Link>
            )
          })
          }
        </div>
        {/* buttons */}
        <div className='flex items-center space-x-4'>
            <a href="#_" className=" rounded px-5 py-2.5 overflow-hidden group bg-orange-500 relative hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-orange-400 transition-all ease-out duration-300">
    <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
    <span className="relative flex z-20 items-center text-sm">
      <FiDownload className='mr-3 h-5 w-5'/>
      Download</span>
</a>
{/* theme */}
<ThemeToggle/>
{/* Burger Menu */}
<HiBars3BottomRight 
onClick={openNav}
className='h-8 w-8 cursor-pointer text-orange-500 md:hidden'/>
        </div>
      </div>
     
    </div>
  )
}

export default Nav