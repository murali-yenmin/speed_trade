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
  // For password strength and visibility
  showPasswordStrength?: boolean;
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
  showPasswordStrength = false,
}: InputProps<T>) => {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0); // 0-100

  const errors = fieldState.error ? [fieldState.error.message || 'Invalid value'] : [];

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length > 0) {
      strength = 20; // Base strength for non-empty password
    }
    if (password.length >= 8) {
      strength += 20;
    }
    if (/[A-Z]/.test(password)) {
      strength += 20;
    }
    if (/[a-z]/.test(password)) {
      strength += 20;
    }
    if (/[0-9]/.test(password)) {
      strength += 10;
    }
    if (/[^A-Za-z0-9]/.test(password)) {
      strength += 10;
    }
    setPasswordStrength(Math.min(strength, 100));
  };

  React.useEffect(() => {
    if (type === 'password' && showPasswordStrength) {
      console.log('Password field value:', field.value);
      calculatePasswordStrength(field.value || '');
    }
  }, [field.value, type, showPasswordStrength]);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  const getStrengthColor = () => {
    if (passwordStrength < 40) return 'bg-red-500';
    if (passwordStrength < 70) return 'bg-orange-500';
    return 'bg-green-500';
  };

  const getStrengthLabel = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength < 40) return 'Weak';
    if (passwordStrength < 70) return 'Medium';
    return 'Strong';
  };

  return (
    <div className={className}>
      <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
        {label}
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
      {type === 'password' && showPasswordStrength && (
        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full transition-all duration-300 ${getStrengthColor()}`}
              style={{ width: `${passwordStrength}%` }}
            ></div>
          </div>
          <p className={`text-sm mt-1 ${getStrengthColor().replace('bg-', 'text-')}`}>
            {getStrengthLabel()}
          </p>
        </div>
      )}
      <ErrorMessage errors={errors} />
    </div>
  );
};

export default Input;