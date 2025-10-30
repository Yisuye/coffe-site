import { useState } from 'react'
import Header from './components/header'
import Home from './components/home'
import About from './pages/about'
import AboutTwo from './pages/aboutTwo'

function App() {
  return (
    <>
      <Header/>
      <Home/>
      <About/>
      <AboutTwo/>
    </>
  )
}

export default App
