import React from 'react'
import NavBar from './Components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/pages/home'
import About from './Components/pages/About'
const App = () => {
  return (
    <>
    <header>
      <NavBar/>
      </header>
      <main>
        <Routes>
          <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
        </Routes>

      </main>
        
        </>
  )
}

export default App