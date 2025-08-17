"use client"

import { QuizValidationPage } from '@/components/quiz/QuizValidationPage'
import { QuizQuestion } from '@/types/quiz'

export default function QuizPage() {
    const quizQuestions: QuizQuestion[] = [
        {
            id: 1,
            question: "What is the capital of France?",
            hint: "It's known as the **City of Light** and is located on the *Seine River*. The city has been the capital since the 6th century.",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correctAnswer: 2
        },
        {
            id: 2,
            question: "What is the derivative of x²?",
            hint: "Use the **power rule**: $\\frac{d}{dx}[x^n] = nx^{n-1}$\n\nFor $x^2$, we have $n = 2$, so:\n$$\\frac{d}{dx}[x^2] = 2x^{2-1} = 2x$$",
            options: ["x", "2x", "x²", "2x²"],
            correctAnswer: 1
        },
        {
            id: 3,
            question: "Which planet is closest to the Sun?",
            hint: "Named after the Roman messenger god. Its orbital period is approximately **88 Earth days**.\n\n*Fun fact*: Despite being closest to the Sun, it's not the hottest planet!",
            options: ["Venus", "Mercury", "Earth", "Mars"],
            correctAnswer: 1
        },
        {
            id: 4,
            question: "What is the quadratic formula?",
            hint: "For a quadratic equation $ax^2 + bx + c = 0$, the solutions are:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nThe discriminant $\\Delta = b^2 - 4ac$ determines the nature of roots.",
            options: [
                "x = (-b ± √(b²-4ac)) / 2a",
                "x = (b ± √(b²-4ac)) / 2a",
                "x = (-b ± √(b²+4ac)) / 2a",
                "x = (-b ± √(4ac-b²)) / 2a"
            ],
            correctAnswer: 0
        },
        {
            id: 5,
            question: "Who wrote 'Romeo and Juliet'?",
            hint: "Famous **English playwright** from the 16th century (1564-1616).\n\nKnown as the *Bard of Avon*, he wrote approximately **37 plays** and **154 sonnets**.",
            options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
            correctAnswer: 1
        },
        {
            id: 6,
            question: "What is the area of a circle?",
            hint: "The formula involves π (pi) and the radius:\n\n$$A = \\pi r^2$$\n\nWhere:\n- $A$ = area\n- $r$ = radius\n- $\\pi \\approx 3.14159$",
            options: ["πr", "πr²", "2πr", "πd²"],
            correctAnswer: 1
        },
        {
            id: 7,
            question: "What is the largest mammal in the world?",
            hint: "It lives in the **ocean** and is *not* a fish. Can grow up to **100 feet** long and weigh up to **200 tons**.\n\n🐋 This marine mammal feeds primarily on krill.",
            options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
            correctAnswer: 1
        },
        {
            id: 8,
            question: "What is the integral of 2x?",
            hint: "Use the **power rule for integration**:\n\n$$\\int x^n \\, dx = \\frac{x^{n+1}}{n+1} + C$$\n\nFor $\\int 2x \\, dx$:\n$$\\int 2x \\, dx = 2 \\int x \\, dx = 2 \\cdot \\frac{x^2}{2} + C = x^2 + C$$",
            options: ["x", "x² + C", "2x² + C", "x²/2 + C"],
            correctAnswer: 1
        }
    ]

    return <QuizValidationPage questions={quizQuestions} />
} 