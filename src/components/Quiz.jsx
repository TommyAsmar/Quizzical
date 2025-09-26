import { useState, useEffect } from "react"
import he from "he"
import clsx from 'clsx';
import './Quiz.css'

export default function Quiz() {
    // state values
    const [questions, setQuestions] = useState([])
    const [selected, setSelected] = useState({})
    const [gameOver, setGameOver] = useState(false)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)


    // static values
    const allAnswered = questions.length > 0 && Object.keys(selected).length === questions.length
    const correctAnswersCount = questions.filter(q => 
            selected[q.id] === q.correctAnswer).length

    async function fetchQuestions() {
        try {
            setLoading(true)
            setError(null)

            const res = await fetch("https://opentdb.com/api.php?amount=5&difficulty=medium&type=multiple")
            if (!res.ok) throw new Error(`HTTP ${res.status}`)

            const data = await res.json()
            if (data.response_code !== 0) throw new Error("No questions available")

            const formatted = data.results.map((q, index) => {
            const allAnswers = [...q.incorrect_answers, q.correct_answer]
                .sort(() => Math.random() - 0.5)

            return {
                id: index + 1,
                question: he.decode(q.question),
                correctAnswer: he.decode(q.correct_answer),
                answers: allAnswers.map(a => he.decode(a))
            }
            })

            setQuestions(formatted)
        } catch (e) {
            setError(e.message)
            setQuestions([]) // clear stale questions
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchQuestions()
    }, [])

    function chooseAnswer(questionId, answer) {
        setSelected(prev => ({...prev, [questionId]: answer}))
    }

    function checkAnswers() {
        setGameOver(true)
    }

    function resetGame() {
        setQuestions([])
        setSelected({})
        setGameOver(false)
        fetchQuestions()
    }



    const questionElements = questions.map(question => (
        <div className="question-block" key={question.id}>
            <h2 className="question">{question.question}</h2>
            <div className="answers">
                {question.answers.map((answer, index) => {
                    const isSelected = selected[question.id] === answer
                    return (
                        <button 
                        key={index}
                        onClick={() => chooseAnswer(question.id, answer)}
                        className={clsx("answer-btn", isSelected && "selected", gameOver && answer === question.correctAnswer && "correct", gameOver && answer !== question.correctAnswer && "incorrect")}
                        disabled={gameOver}
                        aria-pressed={isSelected}
                        >{answer}</button>
                    )
                })}
            </div>
            <hr />
        </div>
    ))

    if (loading) {
        return (
            <main className="quiz">
            {[...Array(5)].map((_, i) => (
                <div className="question-block skeleton" key={i}>
                <div className="skeleton-question"></div>
                <div className="skeleton-answers">
                    {[...Array(4)].map((_, j) => (
                    <div className="skeleton-answer" key={j}></div>
                    ))}
                </div>
                <hr />
                </div>
            ))}
            </main>
        )
    }

    if (error) {
        return (
            <main className="quiz">
            <p className="error-msg">Oops: {error}</p>
            <button className="retry-btn" onClick={fetchQuestions}>Retry</button>
            </main>
        )
    }
    return (
        <main className="quiz">
            <section>{questionElements}</section>
            {gameOver ?  
            <div className="results-section">
                <p>
                    You scored {correctAnswersCount}/5 correct answers
                </p>
                <button onClick={resetGame} className="play-again-btn">Play again</button>
            </div>
            : 
            <button disabled={!allAnswered} onClick={checkAnswers} className="check-answers">Check answers</button>}
        </main>
    )
}

