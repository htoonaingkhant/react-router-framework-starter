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
import {
  MultiSelect,
  type MultiSelectProps,
} from '~/components/ui/customs/multi-select'

import { cn } from '~/lib/utils'

export type FormMultiSelectProps<TValues extends FieldValues> = Omit<
  MultiSelectProps,
  'form' | 'onValueChange'
> & {
  form: UseFormReturn<TValues>
  name: Path<TValues>
  label?: string
  description?: string
  required?: boolean
  wrapperClassname?: string
  orientation?: 'vertical' | 'horizontal' | 'responsive'
}

export const FormMultiSelect = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  orientation = 'vertical',
  options,
  className,
  placeholder,
  ...props
}: FormMultiSelectProps<TValues>) => {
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

          <MultiSelect
            id={name}
            options={options}
            modalPopover
            {...field}
            singleLine
            hideSelectAll
            searchable={false}
            onValueChange={field.onChange}
            {...props}
            className={cn(
              'data-[state=open]:border-ring **:data-[placeholder="true"]:text-xs **:data-[placeholder="true"]:font-normal aria-invalid:border-destructive!',
              className
            )}
            aria-invalid={fieldState.invalid}
            popoverClassName={cn(
              'min-w-(--radix-popover-trigger-width) max-w-xs!',
              props.popoverClassName
            )}
          />

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
