import * as React from "react"
import { useRouter } from "next/navigation"
import { Select, SelectOption } from "./ui/select"
import { FormField } from "./ui/form-field"

export interface SelectionData {
    curriculum: string
    class: string
    subject: string
}

export interface SelectionFormProps {
    curriculums: SelectOption[]
    classes: SelectOption[]
    subjects: SelectOption[]
    onSubmit?: (data: SelectionData) => void
    redirectPath?: string
}

export const SelectionForm: React.FC<SelectionFormProps> = ({
    curriculums,
    classes,
    subjects,
    onSubmit,
    redirectPath = "/quiz"
}) => {
    const [curriculum, setCurriculum] = React.useState("")
    const [selectedClass, setSelectedClass] = React.useState("")
    const [subject, setSubject] = React.useState("")
    const [errors, setErrors] = React.useState({ curriculum: "", class: "", subject: "" })
    const router = useRouter()

    const validateForm = () => {
        const newErrors = { curriculum: "", class: "", subject: "" }

        if (!curriculum) {
            newErrors.curriculum = "Please select a curriculum"
        }

        if (!selectedClass) {
            newErrors.class = "Please select a class"
        }

        if (!subject) {
            newErrors.subject = "Please select a subject"
        }

        setErrors(newErrors)
        return !newErrors.curriculum && !newErrors.class && !newErrors.subject
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (validateForm()) {
            const data = { curriculum, class: selectedClass, subject }
            console.log("Selection completed:", data)

            if (onSubmit) {
                onSubmit(data)
            } else {
                router.push(redirectPath)
            }
        }
    }

    return (
        <form onSubmit={handleSubmit} className="login-form">
            <FormField
                label="Curriculum"
                htmlFor="curriculum"
                error={errors.curriculum}
            >
                <Select
                    id="curriculum"
                    value={curriculum}
                    onChange={(e) => setCurriculum(e.target.value)}
                    options={curriculums}
                    placeholder="Select Curriculum"
                    error={errors.curriculum}
                />
            </FormField>

            <FormField
                label="Class"
                htmlFor="class"
                error={errors.class}
            >
                <Select
                    id="class"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    options={classes}
                    placeholder="Select Class"
                    disabled={!curriculum}
                    error={errors.class}
                />
            </FormField>

            <FormField
                label="Subject"
                htmlFor="subject"
                error={errors.subject}
            >
                <Select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    options={subjects}
                    placeholder="Select Subject"
                    disabled={!selectedClass}
                    error={errors.subject}
                />
            </FormField>

            <button type="submit" className="submit-button">
                Continue
            </button>
        </form>
    )
} 