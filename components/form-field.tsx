import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  hint?: ReactNode;
  required?: boolean;
  wide?: boolean;
  className?: string;
};

export default function FormField({
  id,
  label,
  children,
  hint,
  required = false,
  wide = false,
  className,
}: FormFieldProps) {
  const classes = ["form-field", wide && "form-field-wide", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <label htmlFor={id}>
        {label}
        {required && (
          <>
            {" "}
            <span className="required-mark" aria-hidden="true">
              *
            </span>
          </>
        )}
      </label>
      {children}
      {hint && (
        <p className="form-field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}
