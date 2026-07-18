import React from 'react'
import Navbar from './project1/Navbar/Navbar'
import Cards from './project1/Cards/Cards'
import Subnavbar from './project1/Subnavbar/Subnavbar'

import Title from './project1/Title/Title'
import Footer from './project1/Footer/Footer'
import "./App.css"

export const App = () => {
  return (
    <div>
      <div className="container">
      <Navbar/>
      <Title/>
      <Subnavbar/>
      <Cards/>
      <Footer/>
      </div>
      
    </div>
  )
}
export default App