
import Inicio from  './components/Inicio'
import Header from './components/Header'
import Footer from './components/Footer'
import { useEffect } from 'react'

function App() {

  // HOOK- useEffect

  useEffect(()=>{
    const script =document.createElement("script")
    script.src= './assets/js/script.js';
    script.async =true;
    document.body.appendChild(script);

    return ()=>{
      document.body.removeChild(script)
    }
  })



  return (
    <>
    <Inicio/>
    <Header/>
    <Footer/>
    </>
  )
}

export default App