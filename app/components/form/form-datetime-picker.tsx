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
import { ScrollArea, ScrollBar } from '~/components/ui/scroll-area'

import { cn } from '~/lib/utils'

export type FormDateTimePickerProps<TValues extends FieldValues> = Omit<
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

const hours = Array.from({ length: 12 }, (_, i) => i + 1)
const minutes = [0, ...Array.from({ length: 59 }, (_, i) => i + 1)]

export const FormDateTimePicker = <TValues extends FieldValues>({
  form,
  name,
  label,
  description,
  required,
  wrapperClassname,
  format = 'yyyy-MM-dd (HH:mm aa)',
  placeholder = 'yyyy-MM-dd (HH:mm aa)',
  ...props
}: FormDateTimePickerProps<TValues>) => {
  const [open, setOpen] = useState(false)

  const value = form.watch(name)

  const selectedDate =
    (typeof value === 'string' || typeof value === 'object') &&
    isValid(new Date(value))
      ? new Date(value)
      : undefined

  const handleSelect = (selected: Date | undefined) => {
    if (!selected) return

    const current = new Date()

    selected.setHours(current.getHours())

    selected.setMinutes(current.getMinutes())

    const iso = selected.toISOString()

    form.setValue(name, iso as any, {
      shouldValidate: true,
    })
  }

  const handleTimeChange = (
    type: 'hour' | 'minute' | 'ampm',
    value: string
  ) => {
    if (!selectedDate) return
    const newDate = new Date(selectedDate)

    if (type === 'hour') {
      const hour = parseInt(value)
      const isPM = newDate.getHours() >= 12
      newDate.setHours((hour % 12) + (isPM ? 12 : 0))
    } else if (type === 'minute') {
      newDate.setMinutes(parseInt(value))
    } else if (type === 'ampm') {
      const currentHours = newDate.getHours()
      newDate.setHours(value == 'PM' ? currentHours + 12 : currentHours - 12)
    }

    const iso = newDate.toISOString()

    form.setValue(name, iso as any, {
      shouldValidate: true,
    })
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
                  'w-full justify-between border border-border data-[state=open]:border-ring px-3 h-9 text-left font-normal min-w-max aria-invalid:border-destructive!',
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
              <div className="sm:flex">
                <Calendar
                  mode="single"
                  autoFocus
                  selected={field.value}
                  defaultMonth={field.value}
                  onSelect={handleSelect}
                  captionLayout="dropdown"
                />

                <div className="flex flex-col sm:flex-row sm:h-[300px] divide-y sm:divide-y-0 sm:divide-x">
                  {/* Hours */}
                  <ScrollArea className="w-64 sm:w-auto">
                    <div className="flex sm:flex-col p-2">
                      {hours.map(hour => (
                        <Button
                          key={hour}
                          size="icon"
                          variant={
                            selectedDate &&
                            selectedDate.getHours() % 12 === hour % 12
                              ? 'default'
                              : 'ghost'
                          }
                          className="sm:w-full shrink-0 aspect-square"
                          onClick={() =>
                            handleTimeChange('hour', hour.toString())
                          }
                        >
                          {hour}
                        </Button>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" className="sm:hidden" />
                  </ScrollArea>

                  {/* Minutes */}
                  <ScrollArea className="w-64 sm:w-auto">
                    <div className="flex sm:flex-col p-2">
                      {minutes.map(minute => (
                        <Button
                          key={minute}
                          size="icon"
                          variant={
                            selectedDate && selectedDate.getMinutes() === minute
                              ? 'default'
                              : 'ghost'
                          }
                          className="sm:w-full shrink-0 aspect-square"
                          onClick={() =>
                            handleTimeChange('minute', minute.toString())
                          }
                        >
                          {minute.toString().padStart(2, '0')}
                        </Button>
                      ))}
                    </div>
                    <ScrollBar orientation="horizontal" className="sm:hidden" />
                  </ScrollArea>

                  {/* AM/PM */}
                  <ScrollArea>
                    <div className="flex sm:flex-col p-2">
                      {['AM', 'PM'].map(ampm => (
                        <Button
                          key={ampm}
                          size="icon"
                          variant={
                            selectedDate &&
                            ((ampm === 'AM' && selectedDate.getHours() < 12) ||
                              (ampm === 'PM' && selectedDate.getHours() >= 12))
                              ? 'default'
                              : 'ghost'
                          }
                          className="sm:w-full shrink-0 aspect-square"
                          onClick={() => handleTimeChange('ampm', ampm)}
                        >
                          {ampm}
                        </Button>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </div>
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
