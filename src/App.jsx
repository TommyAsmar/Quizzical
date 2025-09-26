import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Background from './components/Background'

function App() {
  const [quizStarted, setQuizStarted] = useState(false)
  return (
    <>
      <Background />
      {quizStarted ? <Quiz /> : <Home quizStarted={quizStarted} setQuizStarted={setQuizStarted}/>}
    </>
  )
}

export default App
