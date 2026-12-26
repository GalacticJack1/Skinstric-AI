import { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Home from './pages/Home'
import Login from './pages/Login'
import Imaging from './pages/Imaging'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Analysis from './pages/Analysis'
import Demographics from './pages/Demographics'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <NavBar />

    <Routes>
      <Route path ="/" element={<Home />} />
      <Route path ="/login" element={<Login />} />
      <Route path ="/imaging" element ={<Imaging />} />
      <Route path ="/analysis" element ={<Analysis />} />
      <Route path ="/demographics" element ={<Demographics />} />
    </Routes>
  
    </BrowserRouter>
  )
}

export default App
