import React from 'react'
import Header from '../../layouts/Header/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../../layouts/Footer/Footer'

export default function HomeScreent() {
  return (
    <>
     <Header></Header>
     <main> 
        <Outlet/>
     </main>
     <Footer></Footer>
    </>
  )
}
