import React, { useState } from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import { Eye, EyeOff } from 'lucide-react'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '~/components/ui/input-group'

import { cn } from '~/lib/utils'

export type FormPasswordInputProps<TValues extends FieldValues> = Omit<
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
}

export const FormPasswordInput = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  ...props
}: FormPasswordInputProps<TValues>) => {
  const [showPassword, setShowPassword] = useState(false)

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

          <InputGroup
            className={cn(
              'has-[[data-slot=input-group-control]:focus-visible]:ring-0',
              props.className
            )}
            aria-invalid={fieldState.invalid}
          >
            <InputGroupInput
              id={field.name}
              {...field}
              {...props}
              autoComplete={props.autoComplete ?? 'off'}
              aria-invalid={fieldState.invalid}
              type={showPassword ? 'text' : 'password'}
              className={cn('placeholder:text-xs text-sm!', props.className)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Show Password"
                title="Show Password"
                size="icon-xs"
                onClick={() => {
                  setShowPassword(prev => !prev)
                }}
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
