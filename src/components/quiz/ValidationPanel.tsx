"use client"

import { ValidationError, QuestionValidation } from '@/types/quiz'

interface ValidationPanelProps {
    validation: QuestionValidation
    onValidationChange: (validation: QuestionValidation) => void
}

export function ValidationPanel({ validation, onValidationChange }: ValidationPanelProps) {
    const addError = (field: ValidationError['field'], message: string) => {
        const newError: ValidationError = { field, message }
        const existingErrors = validation.errors.filter(error =>
            !(error.field === field && error.message === message)
        )

        const updatedValidation: QuestionValidation = {
            ...validation,
            errors: [...existingErrors, newError],
            isValid: false
        }
        onValidationChange(updatedValidation)
    }

    const removeError = (field: ValidationError['field'], message: string) => {
        const updatedErrors = validation.errors.filter(error =>
            !(error.field === field && error.message === message)
        )

        const updatedValidation: QuestionValidation = {
            ...validation,
            errors: updatedErrors,
            isValid: updatedErrors.length === 0
        }
        onValidationChange(updatedValidation)
    }

    const markAsValid = () => {
        const updatedValidation: QuestionValidation = {
            ...validation,
            errors: [],
            isValid: true
        }
        onValidationChange(updatedValidation)
    }

    const validationOptions = [
        { field: 'question' as const, label: 'Question is unclear/incorrect' },
        { field: 'hint' as const, label: 'Hint is misleading/incorrect' },
        { field: 'options' as const, label: 'Options are confusing/incorrect' },
        { field: 'correctAnswer' as const, label: 'Correct answer is wrong' },
    ]

    return (
        <div className="validation-panel">
            <div className="validation-header">
                <h3 className="validation-title">Validation</h3>
                <div className={`validation-status ${validation.isValid ? 'valid' : 'invalid'}`}>
                    {validation.isValid ? '✓ Valid' : '✗ Issues Found'}
                </div>
            </div>

            <div className="validation-options">
                {validationOptions.map(option => {
                    const hasError = validation.errors.some(error => error.field === option.field)

                    return (
                        <label key={option.field} className="validation-option">
                            <input
                                type="checkbox"
                                checked={hasError}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        addError(option.field, option.label)
                                    } else {
                                        removeError(option.field, option.label)
                                    }
                                }}
                                className="validation-checkbox"
                            />
                            <span className="validation-label">{option.label}</span>
                        </label>
                    )
                })}
            </div>

            {validation.errors.length > 0 && (
                <div className="validation-errors">
                    <h4 className="errors-title">Issues:</h4>
                    {validation.errors.map((error, index) => (
                        <div key={index} className="validation-error">
                            <span className="error-field">{error.field}:</span>
                            <span className="error-message">{error.message}</span>
                        </div>
                    ))}
                </div>
            )}

            <div className="validation-actions">
                <button
                    onClick={markAsValid}
                    className="mark-valid-btn"
                    disabled={validation.isValid}
                >
                    Mark as Valid
                </button>
            </div>
        </div>
    )
} 