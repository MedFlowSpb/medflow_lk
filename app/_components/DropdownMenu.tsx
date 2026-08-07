'use client';

import { useEffect, useRef } from 'react';
import '../_styles/DropdownMenu.css';

interface DropdownMenuProps {
  isOpen: boolean;
  position: { top: number; left: number };
  onClose: () => void;
  onAction: (action: string) => void;
  items: { id: string; label: string }[];
}

export default function DropdownMenu({
  isOpen,
  position,
  onClose,
  onAction,
  items
}: DropdownMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleScroll = () => isOpen && onClose();
    const handleResize = () => isOpen && onClose();

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={menuRef} className={`dropdownMenu ${isOpen ? 'active' : ''}`} style={{ top: `${position.top}px`, left: `${position.left}px` }}>
      {items.map((item) => (
        <button key={item.id} onClick={() => onAction(item.id)} className="menuItem">{item.label}</button>
      ))}
    </div>
  );
}