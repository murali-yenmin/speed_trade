import React from 'react';

export const Search = ({ placeholder, onChange, value }: { placeholder?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; value?: string }) => {
  return (
    <div>
      <input type="text" placeholder={placeholder} onChange={onChange} value={value} />
    </div>
  );
};