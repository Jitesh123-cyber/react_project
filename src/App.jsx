import Home from './component/pages/Home'
import Contact from './component/pages/Contact'
import About from './component/pages/About'
import Layout from './component/Layout'
import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'contact',
        element: <Contact />
      },
      {
        path: 'about',
        element: <About />
      }
    ]
  }
])


const App = () => {
  return (
    <>
    
    <RouterProvider router={router}/>
    
    </>
  )
}

export default App
