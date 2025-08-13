import React from 'react'

const AlunoDescricao = (props) => {
    console.log('Props do componente', props);
    return (
        <>
            <div>
                <strong>Nome: </strong><span>{props.nome}</span> <strong>Idade: </strong><span>{props.idade}</span> <br />
            </div>
            <hr />
        </>
    )
}

export default AlunoDescricao