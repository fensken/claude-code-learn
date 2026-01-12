# Create UI Component

Create a new UI component following the shadcn/ui design patterns used in this project.

## Arguments
- **Component Name**: $ARGUMENTS.name
- **Component Description**: $ARGUMENTS.description

## Instructions

Create a new React component at `components/ui/$ARGUMENTS.name.tsx` that matches the existing shadcn/ui component patterns in this project.

### Design Patterns to Follow

1. **File Structure**:
   - Place the component at `components/ui/{kebab-case-name}.tsx`
   - Use `"use client"` directive if the component uses client-side features (state, effects, event handlers)

2. **Imports**:
   ```typescript
   import * as React from "react"
   import { cn } from "@/lib/utils"
   // If using variants:
   import { cva, type VariantProps } from "class-variance-authority"
   // If using base-ui primitives (for interactive components like buttons, inputs):
   // import { ComponentName as ComponentNamePrimitive } from "@base-ui/react/component-name"
   ```

3. **Component Definition**:
   - Use function declarations (not arrow functions) for components
   - Use `React.ComponentProps<"element">` for extending HTML element props
   - Add `data-slot="component-name"` attribute to the root element for styling hooks
   - Use the `cn()` utility to merge classNames

4. **Styling Conventions**:
   - Use Tailwind CSS classes
   - Use design tokens: `primary`, `secondary`, `muted`, `destructive`, `foreground`, `background`, `border`, `input`, `ring`, `card`
   - Use `text-xs/relaxed` or `text-sm` for text sizing
   - Use `rounded-md` or `rounded-lg` for border radius
   - Include focus-visible states: `focus-visible:ring-ring/30 focus-visible:ring-[2px] focus-visible:border-ring`
   - Include disabled states: `disabled:pointer-events-none disabled:opacity-50`
   - Include aria-invalid states if applicable

5. **If Component Has Variants** (use class-variance-authority):
   ```typescript
   const componentVariants = cva(
     "base-classes-here",
     {
       variants: {
         variant: {
           default: "...",
           secondary: "...",
           // etc.
         },
         size: {
           default: "...",
           sm: "...",
           lg: "...",
         },
       },
       defaultVariants: {
         variant: "default",
         size: "default",
       },
     }
   )
   ```

6. **Export Pattern**:
   ```typescript
   export { ComponentName }
   // If has variants:
   export { ComponentName, componentVariants }
   ```

### Example Simple Component (without variants):

```typescript
import * as React from "react"
import { cn } from "@/lib/utils"

function ComponentName({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="component-name"
      className={cn("base-tailwind-classes", className)}
      {...props}
    />
  )
}

export { ComponentName }
```

### Example Component with Variants:

```typescript
"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva(
  "base-classes focus-visible:border-ring focus-visible:ring-ring/30 focus-visible:ring-[2px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-border bg-transparent",
      },
      size: {
        default: "h-7 px-2 text-xs/relaxed",
        sm: "h-6 px-2 text-xs",
        lg: "h-8 px-3 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function ComponentName({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof componentVariants>) {
  return (
    <div
      data-slot="component-name"
      className={cn(componentVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { ComponentName, componentVariants }
```

### Example Compound Component (like Card):

```typescript
import * as React from "react"
import { cn } from "@/lib/utils"

function ComponentName({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="component-name"
      className={cn("base-classes group/component-name", className)}
      {...props}
    />
  )
}

function ComponentNameHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="component-name-header"
      className={cn("header-classes", className)}
      {...props}
    />
  )
}

function ComponentNameContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="component-name-content"
      className={cn("content-classes", className)}
      {...props}
    />
  )
}

export { ComponentName, ComponentNameHeader, ComponentNameContent }
```

## Task

Based on the description "$ARGUMENTS.description", create an appropriate UI component named "$ARGUMENTS.name" following the patterns above. Choose the appropriate pattern (simple, with variants, or compound) based on the component's purpose.

Make sure to:
1. Use kebab-case for the filename
2. Use PascalCase for the component name
3. Include appropriate TypeScript types
4. Follow the existing design system colors and spacing
5. Add appropriate accessibility attributes if needed
6. Keep the component minimal and focused on its purpose

## Post-Creation Review

After creating the component, you MUST use the Task tool to invoke the `ui-ux-engineer` subagent to review the newly created component. The agent should review:
- Accessibility (ARIA attributes, keyboard navigation, focus states)
- Visual consistency with the design system
- Responsive design considerations
- Tailwind CSS best practices
- shadcn/ui pattern compliance

Example Task invocation:
```
Task tool with:
- subagent_type: "ui-ux-engineer"
- prompt: "Review the newly created component at components/ui/{component-name}.tsx for UI/UX best practices, accessibility, and design system compliance."
```
