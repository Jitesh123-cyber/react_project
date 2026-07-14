import React from 'react'
import html2Video from '../assets/video/html2-video.mp4'
import Button from './global/Button'

const features = [
  {
    title: 'mountains',
    desc: 'through all the places having maountains and hill station to connect with the hill persons.',
    image: 'https://images.unsplash.com/photo-1626014303757-6366ef55c4ab?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'beaches',
    desc: 'Beautiful public beaches at the vast lovely areas to explore the sound of seashore and beauty of mud.',
    image: 'https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'

  },
  {
    title: 'deserts',
    desc: 'classic and historical warrior places and the mahals of kings at Rajasthan and the view of dessert.',
    image: 'https://images.unsplash.com/photo-1598190896090-9dc5c70361d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJhamFzdGhhbnxlbnwwfHwwfHx8MA%3D%3D',
  }
]

const Home = () => {
  return (
    <section className='bg-[#f7fbff] text-slate-800'>
      <div className='relative h-170 w-full overflow-hidden'>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload='auto'
          className='h-full w-full object-cover'
          src={html2Video}
        />
        <div className='absolute inset-0 bg-black/35' />
        <div className='absolute inset-0 flex flex-col justify-center px-6 md:px-16 lg:px-24'>
          <div className='max-w-2xl rounded-4xl border border-white/5 bg-white/5 p-6 shadow-[0_8px_35px_rgba(255,255,255,0.15),0_10px_45px_rgba(0,0,0,0.35)] backdrop-blur-sm md:p-10'>
            <h1 className='mb-4 inline-block rounded-2xl bg-[#fdf0d5] px-4 py-2 text-4xl font-bold text-red-900 md:text-6xl font-ChangaOne-Regular' style={{ textShadow: '2px 2px 7px rgba(0,0,0,0.5)' }}>
              VIWHAL'S
            </h1> <br /> <br />
            <h3 className='text-3xl font-bold text-amber-200 md:text-5xl font-PlaywriteID-VariableFont-wght' style={{ textShadow: '2px 2px 7px rgba(0,0,0,0.7)' }}>
              The Way to go<br /> <br />Higher and<br /><br />Longer
            </h3>
            <div className=' ml-80 mt-9 flex flex-wrap gap-3'>
              <Button>Explore More</Button>
              <Button variant='secondary'>Get Started</Button>
            </div>
          </div>
        </div>
      </div>

      <div className='mx-auto max-w-7xl px-6 py-16 md:px-10'>
        <div className='mb-10 text-center'>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-[#0096c7]'>Why choose us</p>
          <h2 className='mt-3 text-3xl font-bold text-blue-950 md:text-4xl'>To travel your Dream place at our responsibility</h2>
        </div>

        <div className='grid gap-6 md:grid-cols-3 w-300'>
          {features.map((item) => (
            <div key={item.title} className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm'>
              <img src={item.image} alt={item.title} className='h-100  w-full object-cover' />
              <div className='p-8'>
                <h3 className='mb-3 text-2xl font-bold text-slate-900'>{item.title}</h3>
                <p className='text-slate-600'>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home