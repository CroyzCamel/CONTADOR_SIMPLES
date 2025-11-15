import React from 'react';

function Botao(props) {
    const { texto, aoClicar } = props;

    return (
        <button onClick={aoClicar}>
            {texto}
        </button>
    );
}

export default Botao;