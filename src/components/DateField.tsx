import type { ChangeEvent } from "react";

type DateFieldProps = {
    id: string;
    label: string;
    value: string
    onDateChange: (value: string) => void; 
}

export default function DateField({id,label,value,onDateChange}: DateFieldProps) {

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        onDateChange(e.target.value)
    }

  return (
    <div className="flex flex-col gap-1">
        <label htmlFor={id} className="form-label">{label}</label>
        <input 
            type="date" 
            id={id} 
            value={value}
            className="form-input-date" 
            onChange={handleChange}
        />
    </div>
  )
}

