import { useState, useRef, useEffect } from "react";
import { cn } from "./ui/utils";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  multiline?: boolean;
  disabled?: boolean;
  variant?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function EditableText({ 
  value, 
  onChange, 
  placeholder = "Click to edit", 
  className = "",
  multiline = false,
  disabled = false,
  variant = 'p'
}: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement) {
        inputRef.current.select();
      } else {
        // For textarea
        inputRef.current.setSelectionRange(0, inputRef.current.value.length);
      }
    }
  }, [isEditing]);

  const handleSave = () => {
    onChange(tempValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Enter' && e.metaKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  const displayValue = value || placeholder;
  const isEmpty = !value;

  if (disabled) {
    const Element = variant === 'h1' ? 'h1' : 
                   variant === 'h2' ? 'h2' : 
                   variant === 'h3' ? 'h3' : 
                   variant === 'span' ? 'span' : 'p';
    
    return <Element className={className}>{displayValue}</Element>;
  }

  if (isEditing) {
    const commonProps = {
      ref: inputRef as any,
      value: tempValue,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setTempValue(e.target.value),
      onBlur: handleSave,
      onKeyDown: handleKeyDown,
      className: cn(
        "bg-white border-2 border-blue-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500",
        className
      ),
      placeholder
    };

    if (multiline) {
      return (
        <textarea
          {...commonProps}
          rows={3}
          className={cn(commonProps.className, "resize-none")}
        />
      );
    }

    return <input type="text" {...commonProps} />;
  }

  const Element = variant === 'h1' ? 'h1' : 
                 variant === 'h2' ? 'h2' : 
                 variant === 'h3' ? 'h3' : 
                 variant === 'span' ? 'span' : 'p';

  return (
    <Element
      onClick={() => setIsEditing(true)}
      className={cn(
        "cursor-pointer hover:bg-blue-50 hover:outline hover:outline-1 hover:outline-blue-300 rounded px-1 py-0.5 transition-all duration-200 min-h-[1.2em] group",
        isEmpty && "text-gray-400 italic relative",
        className
      )}
      title={isEmpty ? "Click to add content" : "Click to edit"}
    >
      {displayValue}
      {isEmpty && (
        <span className="absolute -top-1 -right-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity bg-blue-100 text-blue-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
          ✏️
        </span>
      )}
    </Element>
  );
}