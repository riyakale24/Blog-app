import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Layout from './pages/Layout'
import Home from './pages/Home'
import {BrowserRouter, Routes, Route } from 'react-router-dom';
import Blog from './pages/Blog'
import CreateBlog from './pages/CreateBlog';
import Nopage from './pages/Nopage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
       <Routes>
        <Route path ='/' element ={<Layout />}>
        <Route path ='/' element ={<Home />}></Route>
        <Route path ='/blog/:id' element ={<Blog />}></Route>
        <Route path ='/create' element ={<CreateBlog />}></Route>
        <Route path ='*' element ={<Nopage />}></Route>
        </Route>
       </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
