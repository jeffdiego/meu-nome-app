import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AlunoDescricao from './Components/AlunoDescricao'

function App() {
  const [numeroAlunos, setNumeroAlunos] = useState(3)

  return (
    <>
      <h2>Angelo Lustosa</h2>
      <p>Professor de FullStack</p>
      <hr />

      <h3>
        Alunos: <span>{numeroAlunos}</span>
      </h3>

      <strong>Nome: </strong><span> Rafael</span> <strong>Idade: </strong><span>16</span> <br />


      <AlunoDescricao
        nome='Rodrigo'
        idade={43}


      />
      <button onClick={() => {console.log(setNumeroAlunos(numeroAlunos +1))}}>+</button>
      <button onClick={() => {console.log(setNumeroAlunos(numeroAlunos -1))}}>-</button>

    </>
  )
}



export default App
