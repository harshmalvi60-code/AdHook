"use client";

import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";

const fieldBase =
  "w-full h-12 px-4 rounded-xl border bg-white text-ink placeholder:text-ink-400 transition-colors duration-150 focus-brand";
const fieldOk = "border-ink/15 hover:border-ink/30 focus:border-brand";
const fieldErr = "border-red-400/70 focus:border-red-500";

type LabelProps = { htmlFor?: string; required?: boolean; children: ReactNode };
export function Label({ htmlFor, required, children }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="block mb-2 text-sm font-medium text-ink-700">
      {children}
      {required && <span className="text-brand ml-0.5">*</span>}
    </label>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  hint?: string;
  label?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { error, hint, label, id, className, required, ...rest },
  ref
) {
  const fieldId = id ?? rest.name;
  return (
    <div className="w-full">
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      <input
        ref={ref}
        id={fieldId}
        className={clsx(fieldBase, error ? fieldErr : fieldOk, className)}
        aria-invalid={!!error}
        {...rest}
      />
      {error ? (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  error?: string;
  hint?: string;
  label?: string;
  options: { value: string; label: string }[];
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { error, hint, label, id, className, required, options, ...rest },
  ref
) {
  const fieldId = id ?? rest.name;
  return (
    <div className="w-full">
      {label && (
        <Label htmlFor={fieldId} required={required}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={fieldId}
          className={clsx(
            fieldBase,
            "appearance-none pr-10 cursor-pointer",
            error ? fieldErr : fieldOk,
            className
          )}
          aria-invalid={!!error}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500 pointer-events-none"
          fill="currentColor"
        >
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
        </svg>
      </div>
      {error ? (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
});
