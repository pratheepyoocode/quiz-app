"use client"

import { QuizQuestion } from '@/types/quiz'

interface QuestionDisplayProps {
    question: QuizQuestion
}

export function QuestionDisplay({ question }: QuestionDisplayProps) {
    return (
        <div className="question-display">
            <div className="question-header">
                <div className="question-number">Q{question.id}</div>
                <h2 className="question-text">{question.question}</h2>
            </div>

            <div className="question-options">
                <h3 className="options-title">Options:</h3>
                <div className="options-list">
                    {question.options.map((option, index) => (
                        <div
                            key={index}
                            className={`option-item ${index === question.correctAnswer ? 'correct-option' : ''}`}
                        >
                            <span className="option-letter">{String.fromCharCode(65 + index)}.</span>
                            <span className="option-text">{option}</span>
                            {index === question.correctAnswer && (
                                <span className="correct-indicator">✓ Correct Answer</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="correct-answer-info">
                <strong>Correct Answer: </strong>
                Option {String.fromCharCode(65 + question.correctAnswer)} - {question.options[question.correctAnswer]}
            </div>
        </div>
    )
} 