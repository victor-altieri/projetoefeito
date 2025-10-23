import React from 'react'
import styles from '../css/header.module.css'
import imagem from '../assets/img/rain.jpg'

const Header = () => {

  const trocarCor = (cor)=>{
    document.body.style.background=cor;
  }  
  return (
    <header>
        <img src={imagem} alt="Logo" className={styles.logo}/>
        <nav>
            <a href="#"></a>
            <a href="#"></a>
            <a href="#"></a>
        </nav>
        <div className={styles.mudarCor}>
            <input type="button"
             className={`${styles.cor} ${styles.cor1}`}
             onClick={()=>trocarCor('#3ae4b1')} />
             <input type="button"
             className={`${styles.cor} ${styles.cor2}`}
             onClick={()=>trocarCor('#c13af2')} />
             <input type="button"
             className={`${styles.cor} ${styles.cor3}`}
             onClick={()=>trocarCor('#fbff24')} />
        </div>
    </header>
  )
}

export default Header