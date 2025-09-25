
import {Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Photography from './Photography'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='' element={<Photography/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
