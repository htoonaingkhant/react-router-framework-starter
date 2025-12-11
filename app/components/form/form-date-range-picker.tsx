import React, { useState, type JSX } from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import { ArrowLeftRight, CalendarIcon } from 'lucide-react'
import { format as dateFormat } from 'date-fns'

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

export type FormDateRangePickerProps<TValues extends FieldValues> = Omit<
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
  placeholder?: React.ReactNode | JSX.Element
}

export const FormDateRangePicker = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  format = 'yyyy-MM-dd',
  placeholder = (
    <p className="flex items-center gap-1.5 text-xs">
      yyyy-MM-dd <ArrowLeftRight className="size-3" /> yyyy-MM-dd
    </p>
  ),
  ...props
}: FormDateRangePickerProps<TValues>) => {
  const [open, setOpen] = useState(false)

  const value = form.watch(name) as {
    from?: string | Date
    to?: string | Date
  }

  const handleSelect = (range: { from?: Date; to?: Date } | undefined) => {
    if (!range) return

    form.setValue(
      name,
      {
        from: range.from ? new Date(range?.from)?.toISOString() : undefined,
        to: range.to ? new Date(range?.to)?.toISOString() : undefined,
      } as any,
      { shouldValidate: true }
    )
  }

  const displayText =
    value?.from && value?.to ? (
      <p className="flex items-center gap-1.5 text-sm">
        {dateFormat(value.from, format)} <ArrowLeftRight className="size-3" />
        {dateFormat(value.to, format)}
      </p>
    ) : (
      placeholder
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
                variant="ghost"
                className={cn(
                  'w-full justify-between border border-border text-left font-normal px-3 h-9 min-w-max  aria-invalid:border-destructive!',
                  !field?.value?.from && 'text-muted-foreground',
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
                mode="range"
                autoFocus
                numberOfMonths={2}
                selected={field.value}
                defaultMonth={field.value?.from}
                onSelect={handleSelect}
                captionLayout="label"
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
