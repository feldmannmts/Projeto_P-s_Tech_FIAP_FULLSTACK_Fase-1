import type { ReactElement, SelectHTMLAttributes } from 'react';
import { Field, Label, StyledSelect } from './Select.styles';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

// Renderiza um campo select com rótulo opcional.
export function Select({ label, id, ...props }: SelectProps): ReactElement {
  if (!label) {
    return <StyledSelect id={id} {...props} />;
  }

  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      <StyledSelect id={id} {...props} />
    </Field>
  );
}
