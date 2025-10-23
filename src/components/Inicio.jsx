import styles from '../css/inicio.module.css'
import {useState, useEffect} from 'react'
import imagem from "../assets/img/rain.jpg"

const Inicio = () => {

    //Hook
  const [isVisible, setIsVisible]=useState(true);
  
  //hook
  useEffect(()=>{
    const timer = setTimeout(()=>{
        setIsVisible(false)
    }, 3000)
    //limpa o timer se o componente dor desmontado
    return ()=> clearTimeout(timer)
  },[])

  return isVisible ? (
    <div id="inicio" className={styles.inicio}>
      <h1 id="titulo" className={styles.titulo}>Bem-Vindo ao Sistema</h1>
      <p id="texto" className={styles.texto}>
        Com Grandes Código vem grandes Bugs
      </p>
      <img src={imagem} alt="Imagem"/>
    </div>
  ):null;
}

export default Inicio