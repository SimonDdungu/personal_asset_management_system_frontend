import { NumberInput, SelectInput, TextInput } from '@/src/components/ui'
import DateInput from '@/src/components/ui/input/DateInput'
import { premiumFrequencyOptions } from '@/src/constants/assets_options/premium-frequency-options'
import { UpdateInsuranceFormData } from '@/src/validation/asset_properties/financial/insurance_Validation'
import { useFormContext } from 'react-hook-form'

const InsuranceEditFields = () => {
  const {register, control, formState: {errors}} = useFormContext<UpdateInsuranceFormData>()

  return (
    <div className='flex flex-col gap-y-3'>
      <div className='flex gap-x-5 items-center'>
        <TextInput label='Provider' name='provider' placeholder='Enter insurance provider' register={register} error={errors}/>
        <NumberInput label='Premium amount' name='premiumAmount' placeholder='Enter premium amount' register={register} error={errors}/>
      </div>
      <div className='flex gap-x-5 items-center'>
        <SelectInput label='Premium frequency' name='premiumFrequency' placeholder='Select premium frequency' options={premiumFrequencyOptions} register={register} control={control} error={errors}/>
        <DateInput label='Start date' name='startDate' placeholder='YYYY-MM-DD' register={register} error={errors}/>
      </div>
      <DateInput label='End date' name='endDate' placeholder='YYYY-MM-DD' register={register} error={errors}/>
    </div>
  )
}

export default InsuranceEditFields
