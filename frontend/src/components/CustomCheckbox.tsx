import React, { useRef, useEffect } from 'react';

interface CustomCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  indeterminate?: boolean; // Add indeterminate prop
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ label, className, indeterminate, ...props }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = !!indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className={`flex items-center cursor-pointer ${className}`}>
      <input
        type="checkbox"
        ref={inputRef} // Assign ref to the native input
        className="hidden peer" // Hide the native checkbox
        {...props}
      />
      <div className="w-5 h-5 border-2 border-gray-700 rounded flex items-center justify-center peer-checked:bg-primary-blue peer-checked:border-primary-blue transition-all duration-200">
        <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.293 16.707a1 1 0 001.414 0l6-6a1 1 0 00-1.414-1.414L10 14.586l-4.293-4.293a1 1 0 00-1.414 1.414l5 5a1 1 0 00.001.001z"></path>
        </svg>
      </div>
      {label && <span className="ml-2 text-sm text-gray-900">{label}</span>}
    </label>
  );
};

export default CustomCheckbox;
