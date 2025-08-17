# Reusable Components

This directory contains reusable UI components that can be used throughout the application.

## Components

### UI Components

#### `Select`
A reusable select dropdown component.

```tsx
import { Select, SelectOption } from "@/components"

const options: SelectOption[] = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" }
]

<Select
    options={options}
    placeholder="Select an option"
    value={value}
    onChange={(e) => setValue(e.target.value)}
    error={error}
/>
```

#### `FormField`
A wrapper component that combines a label, input/select, and error message.

```tsx
import { FormField, Select } from "@/components"

<FormField
    label="Select Option"
    htmlFor="select-id"
    error={error}
>
    <Select id="select-id" {...props} />
</FormField>
```

### Layout Components

#### `PageContainer`
A basic page container with consistent styling.

```tsx
import { PageContainer } from "@/components"

<PageContainer>
    <div>Your content here</div>
</PageContainer>
```

#### `CardContainer`
A page container with a card layout and title.

```tsx
import { CardContainer } from "@/components"

<CardContainer title="Page Title">
    <div>Your form or content here</div>
</CardContainer>
```

### Form Components

#### `SelectionForm`
A complete form for curriculum, class, and subject selection.

```tsx
import { SelectionForm } from "@/components"
import { CURRICULUMS, CLASSES, SUBJECTS } from "@/lib/constants"

<SelectionForm
    curriculums={CURRICULUMS}
    classes={CLASSES}
    subjects={SUBJECTS}
    onSubmit={(data) => console.log(data)}
    redirectPath="/custom-path"
/>
```

## Constants

Selection options are centralized in `/src/lib/constants.ts`:

- `CURRICULUMS`: Available curriculum options
- `CLASSES`: Available class options  
- `SUBJECTS`: Available subject options

## Usage Example

The selection page demonstrates how these components work together:

```tsx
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
```

This approach provides:
- **Reusability**: Components can be used across different pages
- **Consistency**: Standardized styling and behavior
- **Maintainability**: Changes to components affect all usage
- **Type Safety**: Full TypeScript support with proper interfaces 