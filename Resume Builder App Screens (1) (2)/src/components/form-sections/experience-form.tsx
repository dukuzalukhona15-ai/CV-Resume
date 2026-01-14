import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Card } from "../ui/card";
import { Experience } from "../../types/resume";
import { AISuggestionButton } from "../ai-suggestion-button";
import { Plus, Trash2 } from "lucide-react";
// Generate unique IDs for new items
const generateId = () => Math.random().toString(36).substr(2, 9);

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export function ExperienceForm({ data, onChange }: ExperienceFormProps) {
  const addExperience = () => {
    const newExperience: Experience = {
      id: generateId(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: ['']
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    const updated = data.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onChange(updated);
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(exp => exp.id !== id));
  };

  const addAchievement = (expId: string) => {
    updateExperience(expId, 'achievements', [
      ...data.find(exp => exp.id === expId)!.achievements,
      ''
    ]);
  };

  const updateAchievement = (expId: string, index: number, value: string) => {
    const experience = data.find(exp => exp.id === expId)!;
    const updatedAchievements = [...experience.achievements];
    updatedAchievements[index] = value;
    updateExperience(expId, 'achievements', updatedAchievements);
  };

  const removeAchievement = (expId: string, index: number) => {
    const experience = data.find(exp => exp.id === expId)!;
    const updatedAchievements = experience.achievements.filter((_, i) => i !== index);
    updateExperience(expId, 'achievements', updatedAchievements);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-medium mb-2">Work Experience</h2>
          <p className="text-muted-foreground">
            Add your professional experience, starting with the most recent.
          </p>
        </div>
        <Button onClick={addExperience} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Experience
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground mb-4">No work experience added yet.</p>
          <Button onClick={addExperience} variant="outline" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Your First Job
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          {data.map((experience, index) => (
            <Card key={experience.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Experience #{index + 1}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeExperience(experience.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label>Job Title *</Label>
                  <Input
                    value={experience.jobTitle}
                    onChange={(e) => updateExperience(experience.id, 'jobTitle', e.target.value)}
                    placeholder="Software Engineer"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Company *</Label>
                  <Input
                    value={experience.company}
                    onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                    placeholder="Tech Company Inc."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={experience.location}
                    onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
                    placeholder="San Francisco, CA"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Start Date *</Label>
                  <Input
                    type="month"
                    value={experience.startDate}
                    onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={experience.endDate}
                    onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                    disabled={experience.current}
                  />
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox
                    id={`current-${experience.id}`}
                    checked={experience.current}
                    onCheckedChange={(checked) => updateExperience(experience.id, 'current', checked)}
                  />
                  <Label htmlFor={`current-${experience.id}`}>I currently work here</Label>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Job Description</Label>
                    <AISuggestionButton
                      type="experience"
                      context={`${experience.jobTitle} at ${experience.company}`}
                      onSuggestion={(suggestion) => updateExperience(experience.id, 'description', suggestion)}
                    />
                  </div>
                  <Textarea
                    value={experience.description}
                    onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                    placeholder="Brief overview of your role and responsibilities..."
                    rows={3}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Key Achievements</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addAchievement(experience.id)}
                      className="gap-2"
                    >
                      <Plus className="w-3 h-3" />
                      Add Achievement
                    </Button>
                  </div>

                  {experience.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex gap-2">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <Textarea
                            value={achievement}
                            onChange={(e) => updateAchievement(experience.id, achIndex, e.target.value)}
                            placeholder="• Increased sales by 25% through improved customer engagement strategies..."
                            rows={2}
                          />
                          <div className="ml-2 flex gap-1">
                            <AISuggestionButton
                              type="achievement"
                              context={`${experience.jobTitle} achievement`}
                              onSuggestion={(suggestion) => updateAchievement(experience.id, achIndex, suggestion)}
                            />
                            {experience.achievements.length > 1 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeAchievement(experience.id, achIndex)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  <p className="text-xs text-muted-foreground">
                    Tip: Start with action verbs and include measurable results when possible.
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}