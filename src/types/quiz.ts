export interface QuizQuestion {
    id: number
    question: string
    hint: string
    options: string[]
    correctAnswer: number
}

export interface ValidationError {
    field: 'question' | 'hint' | 'options' | 'correctAnswer'
    message: string
}

export interface QuestionValidation {
    questionId: number
    isValid: boolean
    errors: ValidationError[]
}

export interface ValidationState {
    [questionId: number]: QuestionValidation
} 