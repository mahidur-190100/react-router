import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { Outlet } from 'react-router'

const Layouts = () => {
  return (
    <div>
        <Navbar></Navbar>
        <main className='min-h-[calc(100vh-285px)]'>
            {/* outlet er kaj content onujai jaiga dokhol kora */}
            <p> This is root laypot</p>
            <Outlet></Outlet>
        </main>



        <Footer></Footer>   




    </div>
  )
}

export default Layouts