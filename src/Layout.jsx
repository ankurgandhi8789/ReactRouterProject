import React from 'react'
import Header from './component/Header/Header'
import Footer from './component/Footer/Footer'
import {Outlet} from 'react-router'

const Layout = () => {
  return (
    <>
    <Header></Header>
    <Outlet></Outlet>
    <Footer></Footer>
    </>
  )
}

export default Layout