import type { ChangeEvent } from 'react'
import './FormField.css'

interface FormFieldProps {
  id: string
  name: string
  label: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  placeholder?: string
  autoComplete?: string
  multiline?: boolean
}

export default function FormField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  multiline = false,
}: FormFieldProps) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          className="form-field__control form-field__control--textarea"
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          rows={4}
          required
        />
      ) : (
        <input
          id={id}
          className="form-field__control"
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
        />
      )}
    </div>
  )
}