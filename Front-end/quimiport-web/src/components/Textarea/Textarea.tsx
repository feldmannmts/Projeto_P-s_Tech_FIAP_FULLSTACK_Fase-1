import type { ReactElement, TextareaHTMLAttributes } from 'react';
import { Field, Label, StyledTextarea } from './Textarea.styles';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

// Renderiza um campo de texto multilinha pautado com rótulo opcional.
export function Textarea({ label, id, ...props }: TextareaProps): ReactElement {
  if (!label) {
    return <StyledTextarea id={id} {...props} />;
  }

  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      <StyledTextarea id={id} {...props} />
    </Field>
  );
}
