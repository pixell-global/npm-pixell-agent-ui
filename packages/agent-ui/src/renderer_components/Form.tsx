import React from 'react'

type FormProps = {
	onSubmit?: (e: React.FormEvent) => void
	children?: React.ReactNode
}

export function Form({ onSubmit, children }: FormProps) {
	return (
		<form onSubmit={onSubmit}>
			{children}
		</form>
	)
}

type FormFieldProps = {
	label?: string
	hint?: string
	error?: string
	required?: boolean
	for?: string
	children?: React.ReactNode
}

export function FormField({ label, hint, error, required, for: htmlFor, children }: FormFieldProps) {
	return (
		<div>
			{label ? <label htmlFor={htmlFor}>{label}{required ? ' *' : ''}</label> : null}
			<div>{children}</div>
			{hint ? <div aria-live="polite">{hint}</div> : null}
			{error ? <div role="alert">{error}</div> : null}
		</div>
	)
} 