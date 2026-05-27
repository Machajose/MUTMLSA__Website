// src/App.jsx

// We still need BrowserRouter because Navbar uses Link and NavLink
// Those two will CRASH without BrowserRouter wrapping them
// So even for just testing the Navbar, BrowserRouter must be here
import { BrowserRouter } from 'react-router-dom'

// Import only the Navbar for now
import Navbar from './components/layout/Navbar'

export default function App() {
  return (

    // BrowserRouter must wrap everything because
    // Navbar uses Link and NavLink internally
    <BrowserRouter>

      <Navbar />

      {/* ===== TEMPORARY TEST CONTENT ===== */}
      {/* This is just dummy content so you can see the Navbar sitting above something */}
      {/* Delete all of this once you are done testing                                  */}
      <div className="pt-16">

        {/* Tall colored block just to give the page some height */}
        {/* So you can scroll down and test the scrolled border effect on the Navbar */}
        <div className="min-h-screen bg-[#0e1a12] flex flex-col items-center justify-center gap-4">
          <p className="text-white text-2xl font-bold">Navbar is working ✅</p>
          <p className="text-white/50 text-sm">Scroll down to test the scroll border effect</p>
        </div>

        {/* Second block so there is enough content to scroll */}
        <div className="min-h-screen bg-[#1a5c28] flex items-center justify-center">
          <p className="text-white text-xl">Still scrolling... Navbar border should be brighter now</p>
        </div>

      </div>

    </BrowserRouter>
  )
}