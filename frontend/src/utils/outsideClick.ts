import React from 'react';

interface OutsideClickProps {
  wrapperRef: React.RefObject<HTMLElement | null>;
  setIsOpen: (isOpen: boolean) => void;
}

const OutsideClick = ({ wrapperRef, setIsOpen }: OutsideClickProps) => {
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [wrapperRef, setIsOpen]);
};

export default OutsideClick;