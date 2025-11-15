import React, { useState} from 'react';
import Botao from './Botao';
import './App.css';

function Contador() {
    const [count, setCount] = useState(0);

    const aumentar = () => {
      setCount(count + 1);
    };

    const diminuir = () => {
      if (count > 0 ){
      setCount(count - 1);
      }
    };

    const resetar = () => {
      setCount(0);
    }

    return (
        <div className='contador-container'>
          <h1>Meu Primeiro Contador em React</h1>

          <p className="valor-display">Valor Atual: <b>{count}</b></p>

          <div className="botoes">
            <Botao texto="Aumentar" aoClicar={aumentar} />
            <Botao texto="Diminuir" aoClicar={diminuir} />
            <Botao texto="Resetar" aoClicar={resetar} />
          </div>
        </div>
    );


}

export default Contador;