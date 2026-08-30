import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './assets/Components/Header'
import Footer from './assets/Components/Footer'
import LandingPage from './assets/Pages/LandingPage'
import About from './assets/Pages/About'
import Skills from './assets/Pages/Skills'
import Projects from './assets/Pages/Projects'
import Education from './assets/Pages/Education'
import Contact from './assets/Pages/Contact'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/about' element={<About />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/education' element={<Education />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App