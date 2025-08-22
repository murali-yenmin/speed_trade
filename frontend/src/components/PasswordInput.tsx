import React from 'react';
import Input from './Input';
import { UseControllerProps, FieldValues } from 'react-hook-form';

interface PasswordInputProps<T extends FieldValues> extends UseControllerProps<T> {
  label: string;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  showPasswordStrength?: boolean; // Added prop
}

const PasswordInput = <T extends FieldValues>({
  label,
  name,
  control,
  rules,
  placeholder,
  className,
  inputClassName,
  showPasswordStrength, // Destructure the prop
}: PasswordInputProps<T>) => {
  return (
    <Input
      name={name}
      control={control}
      label={label}
      type="password"
      placeholder={placeholder}
      rules={rules}
      className={className}
      inputClassName={inputClassName}
      showPasswordStrength={showPasswordStrength} // Pass the prop down
    />
  );
};

export default PasswordInput;