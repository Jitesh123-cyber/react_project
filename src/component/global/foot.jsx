import React from 'react'
import { Link } from 'react-router-dom'

const foot = () => {
  return (
    <footer className='border-t border-slate-200 bg-[#003b5c] text-white'>
      <div className='mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10'>
        <div>
          <h3 className='text-xl font-semibold'>Viwhals</h3>
          <p className='mt-2 max-w-md text-sm text-slate-300'>Creating polished web experiences with modern design and dependable support.</p>
        </div>
        <div className='flex flex-wrap gap-4 text-sm text-slate-300'>
          <Link to='/' className='hover:text-white'>Home</Link>
          <Link to='/about' className='hover:text-white'>About</Link>
          <Link to='/contact' className='hover:text-white'>Contact</Link>
        </div>
      </div>
    </footer>
  )
}

export default foot