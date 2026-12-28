import type { InputHTMLAttributes, ReactElement } from 'react';
import { Field, Label, StyledInput } from './Input.styles';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

// Renderiza um campo de entrada com rótulo opcional.
export function Input({ label, id, ...props }: InputProps): ReactElement {
  if (!label) {
    return <StyledInput id={id} {...props} />;
  }

  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      <StyledInput id={id} {...props} />
    </Field>
  );
}
