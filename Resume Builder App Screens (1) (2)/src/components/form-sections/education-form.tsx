import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card } from "../ui/card";
import { Separator } from "../ui/separator";
import { Plus, Trash2, GraduationCap } from "lucide-react";
import { Education } from "../../types/resume";
import { AISuggestionButton } from "../ai-suggestion-button";
import { toast } from "sonner@2.0.3";

interface EducationFormProps {
  education: Education[];
  onChange: (education: Education[]) => void;
}

export function EducationForm({ education, onChange }: EducationFormProps) {
  const [expandedEducation, setExpandedEducation] = useState<string | null>(null);

  const addEducation = () => {
    const newEducation: Education = {
      id: `education-${Date.now()}`,
      degree: '',
      institution: '',
      location: '',
      graduationDate: '',
      gpa: '',
      honors: ''
    };
    onChange([...education, newEducation]);
    setExpandedEducation(newEducation.id);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    const updatedEducation = education.map(edu =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    onChange(updatedEducation);
  };

  const removeEducation = (id: string) => {
    onChange(education.filter(edu => edu.id !== id));
    if (expandedEducation === id) {
      setExpandedEducation(null);
    }
    toast.success("Education entry removed");
  };

  const getSuggestions = (field: string, educationItem: Education) => {
    switch (field) {
      case 'degree':
        return [
          "Bachelor of Science in Computer Science",
          "Bachelor of Arts in Business Administration",
          "Master of Science in Data Science",
          "Bachelor of Engineering in Software Engineering",
          "Master of Business Administration (MBA)",
          "Bachelor of Arts in Marketing",
          "Master of Science in Computer Science",
          "Bachelor of Science in Information Technology",
          "Associate Degree in Web Development",
          "Certificate in Digital Marketing"
        ];
      case 'institution':
        return [
          "University of California, Berkeley",
          "Stanford University",
          "Massachusetts Institute of Technology",
          "Harvard University",
          "State University",
          "Community College",
          "Technical Institute",
          "Online University"
        ];
      case 'honors':
        return [
          "Summa Cum Laude",
          "Magna Cum Laude",
          "Cum Laude",
          "Dean's List",
          "Honor Roll",
          "Phi Beta Kappa",
          "Academic Excellence Award",
          "Outstanding Graduate"
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2>Education</h2>
        <p className="text-muted-foreground">
          Add your educational background including degrees, certifications, and relevant coursework.
        </p>
      </div>

      <div className="space-y-4">
        {education.map((edu, index) => (
          <Card key={edu.id} className="p-6">
            <div className="space-y-4">
              {/* Education Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">
                      {edu.degree || `Education ${index + 1}`}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {edu.institution || "Click to add institution"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedEducation(
                      expandedEducation === edu.id ? null : edu.id
                    )}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {expandedEducation === edu.id ? 'Collapse' : 'Edit'}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEducation(edu.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Expanded Form */}
              {expandedEducation === edu.id && (
                <>
                  <Separator />
                  <div className="space-y-6">
                    {/* Degree and Institution */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`education-degree-${edu.id}`}>Degree/Program *</Label>
                        <div className="flex gap-2">
                          <Input
                            id={`education-degree-${edu.id}`}
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                            placeholder="Bachelor of Science in Computer Science"
                            required
                          />
                          <AISuggestionButton
                            suggestions={getSuggestions('degree', edu)}
                            onSuggestionClick={(suggestion) => updateEducation(edu.id, 'degree', suggestion)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`education-institution-${edu.id}`}>Institution *</Label>
                        <div className="flex gap-2">
                          <Input
                            id={`education-institution-${edu.id}`}
                            value={edu.institution}
                            onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                            placeholder="University Name"
                            required
                          />
                          <AISuggestionButton
                            suggestions={getSuggestions('institution', edu)}
                            onSuggestionClick={(suggestion) => updateEducation(edu.id, 'institution', suggestion)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Location and Graduation Date */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`education-location-${edu.id}`}>Location *</Label>
                        <Input
                          id={`education-location-${edu.id}`}
                          value={edu.location}
                          onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                          placeholder="City, State"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`education-graduation-${edu.id}`}>Graduation Date *</Label>
                        <Input
                          id={`education-graduation-${edu.id}`}
                          type="date"
                          value={edu.graduationDate}
                          onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* GPA and Honors */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`education-gpa-${edu.id}`}>GPA (optional)</Label>
                        <Input
                          id={`education-gpa-${edu.id}`}
                          value={edu.gpa || ''}
                          onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                          placeholder="3.75"
                          type="number"
                          step="0.01"
                          min="0"
                          max="4"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`education-honors-${edu.id}`}>Honors/Awards (optional)</Label>
                        <div className="flex gap-2">
                          <Input
                            id={`education-honors-${edu.id}`}
                            value={edu.honors || ''}
                            onChange={(e) => updateEducation(edu.id, 'honors', e.target.value)}
                            placeholder="Magna Cum Laude, Dean's List"
                          />
                          <AISuggestionButton
                            suggestions={getSuggestions('honors', edu)}
                            onSuggestionClick={(suggestion) => updateEducation(edu.id, 'honors', suggestion)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Help Text */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-900 mb-2">Tips for Education Section:</h4>
                      <ul className="text-sm text-blue-800 space-y-1">
                        <li>• List your most recent or highest degree first</li>
                        <li>• Include relevant coursework for entry-level positions</li>
                        <li>• Only include GPA if it's 3.5 or higher</li>
                        <li>• Mention honors, awards, or special recognitions</li>
                        <li>• Include relevant certifications and professional development</li>
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Card>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={addEducation}
          className="w-full border-dashed border-2 h-12 text-muted-foreground hover:text-foreground hover:border-primary/50"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Education
        </Button>
      </div>

      {education.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No education entries added yet</p>
          <p className="text-sm">Add your educational background to strengthen your resume</p>
        </div>
      )}
    </div>
  );
}