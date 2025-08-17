"use client"

import { useState } from 'react'
import { QuizQuestion, QuestionValidation, ValidationState } from '@/types/quiz'
import { QuestionDisplay } from './QuestionDisplay'
import { MarkdownRenderer } from './MarkdownRenderer'
import { ValidationPanel } from './ValidationPanel'
import { Pagination } from './Pagination'

interface QuizValidationPageProps {
    questions: QuizQuestion[]
}

export function QuizValidationPage({ questions }: QuizValidationPageProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const [validationState, setValidationState] = useState<ValidationState>(() => {
        const initialState: ValidationState = {}
        questions.forEach(question => {
            initialState[question.id] = {
                questionId: question.id,
                isValid: false,
                errors: []
            }
        })
        return initialState
    })

    const currentQuestion = questions[currentPage - 1]
    const currentValidation = validationState[currentQuestion.id]

    const handleValidationChange = (validation: QuestionValidation) => {
        setValidationState(prev => ({
            ...prev,
            [validation.questionId]: validation
        }))
    }

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= questions.length) {
            setCurrentPage(page)
        }
    }

    const getValidationSummary = () => {
        const validQuestions = Object.values(validationState).filter(v => v.isValid).length
        const totalQuestions = questions.length
        return { validQuestions, totalQuestions }
    }

    const { validQuestions, totalQuestions } = getValidationSummary()

    return (
        <div className="quiz-validation-page">
            <div className="validation-header">
                <h1 className="page-title">Quiz Validation Portal</h1>
                <div className="validation-summary">
                    <span className="summary-text">
                        Progress: {validQuestions}/{totalQuestions} questions validated
                    </span>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${(validQuestions / totalQuestions) * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="validation-content">
                <div className="validation-grid">
                    {/* Question Column */}
                    <div className="question-column">
                        <div className="column-header">
                            <h2>Question & Options</h2>
                        </div>
                        <QuestionDisplay question={currentQuestion} />
                    </div>

                    {/* Hint Column */}
                    <div className="hint-column">
                        <div className="column-header">
                            <h2>Hint</h2>
                        </div>
                        <div className="hint-content">
                            <MarkdownRenderer
                                content={currentQuestion.hint}
                                className="hint-markdown"
                            />
                        </div>
                    </div>

                    {/* Validation Column */}
                    <div className="validation-column">
                        <div className="column-header">
                            <h2>Validation</h2>
                        </div>
                        <ValidationPanel
                            validation={currentValidation}
                            onValidationChange={handleValidationChange}
                        />
                    </div>
                </div>
            </div>

            <div className="validation-footer">
                <Pagination
                    currentPage={currentPage}
                    totalPages={questions.length}
                    onPageChange={handlePageChange}
                />

                <div className="footer-actions">
                    <button
                        className="export-btn"
                        onClick={() => {
                            const validationResults = {
                                questions: questions.map(q => ({
                                    ...q,
                                    validation: validationState[q.id]
                                })),
                                summary: { validQuestions, totalQuestions }
                            }
                            console.log('Validation Results:', validationResults)
                            alert('Validation results exported to console')
                        }}
                    >
                        Export Results
                    </button>
                </div>
            </div>
        </div>
    )
} 