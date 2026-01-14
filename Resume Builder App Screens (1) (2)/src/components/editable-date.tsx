import { useState, useRef, useEffect } from "react";
import { cn } from "./ui/utils";

interface EditableDateProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  allowEmpty?: boolean;
}

export function EditableDate({ 
  value, 
  onChange, 
  placeholder = "MM/YYYY", 
  className = "",
  disabled = false,
  allowEmpty = false
}: EditableDateProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return placeholder;
    
    // Convert YYYY-MM to MM/YYYY for display
    if (dateStr.includes('-')) {
      const [year, month] = dateStr.split('-');
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                         'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthIndex = parseInt(month) - 1;
      if (monthIndex >= 0 && monthIndex < 12) {
        return `${monthNames[monthIndex]} ${year}`;
      }
    }
    
    return dateStr;
  };

  const handleSave = () => {
    if (allowEmpty || tempValue.trim()) {
      onChange(tempValue);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  const displayValue = formatDisplayDate(value);
  const isEmpty = !value;

  if (disabled) {
    return <span className={className}>{displayValue}</span>;
  }

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="month"
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={cn(
          "bg-white border-2 border-blue-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500 text-sm",
          className
        )}
        placeholder={placeholder}
      />
    );
  }

  return (
    <span
      onClick={() => setIsEditing(true)}
      className={cn(
        "cursor-pointer hover:bg-blue-50 hover:outline hover:outline-1 hover:outline-blue-300 rounded px-1 py-0.5 transition-all duration-200",
        isEmpty && "text-gray-400 italic",
        className
      )}
      title="Click to edit date"
    >
      {displayValue}
    </span>
  );
}