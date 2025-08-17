import * as React from "react"
import { cn } from "@/lib/utils"

export interface SelectOption {
    value: string
    label: string
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: SelectOption[]
    placeholder?: string
    error?: string
    className?: string
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ options, placeholder, error, className, ...props }, ref) => {
        return (
            <select
                ref={ref}
                className={cn(
                    "form-select",
                    error && "form-input-error",
                    className
                )}
                {...props}
            >
                {placeholder && (
                    <option value="">{placeholder}</option>
                )}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        )
    }
)

Select.displayName = "Select"

export { Select } 