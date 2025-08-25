import React, { useState } from 'react';
import { useController, UseControllerProps, FieldValues } from 'react-hook-form';
import ErrorMessage from './ErrorMessage';
import { ReactComponent as EyeIcon } from '../assets/svg/EyeIcon.svg';
import { ReactComponent as EyeOffIcon } from '../assets/svg/EyeOffIcon.svg';

interface InputProps<T extends FieldValues> extends UseControllerProps<T> {
  label: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  required?: boolean;
}

const Input = <T extends FieldValues>({
  label,
  name,
  control,
  rules,
  type = 'text',
  placeholder,
  className,
  inputClassName,
  required,
}: InputProps<T>) => {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
  });

  const [showPassword, setShowPassword] = useState(false);

  const errors = fieldState.error ? [fieldState.error.message || 'Invalid value'] : [];

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className={className}>
      <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <input
          id={field.name}
          {...field}
          type={inputType}
          placeholder={placeholder}
          className={`mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none sm:text-sm ${inputClassName}`}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            {showPassword ? (
              <EyeOffIcon className="h-5 w-5 text-gray-400" />
            ) : (
              <EyeIcon className="h-5 w-5 text-gray-400" />
            )}
          </button>
        )}
      </div>
      
      <ErrorMessage errors={errors} />
    </div>
  );
};

export default Input;