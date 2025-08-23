import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About';
import Login from './Pages/Login'
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/profile/:username" element={<Profile />} /> */}
        <Route path="/login" element={<Login />} />
        {/* <Route path="*" element={<NotFo />} /> */}
      </Routes>
    </Router>
  )
}

export default App
