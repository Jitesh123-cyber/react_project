import React from 'react'
import Button from './global/Button'

const About = () => {
  return (
    <section className='bg-[#f7fbff] px-6 py-16 text-slate-800 md:px-10'>
      <div className='mx-auto grid max-w-7xl gap-10 rounded-4xl bg-white p-8 shadow-lg md:grid-cols-2 md:p-12'>
        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-[#0096c7]'>About us</p>
          <h2 className='mt-3 text-3xl font-bold text-slate-900 md:text-4xl'>We give the best tour at low cost and high satisfaction.</h2>
          <p className='mt-5 text-lg leading-8 text-slate-600'>
            Viwhals is the best travelling agency to make your wish true to travellat your dream places under budget ,with friends and family or solo,we admire everyone's desire and facility that's why we are best at what we do
          </p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <Button>Learn More</Button>
            <Button variant='secondary'>Contact Us</Button>
          </div>
        </div>

        <div className='rounded-[28px] bg-linear-to-br from-[#0096c7] to-[#caf0f8] p-8 text-white'>
          <h3 className='text-2xl font-semibold'>Why client trust us</h3>
          <ul className='mt-5 space-y-4 text-sm leading-7 text-slate-100'>
            <li>• Clean, propertransport facility for everyone at everywhere</li>
            <li>• Fast and simple registration and response for every client without dbouts</li>
            <li>• Support that feels personal and homelike</li>
            <li>• Focus on quality, clarity, and humanity to be the part of your journey</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About