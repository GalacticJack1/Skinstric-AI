import { useState } from 'react'
import './App.css'
import NavBar from './Components/NavBar'
import Home from './pages/Home'
import Login from './pages/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar />
    <Login />
  
    </>
  )
}

export default App
