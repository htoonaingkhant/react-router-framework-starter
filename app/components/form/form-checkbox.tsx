import type React from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import { Checkbox } from '~/components/ui/checkbox'
import { Label } from '~/components/ui/label'

import { cn } from '~/lib/utils'

export type FormCheckboxProps<TValues extends FieldValues> = Omit<
  React.ComponentProps<typeof CheckboxPrimitive.Root>,
  'form' | 'name' | 'type'
> & {
  form: UseFormReturn<TValues>
  name: Path<TValues>
  label?: string
  description?: string
  required?: boolean
  wrapperClassname?: string
  orientation?: 'vertical' | 'horizontal' | 'responsive'
  checkboxLabel?: string
}

export const FormCheckbox = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  checkboxLabel,
  ...props
}: FormCheckboxProps<TValues>) => {
  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          orientation={orientation}
          data-invalid={fieldState.invalid}
          className={cn('gap-1', wrapperClassname)}
        >
          <FieldContent className="flex-none">
            {label && (
              <FieldLabel htmlFor={field.name} className="text-xs gap-0.5">
                {label} {required && <sup>*</sup>}
              </FieldLabel>
            )}

            {description && (
              <FieldDescription className="text-xs">
                {description}
              </FieldDescription>
            )}
          </FieldContent>

          <div className="flex items-center gap-2">
            <Checkbox
              id={name}
              checked={!!field.value}
              onCheckedChange={field.onChange}
              aria-invalid={fieldState.invalid}
              {...props}
            />

            {checkboxLabel && (
              <Label htmlFor={name} className="text-sm font-normal">
                {checkboxLabel}
              </Label>
            )}
          </div>

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
