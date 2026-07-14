import React from 'react'
import Nav from './global/Nav'
import Foot from './global/foot'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='min-h-screen bg-[#f7fbff]'>
      <Nav />
      <Outlet />
      <Foot />
    </div>
  )
}

export default Layout