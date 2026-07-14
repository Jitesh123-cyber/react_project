import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoHome } from 'react-icons/io5'
import { GrContact } from 'react-icons/gr'
import { AiFillSwitcher } from 'react-icons/ai'
import { AiFillDatabase } from 'react-icons/ai'
import { FaBars } from 'react-icons/fa'
import logopng from '../../assets/viwhals logo.png'
import Panel from './Panel'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <nav>
        <div
          className='flex w-full items-center rounded-b-lg'
          style={{ background: 'linear-gradient(to bottom, #0096c7, #caf0f8)' }}
        >
          <div className='ml-15 mb-0 mt-0 h-20 w-25 overflow-hidden rounded-2xl'>
            <img
              className='h-full w-full rounded-xl object-contain'
              src={logopng}
              alt='Viwhals logo'
            />
          </div>
          <div className='ml-100 flex w-100 items-center justify-around font-bold font-style-italic text-white text-shadow-indigo-200'>
            <Link to='/'><IoHome />Home</Link>
            <Link to='/contact'><GrContact />Contact</Link>
            <Link to='/about'><AiFillSwitcher />About</Link>
          </div>
          <div className='ml-120 flex items-center text-2xl text-white'>
            <button type='button' onClick={() => setIsOpen(true)} className='rounded-full bg-white/20 p-3 transition hover:bg-white/30'>
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      <Panel isOpen={isOpen} onClose={() => setIsOpen(false)} title='Quick Menu' />
    </>
  )
}

export default Nav