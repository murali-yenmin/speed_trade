import React, { useState, useEffect } from 'react';
import { ReactComponent as CheckIcon } from '../assets/svg/CheckIcon.svg';

interface PasswordStrengthProps {
  password?: string;
}

// ✅ Define allowed keys
type RequirementKey = 'length' | 'specialChar' | 'upperLowerCase' | 'numeric';

interface RequirementState {
  length: boolean;
  specialChar: boolean;
  upperLowerCase: boolean;
  numeric: boolean;
}

const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password = '' }) => {
  const [requirements, setRequirements] = useState<RequirementState>({
    length: false,
    specialChar: false,
    upperLowerCase: false,
    numeric: false,
  });

  useEffect(() => {
    setRequirements({
      length: password.length >= 8,
      specialChar: /[^A-Za-z0-9]/.test(password),
      upperLowerCase: /[a-z]/.test(password) && /[A-Z]/.test(password),
      numeric: /[0-9]/.test(password),
    });
  }, [password]);

  // ✅ Keys are strongly typed now
  const requirementList: { key: RequirementKey; text: string }[] = [
    { key: 'length', text: '8 or more characters' },
    { key: 'specialChar', text: '1 Special Character' },
    { key: 'upperLowerCase', text: 'Both Lower & Uppercase letters' },
    { key: 'numeric', text: '1 Numeric' },
  ];

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {requirementList.map((req) => (
        <div key={req.key} className={`flex items-center text-sm px-3 py-1 rounded-full border ${requirements[req.key] ? 'border-primary-blue text-primary-blue' : 'border-gray-300 text-gray-500'}`}>
          <CheckIcon className={`h-4 w-4 mr-2 ${requirements[req.key] ? 'text-primary-blue' : 'text-gray-300'}`} />
          {req.text}
        </div>
      ))}
    </div>
  );
};

export default PasswordStrength;
