import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { FieldGroup } from '~/components/ui/field'
import { Button } from '~/components/ui/button'
import {
  FormCheckbox,
  FormCheckboxGroup,
  FormDatepicker,
  FormDateRangePicker,
  FormDateTimePicker,
  FormInput,
  FormMultiSelect,
  FormNumberInput,
  FormPasswordInput,
  FormRadioGroup,
  FormSelect,
} from '~/components/form'

const testFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  password: z.string().min(6, 'Password is required'),

  number: z.number().min(1, 'Number is required'),
  currency: z.number().min(1, 'Currency is required'),

  datepicker: z.string().min(1, 'Date is required'),
  dateRangePicker: z.object({
    from: z.string().min(1, 'From Date is required'),
    to: z.string().min(1, 'To Date is required'),
  }),
  datetimePicker: z.string().min(1, 'Datetime is required'),

  checkbox: z.boolean().refine(val => val === true, {
    message: 'The checkbox must be checked.',
  }),
  checkboxGroup: z.array(z.string()).min(1, 'Checkbox group is required'),

  radio: z.string().min(1, 'Radio is required'),

  select: z.string().min(1, 'Select is required'),
  multiSelect: z.array(z.string()).min(1, 'Multi Select is required'),
})

type TestFormValues = z.output<typeof testFormSchema>

const TestForm = () => {
  const form = useForm<TestFormValues>({
    resolver: zodResolver(testFormSchema),
    defaultValues: {
      name: '',
      password: '',
      number: 0,
      currency: 0,
      radio: '',
      checkbox: false,
      checkboxGroup: [],
      select: '',
      multiSelect: [],
    },
  })

  const onSubmit = (values: TestFormValues) => {
    toast.info(JSON.stringify(values, null, 2), {
      richColors: true,
      position: 'top-right',
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup className="gap-6">
        <div className="grid lg:grid-cols-4 gap-4 sm:grid-cols-2 md:grid-cols-3 w-full">
          <FormInput
            form={form}
            name="name"
            label="Name"
            required
            placeholder="Enter Name"
          />

          <FormPasswordInput
            form={form}
            name="password"
            label="Password"
            placeholder="Enter Password"
            required
          />

          <FormNumberInput
            form={form}
            name="number"
            label="Number"
            required
            placeholder="Enter Number"
          />

          <FormNumberInput
            form={form}
            name="currency"
            label="Currency"
            format="currency"
            placeholder="Enter Currency"
            required
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-4 sm:grid-cols-2 md:grid-cols-3 w-full">
          <FormDatepicker
            form={form}
            name="datepicker"
            label="Datepicker"
            required
          />

          <FormDateRangePicker
            form={form}
            name="dateRangePicker"
            label="Date Range Picker"
            required
          />

          <FormDateTimePicker
            form={form}
            name="datetimePicker"
            label="Date Range Time Picker"
            required
          />
        </div>

        <FormRadioGroup
          form={form}
          name="radio"
          label="Radio"
          options={[
            { label: 'Radio1', value: 'radio1' },
            { label: 'Radio2', value: 'radio2' },
            { label: 'Radio3', value: 'radio3' },
          ]}
          required
        />

        <FormCheckbox
          form={form}
          name="checkbox"
          label="Terms"
          checkboxLabel="I agree to the terms and conditions"
          required
        />

        <FormCheckboxGroup
          form={form}
          name="checkboxGroup"
          label="Checkbox Group"
          options={[
            { label: 'checkbox1', value: 'checkbox1' },
            { label: 'checkbox2', value: 'checkbox2' },
            { label: 'checkbox3', value: 'checkbox3' },
          ]}
          required
        />

        <div className="grid lg:grid-cols-4 gap-4 sm:grid-cols-2 md:grid-cols-3 w-full">
          <FormSelect
            form={form}
            name="select"
            label="Select"
            placeholder="Select"
            options={[
              { label: 'select1', value: 'select1' },
              { label: 'select2', value: 'select2' },
              { label: 'select3', value: 'select3' },
            ]}
            required
          />

          <FormMultiSelect
            form={form}
            name="multiSelect"
            label="Multi Select"
            placeholder="Multi Select"
            options={[
              { label: 'select1', value: 'select1' },
              { label: 'select2', value: 'select2' },
              { label: 'select3', value: 'select3' },
            ]}
            required
          />
        </div>
      </FieldGroup>

      <Button>Submit</Button>
    </form>
  )
}

export default TestForm
