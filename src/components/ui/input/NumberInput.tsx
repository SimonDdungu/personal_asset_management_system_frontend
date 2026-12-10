import React from 'react'
import { FieldErrors } from "react-hook-form";

interface TextInputProps {
    name: string,
    id?: string,
    placeholder?: string,
    label?: string,
    width?: string,
    height?: string,
    fontSize?: string,
    register?: any,
    error?: FieldErrors,
    required?: boolean,
    max?: number
}

const NumberInput = ({name, id, placeholder, label, width, height, fontSize, register, error, max, required}: TextInputProps) => {
     const errorMessage = error?.[name]?.message as string | undefined;

    return (
        <div className='relative pb-4 w-full'>
            <label htmlFor={name} className={`${errorMessage ? "text-red-600" : "text-black"} text-xs blockmb-1`}>
                {label}{required && <span className="text-red-600">*</span>}
            </label>

            <input 
                type='text'
                inputMode="decimal"
                name={name}
                maxLength={max}
                {...register(name, {
                    setValueAs: (value: string) => value === "" ? null : Number(String(value).replace(/,/g, "")),
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                          const rawValue = e.target.value.replace(/[^\d.]/g, "").replace(/^(\d*\.?\d{0,2}).*$/, "$1");

                        const numberValue = rawValue === "" ? "" : Number(rawValue);

                        // Store the unformatted value
                        e.target.value = rawValue;

                        // Format what the user sees
                        if (numberValue !== "") {
                            e.target.value = numberValue.toLocaleString("en-US");
                        }
                    }
                })}
                id={id}
                placeholder={placeholder}
                className={`outline-none leading-normal border  placeholder:text-gray-600 ${errorMessage ? "border-red-500" : "border-blue-600"} rounded-lg px-2 py-2 ${width ? width : "w-full"} ${height ? height : ""} ${fontSize ? fontSize : "text-base xl:text-sm"} `}
            />

            {errorMessage && <span className='absolute bottom-0 left-1 text-red-600 text-xs'>{errorMessage}</span>}
        </div>
  )
}

export default NumberInput