import React from "react"
import './Home.css'

export default function Home(props) {
    function startQuiz() {
        props.setQuizStarted(true)
    }
    return (
        <main>
            <h1>Quizzical</h1>
            <p>Challenge yourself with fun trivia questions from different categories.</p>
            <button onClick={startQuiz} className="start-btn">Start quiz</button>
        </main>
    )
}