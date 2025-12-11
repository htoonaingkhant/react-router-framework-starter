import React, { useState } from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import { CalendarIcon } from 'lucide-react'
import { format as dateFormat, isValid } from 'date-fns'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import { Calendar } from '~/components/ui/calendar'
import { Button } from '~/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '~/components/ui/popover'

import { cn } from '~/lib/utils'

export type FormDatepickerProps<TValues extends FieldValues> = Omit<
  React.ComponentProps<'button'>,
  'form' | 'type'
> & {
  form: UseFormReturn<TValues>
  name: Path<TValues>
  label?: string
  description?: string
  required?: boolean
  wrapperClassname?: string
  format?: string
  orientation?: 'vertical' | 'horizontal' | 'responsive'
  placeholder?: string
}

export const FormDatepicker = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  format = 'yyyy-MM-dd',
  placeholder = 'yyyy-MM-dd',
  ...props
}: FormDatepickerProps<TValues>) => {
  const [open, setOpen] = useState(false)

  const value = form.watch(name)

  const selectedDate =
    (typeof value === 'string' || typeof value === 'object') &&
    isValid(new Date(value))
      ? new Date(value)
      : undefined

  const handleSelect = (date: Date | undefined) => {
    if (!date) return

    const iso = date.toISOString()

    form.setValue(name, iso as any, { shouldValidate: true })
  }

  const displayText = selectedDate ? (
    dateFormat(selectedDate, format)
  ) : (
    <p className="text-xs">{placeholder}</p>
  )

  return (
    <Controller
      control={form.control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className={cn('gap-1', wrapperClassname)}
        >
          <FieldContent className="flex-none">
            {label && (
              <FieldLabel className="text-xs">
                {label} {required && <sup>*</sup>}
              </FieldLabel>
            )}
            {description && (
              <FieldDescription className="text-xs">
                {description}
              </FieldDescription>
            )}
          </FieldContent>

          <Popover open={open} onOpenChange={setOpen} modal>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className={cn(
                  'w-full justify-between border border-border data-[state=open]:border-ring px-3 h-9 text-left font-normal aria-invalid:border-destructive!',
                  !selectedDate && 'text-muted-foreground',
                  props.className
                )}
                {...props}
                aria-invalid={fieldState.invalid}
              >
                {displayText}
                <CalendarIcon className="ml-2 h-4 w-4 opacity-70" />
              </Button>
            </PopoverTrigger>

            <PopoverContent
              className="p-0 w-auto min-w-(--radix-popover-trigger-width)"
              align="start"
            >
              <Calendar
                mode="single"
                autoFocus
                selected={field.value}
                defaultMonth={field.value}
                onSelect={handleSelect}
                captionLayout="dropdown"
              />
            </PopoverContent>
          </Popover>

          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="text-xs" />
          )}
        </Field>
      )}
    />
  )
}
