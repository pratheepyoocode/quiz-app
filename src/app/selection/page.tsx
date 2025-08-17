"use client"

import * as React from "react"
import { SelectionForm, CardContainer } from "@/components"
import { CURRICULUMS, CLASSES, SUBJECTS } from "@/lib/constants"

export default function SelectionPage() {
    return (
        <CardContainer title="Select Your Preferences">
            <SelectionForm
                curriculums={CURRICULUMS}
                classes={CLASSES}
                subjects={SUBJECTS}
            />
        </CardContainer>
    )
} 