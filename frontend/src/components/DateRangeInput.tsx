import React from 'react';

interface DateRangeInputProps {
  label: string;
  id: string;
  value: any;
  onChange: (date: any) => void;
  maxDate?: any;
  minDate?: any;
}

export const DateRangeInput = ({ label, id, value, onChange, maxDate, minDate }: DateRangeInputProps) => {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input type="date" id={id} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
};
