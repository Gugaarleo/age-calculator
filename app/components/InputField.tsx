import { forwardRef } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  inputBase: string;
  labelBase: string;
  errorInput: string;
  errorLabel: string;
  errorMsg: string;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      id,
      label,
      placeholder,
      registration,
      error,
      inputBase,
      labelBase,
      errorInput,
      errorLabel,
      errorMsg,
    },
    ref
  ) => {
    // react-hook-form gives us a ref in registration.ref
    const { ref: rhfRef, ...rest } = registration;

    function mergeRef(el: HTMLInputElement | null) {
      // forwardRef consumer
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = el;
      // react-hook-form ref
      rhfRef(el);
    }

    return (
      <div className="flex flex-col">
        <label
          htmlFor={id}
            className={`${labelBase} ${error ? errorLabel : ""}`}
        >
          {label}
        </label>
        <input
          id={id}
          type="number"
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputBase} ${error ? errorInput : "border-gray-300"}`}
          ref={mergeRef}
          {...rest}
        />
        {error && (
          <span id={`${id}-error`} className={errorMsg}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";