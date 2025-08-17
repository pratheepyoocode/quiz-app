import * as React from "react"
import { Label } from "./label"
import { cn } from "@/lib/utils"

export interface FormFieldProps {
    label: string
    htmlFor: string
    error?: string
    children: React.ReactNode
    className?: string
}

const FormField: React.FC<FormFieldProps> = ({
    label,
    htmlFor,
    error,
    children,
    className
}) => {
    return (
        <div className={cn("form-group", className)}>
            <Label htmlFor={htmlFor} className="form-label">
                {label}
            </Label>
            {children}
            {error && <span className="form-error">{error}</span>}
        </div>
    )
}

export { FormField } 