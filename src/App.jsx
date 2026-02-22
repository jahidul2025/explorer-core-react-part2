import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Batsman from './batsman'

function App() {
  
  function handleClick() {
    alert ('Iam clicked')
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <button onClick={handleClick}>click ME</button>
    </>
  )
}

export default App
