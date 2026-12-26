
type DateFieldProps = {
    id: string;
    label: string
}

export default function DateField({id,label}: DateFieldProps) {
  return (
    <div className="flex flex-col gap-1">
        <label htmlFor={id} className="form-label">{label}</label>
        <input type="date" id={id} className="form-input-date" />
    </div>
  )
}

