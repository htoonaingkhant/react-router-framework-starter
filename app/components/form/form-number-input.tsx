import React from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import { Input } from '~/components/ui/input'

import { cn } from '~/lib/utils'

export type FormNumberInputProps<TValues extends FieldValues> = Omit<
  React.ComponentProps<'input'>,
  'name' | 'form' | 'type'
> & {
  form: UseFormReturn<TValues>
  name: Path<TValues>
  label?: string
  description?: string
  required?: boolean
  wrapperClassname?: string
  orientation?: 'vertical' | 'horizontal' | 'responsive'

  format?: 'currency'
}

export const FormNumberInput = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  format,
  ...props
}: FormNumberInputProps<TValues>) => {
  const isCurrency = format === 'currency'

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

          <Input
            id={field.name}
            inputMode="numeric"
            {...props}
            autoComplete={props.autoComplete ?? 'off'}
            value={
              isCurrency && field.value !== '' && field.value !== undefined
                ? Number(field.value).toLocaleString()
                : (field.value ?? '')
            }
            onChange={e => {
              const raw = e.target.value

              if (raw === '') {
                field.onChange('')
                return
              }

              const cleaned = raw.replace(/,/g, '')

              if (!/^\d*$/.test(cleaned)) return

              if (isCurrency) {
                field.onChange(cleaned ? Number(cleaned) : '')
                return
              }

              field.onChange(cleaned ? Number(cleaned) : '')
            }}
            onBlur={() => {
              field.onBlur()

              if (field.value === '' || field.value === undefined) {
                field.onChange('')
              }
            }}
            className={cn(
              'focus-visible:ring-0 placeholder:text-xs text-sm!',
              props.className
            )}
            aria-invalid={fieldState.invalid}
          />

          {/* Error */}
          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
