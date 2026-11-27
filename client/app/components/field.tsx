import React from "react";
import { get, type FieldErrors, type FieldValues, type Path, type UseFormRegister } from "react-hook-form";
import { input, label } from "../constants";

export interface IInputProps<T extends FieldValues> {
  name: Path<T>;
  title?: string;
  label?: string;
  register?: UseFormRegister<T>;
  errors?: FieldErrors<T>;
  rules?: Parameters<UseFormRegister<T>>[1];
  helperText?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputType?: string;
  multiline?: boolean;
  hint?: string;
}

export function Field<T extends FieldValues>({
  name, title, label: labelText, register, errors, onChange, multiline = false,
  rules, id, helperText, hint, ...props
}: IInputProps<T> & React.InputHTMLAttributes<HTMLInputElement>) {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const errorMessage = (get(errors, name) as { message?: string } | undefined)?.message;
  const registration = register ? register(name, rules) : undefined;
  const fieldLabel = title ?? labelText;

  return (
    <div>
      {fieldLabel && <label htmlFor={inputId} className={label}>{fieldLabel}</label>}
      {multiline ? (
        <textarea id={inputId} rows={3} {...registration} className={`${input} ${props.className ?? ""}`}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input id={inputId} {...registration} {...props} className={`${input} ${props.className ?? ""}`}
          aria-invalid={Boolean(errorMessage)}
          onChange={(event) => { registration?.onChange(event); onChange?.(event); }} />
      )}
      {errorMessage ? <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errorMessage}</p>
        : helperText ? <p className="mt-1 text-xs text-neutral-500">{helperText}</p> : null}
      {hint && <p className="mt-1.5 text-sm text-neutral-500">{hint}</p>}
    </div>
  );
}
