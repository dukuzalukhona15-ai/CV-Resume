import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "./ui/button";
import { EditableText } from "./editable-text";

interface EditableListProps {
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  maxItems?: number;
}

export function EditableList({ 
  items, 
  onChange, 
  placeholder = "Click to add item", 
  className = "",
  disabled = false,
  maxItems = 10
}: EditableListProps) {
  const [isAddingNew, setIsAddingNew] = useState(false);

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    onChange(newItems);
  };

  const handleItemDelete = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  const handleAddItem = (value: string) => {
    if (value.trim()) {
      onChange([...items, value.trim()]);
    }
    setIsAddingNew(false);
  };

  if (disabled) {
    return (
      <ul className={className}>
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-current rounded-full mt-2 flex-shrink-0"></div>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={className}>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="group flex items-start gap-3 hover:bg-blue-25 rounded p-1 -m-1 transition-colors">
            <div className="w-1.5 h-1.5 bg-current rounded-full mt-2 flex-shrink-0"></div>
            <div className="flex-1 min-w-0">
              <EditableText
                value={item}
                onChange={(value) => handleItemChange(index, value)}
                placeholder="Enter achievement or responsibility"
                multiline
                className="w-full"
              />
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleItemDelete(index)}
              className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
              title="Delete item"
            >
              <X className="w-3 h-3" />
            </Button>
          </li>
        ))}
      </ul>

      {isAddingNew ? (
        <div className="mt-3 flex items-start gap-3">
          <div className="w-1.5 h-1.5 bg-current rounded-full mt-2 flex-shrink-0"></div>
          <div className="flex-1">
            <EditableText
              value=""
              onChange={handleAddItem}
              placeholder={placeholder}
              multiline
              className="w-full"
            />
          </div>
        </div>
      ) : (
        items.length < maxItems && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAddingNew(true)}
            className="mt-3 text-blue-600 hover:text-blue-700 hover:bg-blue-50 gap-2 h-8"
          >
            <Plus className="w-3 h-3" />
            Add item
          </Button>
        )
      )}
    </div>
  );
}