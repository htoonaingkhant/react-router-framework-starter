import React, { useState } from 'react'
import {
  Controller,
  type FieldValues,
  type Path,
  type UseFormReturn,
} from 'react-hook-form'
import { Check, ChevronDownIcon } from 'lucide-react'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '~/components/ui/field'
import { Button } from '~/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '~/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '~/components/ui/popover'

import { cn } from '~/lib/utils'

export type FormSelectProps<TValues extends FieldValues> = Omit<
  React.ComponentProps<'button'>,
  'form' | 'name'
> & {
  form: UseFormReturn<TValues>
  name: Path<TValues>
  label?: string
  description?: string
  required?: boolean
  wrapperClassname?: string
  orientation?: 'vertical' | 'horizontal' | 'responsive'
  className?: string
  placeholder?: string
  searchAble?: boolean
  options: {
    label: string
    value: string
  }[]
}

export const FormSelect = <TValues extends FieldValues>({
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
  searchAble = false,
  ...props
}: FormSelectProps<TValues>) => {
  const [open, setOpen] = useState(false)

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

          <Popover open={open} onOpenChange={setOpen} modal>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className={cn(
                  'w-full justify-between border border-border data-[state=open]:border-ring px-3 h-9 text-left font-normal aria-invalid:border-destructive!',
                  {
                    'text-xs text-neutral-500': !field.value,
                  }
                )}
                aria-invalid={fieldState.invalid}
                type="button"
                {...props}
              >
                {field.value
                  ? options.find(option => option.value === field.value)?.label
                  : placeholder}
                <ChevronDownIcon className="opacity-50" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0 min-w-(--radix-popover-trigger-width)">
              <Command>
                {searchAble && (
                  <CommandInput
                    placeholder="Search option..."
                    className="h-9"
                  />
                )}

                <CommandList>
                  <CommandEmpty>No data found.</CommandEmpty>
                  <CommandGroup>
                    {options.map(option => (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        onSelect={currentValue => {
                          field.onChange(currentValue)
                          setOpen(false)
                        }}
                      >
                        {option.label}
                        <Check
                          className={cn(
                            'ml-auto',
                            field.value === option.value
                              ? 'opacity-100'
                              : 'opacity-0'
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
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
