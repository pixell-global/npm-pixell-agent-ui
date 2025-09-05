import React from 'react'

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input type="text" {...props} />
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
	return <textarea {...props} />
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
	return <select {...props} />
}

export function Checkbox(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input type="checkbox" {...props} />
}

type RadioGroupProps = {
	name?: string
	options?: { label: string; value: string }[]
	value?: string
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function RadioGroup({ name, options = [], value, onChange }: RadioGroupProps) {
	return (
		<div role="radiogroup">
			{options.map(opt => (
				<label key={opt.value}>
					<input type="radio" name={name} value={opt.value} checked={value === opt.value} onChange={onChange} />
					{opt.label}
				</label>
			))}
		</div>
	)
}

export function Switch(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input type="checkbox" role="switch" {...props} />
}

export function NumberInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
	return <input type="number" {...props} />
} 