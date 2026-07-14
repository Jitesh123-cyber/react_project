import React from 'react'
import { Link } from 'react-router-dom'

const Panel = ({ isOpen, onClose, title = 'Menu' }) => {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
      />

      <div
        className={`fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-[#f7fbff] shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className='flex items-center justify-between border-b border-slate-200 p-5'>
          <h3 className='text-lg font-semibold text-slate-900'>{title}</h3>
          <button
            type='button'
            onClick={onClose}
            className='rounded-full bg-slate-100 px-3 py-2 text-slate-700 transition hover:bg-slate-200'
          >
            ✕
          </button>
        </div>

        <div className='space-y-3 p-5'>
          <Link to='/' onClick={onClose} className='block rounded-2xl bg-white px-4 py-3 font-medium text-slate-700 shadow-sm'>Home</Link>
          <Link to='/about' onClick={onClose} className='block rounded-2xl bg-white px-4 py-3 font-medium text-slate-700 shadow-sm'>About</Link>
          <Link to='/contact' onClick={onClose} className='block rounded-2xl bg-white px-4 py-3 font-medium text-slate-700 shadow-sm'>Contact</Link>
        </div>
      </div>
    </>
  )
}

export default Panel
