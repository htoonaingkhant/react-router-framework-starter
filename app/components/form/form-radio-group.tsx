import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import type { RadioGroupProps } from '@radix-ui/react-radio-group'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import { RadioGroup, RadioGroupItem } from '~/components/ui/radio-group'
import { Label } from '~/components/ui/label'

import { cn } from '~/lib/utils'

export type FormRadioGroupProps<TValues extends FieldValues> = Omit<
  RadioGroupProps,
  'form' | 'type' | 'name'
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

export const FormRadioGroup = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  options,
  ...props
}: FormRadioGroupProps<TValues>) => {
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

          <RadioGroup
            id={field.name}
            value={field.value}
            defaultValue={field.value}
            onValueChange={field.onChange}
            className={cn('flex gap-6', props.className)}
            {...props}
          >
            {options.map((option, idx) => (
              <div className="flex items-center gap-2" key={option.value + idx}>
                <RadioGroupItem value={option.value} id={option.value + idx} />
                <Label
                  htmlFor={option.value + idx}
                  className="text-sm font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
