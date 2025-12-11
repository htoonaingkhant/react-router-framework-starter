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

export type FormCheckboxGroupProps<TValues extends FieldValues> = Omit<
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
  options: {
    label: string
    value: string
  }[]
}

export const FormCheckboxGroup = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  options,
  ...props
}: FormCheckboxGroupProps<TValues>) => {
  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => {
        const selectedValues: string[] = field.value ?? []

        const handleChange = (
          value: string,
          checked: boolean | 'indeterminate'
        ) => {
          if (checked) {
            field.onChange([...selectedValues, value])
          } else {
            field.onChange(selectedValues.filter(v => v !== value))
          }
        }

        return (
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

            <div className={cn('flex gap-6', props.className)}>
              {options.map((option, idx) => {
                const id = `${name}-${option.value}-${idx}`
                const isChecked = selectedValues.includes(option.value)

                return (
                  <div key={id} className="flex items-center gap-2">
                    <Checkbox
                      id={id}
                      checked={isChecked}
                      onCheckedChange={checked =>
                        handleChange(option.value, checked)
                      }
                      {...props}
                    />

                    <Label htmlFor={id} className="text-sm font-normal">
                      {option.label}
                    </Label>
                  </div>
                )
              })}
            </div>

            {fieldState.invalid && (
              <FieldError errors={[fieldState.error]} className="text-xs" />
            )}
          </Field>
        )
      }}
    />
  )
}
