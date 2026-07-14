import React from 'react'
import Button from './global/Button'

const offices = [
  { city: 'New York', address: '120 Broadway, Suite 400' },
  { city: 'London', address: '45 King Street, West End' },
  { city: 'Dubai', address: 'Al Barsha Heights, Tower 2' }
]

const Contact = () => {
  return (
    <section className='bg-[#f7fbff] px-6 py-16 text-slate-800 md:px-10'>
      <div className='mx-auto grid max-w-7xl gap-8 rounded-4xl bg-white p-8 shadow-lg md:grid-cols-[1.2fr_0.8fr] md:p-12'>
        <div>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-[#0096c7]'>Contact us</p>
          <h2 className='mt-3 text-3xl font-bold text-slate-900 md:text-4xl'>Let’s talk about your next tour.</h2>
          <p className='mt-4 text-lg leading-8 text-slate-600'>We’d love to get your dream place and generate the best package for you</p>

          <form className='mt-8 space-y-4'>
            <div className='grid gap-4 md:grid-cols-2'>
              <input type='text' placeholder='Your Name' className='rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0096c7]' />
              <input type='email' placeholder='Your Email' className='rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0096c7]' />
            </div>
            <select className='w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0096c7]'>
              <option value=''>Select a city</option>
              {offices.map((office) => (
                <option key={office.city} value={office.city}>
                  {office.city}
                </option>
              ))}
            </select>
            <textarea rows='5' placeholder='Write your message...' className='w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0096c7]' />
            <Button type='submit'>Send Message</Button>
          </form>
        </div>

        <div className='rounded-3xl bg-[#003b5c] p-8 text-white'>
          <h3 className='text-2xl font-semibold'>Our Headquarters</h3>
          <p className='mt-3 text-sm leading-7 text-slate-200'>We support clients across multiple cities with a global team and local understanding.</p>

          <div className='mt-6 space-y-4'>
            {offices.map((office) => (
              <div key={office.city} className='rounded-2xl border border-white/20 bg-white/10 p-4'>
                <h4 className='font-semibold'>{office.city}</h4>
                <p className='mt-1 text-sm text-slate-200'>{office.address}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact