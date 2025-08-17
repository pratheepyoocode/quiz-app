import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageContainerProps {
    children: React.ReactNode
    className?: string
}

export interface CardContainerProps {
    title: string
    children: React.ReactNode
    className?: string
    cardClassName?: string
}

export const PageContainer: React.FC<PageContainerProps> = ({
    children,
    className
}) => {
    return (
        <div className={cn("login-container", className)}>
            {children}
        </div>
    )
}

export const CardContainer: React.FC<CardContainerProps> = ({
    title,
    children,
    className,
    cardClassName
}) => {
    return (
        <PageContainer className={className}>
            <div className={cn("login-card selection-card", cardClassName)}>
                <h1 className="login-title">{title}</h1>
                {children}
            </div>
        </PageContainer>
    )
} 