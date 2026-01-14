import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { EditableText } from "./editable-text";

interface EditableSkillsProps {
  skills: { id: string; name: string; category: string; proficiency: string }[];
  onChange: (skills: string[]) => void;
  className?: string;
  disabled?: boolean;
  maxSkills?: number;
  variant?: 'default' | 'modern' | 'creative';
}

export function EditableSkills({ 
  skills, 
  onChange, 
  className = "",
  disabled = false,
  maxSkills = 20,
  variant = 'default'
}: EditableSkillsProps) {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const skillNames = skills.map(skill => skill.name);

  const handleSkillChange = (index: number, value: string) => {
    const newSkills = [...skillNames];
    newSkills[index] = value;
    onChange(newSkills);
  };

  const handleSkillDelete = (index: number) => {
    const newSkills = skillNames.filter((_, i) => i !== index);
    onChange(newSkills);
  };

  const handleAddSkill = (value: string) => {
    if (value.trim()) {
      onChange([...skillNames, value.trim()]);
    }
    setIsAddingNew(false);
  };

  const getBadgeStyle = (index?: number) => {
    switch (variant) {
      case 'modern':
        return "bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0 px-3 py-1";
      case 'creative':
        const colorIndex = (index || 0) % 4;
        const colorClasses = [
          'bg-gradient-to-r from-blue-500 to-blue-600',
          'bg-gradient-to-r from-purple-500 to-purple-600', 
          'bg-gradient-to-r from-pink-500 to-pink-600',
          'bg-gradient-to-r from-indigo-500 to-indigo-600'
        ];
        return `text-white border-0 px-4 py-2 text-sm font-medium rounded-full shadow-lg ${colorClasses[colorIndex]}`;
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (disabled) {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {skills.map((skill, index) => (
          <Badge 
            key={skill.id} 
            variant={variant === 'default' ? "secondary" : undefined}
            className={getBadgeStyle(index)}
          >
            {skill.name}
          </Badge>
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2 mb-3">
        {skillNames.map((skill, index) => (
          <div key={index} className="group relative">
            <Badge 
              variant={variant === 'default' ? "secondary" : undefined}
              className={`pr-6 cursor-pointer transition-colors ${
                variant === 'default' ? 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200' : 
                getBadgeStyle(index) + ' hover:opacity-90'
              }`}
            >
              <EditableText
                value={skill}
                onChange={(value) => handleSkillChange(index, value)}
                placeholder="Skill name"
                variant="span"
                className="text-xs"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSkillDelete(index)}
                className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity h-4 w-4 p-0 hover:bg-red-100 hover:text-red-600 rounded-full"
                title="Delete skill"
              >
                <X className="w-2 h-2" />
              </Button>
            </Badge>
          </div>
        ))}
      </div>

      {isAddingNew ? (
        <div className="inline-block">
          <Badge 
            variant="outline" 
            className="border-dashed border-blue-300 bg-blue-50"
          >
            <EditableText
              value=""
              onChange={handleAddSkill}
              placeholder="Enter skill"
              variant="span"
              className="text-xs text-blue-600"
            />
          </Badge>
        </div>
      ) : (
        skillNames.length < maxSkills && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAddingNew(true)}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 gap-2 h-6 text-xs px-2"
          >
            <Plus className="w-3 h-3" />
            Add skill
          </Button>
        )
      )}
    </div>
  );
}