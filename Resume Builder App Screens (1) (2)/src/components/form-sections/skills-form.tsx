import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Plus, X, Brain, Code, Users, Award } from "lucide-react";
import { Skill } from "../../types/resume";
import { AISuggestionButton } from "../ai-suggestion-button";
import { toast } from "sonner@2.0.3";

interface SkillsFormProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

export function SkillsForm({ skills, onChange }: SkillsFormProps) {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<'technical' | 'soft' | 'language' | 'certification'>('technical');
  const [newSkillProficiency, setNewSkillProficiency] = useState<'beginner' | 'intermediate' | 'advanced' | 'expert'>('intermediate');

  const addSkill = () => {
    if (!newSkillName.trim()) {
      toast.error("Please enter a skill name");
      return;
    }

    // Check if skill already exists
    const existingSkill = skills.find(skill => 
      skill.name.toLowerCase() === newSkillName.trim().toLowerCase()
    );

    if (existingSkill) {
      toast.error("This skill already exists");
      return;
    }

    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      name: newSkillName.trim(),
      category: newSkillCategory,
      proficiency: newSkillProficiency
    };

    onChange([...skills, newSkill]);
    setNewSkillName('');
    toast.success("Skill added successfully");
  };

  const removeSkill = (id: string) => {
    onChange(skills.filter(skill => skill.id !== id));
    toast.success("Skill removed");
  };

  const updateSkill = (id: string, field: keyof Skill, value: any) => {
    const updatedSkills = skills.map(skill =>
      skill.id === id ? { ...skill, [field]: value } : skill
    );
    onChange(updatedSkills);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const getSkillsByCategory = (category: Skill['category']) => {
    return skills.filter(skill => skill.category === category);
  };

  const getCategoryIcon = (category: Skill['category']) => {
    switch (category) {
      case 'technical':
        return <Code className="w-4 h-4" />;
      case 'soft':
        return <Users className="w-4 h-4" />;
      case 'language':
        return <Brain className="w-4 h-4" />;
      case 'certification':
        return <Award className="w-4 h-4" />;
      default:
        return <Code className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: Skill['category']) => {
    switch (category) {
      case 'technical':
        return 'border-blue-300 text-blue-600 bg-blue-50';
      case 'soft':
        return 'border-green-300 text-green-600 bg-green-50';
      case 'language':
        return 'border-purple-300 text-purple-600 bg-purple-50';
      case 'certification':
        return 'border-orange-300 text-orange-600 bg-orange-50';
      default:
        return 'border-gray-300 text-gray-600 bg-gray-50';
    }
  };

  const getProficiencyColor = (proficiency: Skill['proficiency']) => {
    switch (proficiency) {
      case 'beginner':
        return 'bg-red-100 text-red-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-blue-100 text-blue-800';
      case 'expert':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSuggestions = (category: Skill['category']) => {
    switch (category) {
      case 'technical':
        return [
          "JavaScript", "TypeScript", "React", "Node.js", "Python", "Java", "C++",
          "SQL", "MongoDB", "PostgreSQL", "AWS", "Docker", "Git", "GraphQL",
          "Next.js", "Vue.js", "Angular", "Express.js", "Django", "Flask",
          "Kubernetes", "Terraform", "Jenkins", "Redis", "Elasticsearch"
        ];
      case 'soft':
        return [
          "Leadership", "Communication", "Problem Solving", "Team Collaboration",
          "Project Management", "Critical Thinking", "Adaptability", "Creativity",
          "Time Management", "Public Speaking", "Negotiation", "Mentoring",
          "Strategic Planning", "Decision Making", "Conflict Resolution"
        ];
      case 'language':
        return [
          "English", "Spanish", "French", "German", "Chinese (Mandarin)",
          "Japanese", "Korean", "Portuguese", "Italian", "Russian",
          "Arabic", "Hindi", "Dutch", "Swedish", "Norwegian"
        ];
      case 'certification':
        return [
          "AWS Certified Solutions Architect", "Google Cloud Professional",
          "Microsoft Azure Fundamentals", "Scrum Master Certification",
          "PMP Certification", "Salesforce Administrator", "Cisco CCNA",
          "CompTIA Security+", "Google Analytics Certified", "HubSpot Certification"
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2>Skills</h2>
        <p className="text-muted-foreground">
          Showcase your technical skills, soft skills, languages, and certifications to highlight your expertise.
        </p>
      </div>

      {/* Add New Skill */}
      <Card className="p-6">
        <div className="space-y-4">
          <h3 className="font-medium">Add New Skill</h3>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="skill-name">Skill Name *</Label>
              <Input
                id="skill-name"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter skill name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skill-category">Category</Label>
              <Select value={newSkillCategory} onValueChange={(value: any) => setNewSkillCategory(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="soft">Soft Skills</SelectItem>
                  <SelectItem value="language">Language</SelectItem>
                  <SelectItem value="certification">Certification</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skill-proficiency">Proficiency</Label>
              <Select value={newSkillProficiency} onValueChange={(value: any) => setNewSkillProficiency(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>&nbsp;</Label>
              <div className="flex gap-2">
                <Button type="button" onClick={addSkill} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Skill
                </Button>
                <AISuggestionButton
                  suggestions={getSuggestions(newSkillCategory)}
                  onSuggestionClick={(suggestion) => setNewSkillName(suggestion)}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Skills by Category */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({skills.length})</TabsTrigger>
          <TabsTrigger value="technical" className="gap-1">
            <Code className="w-3 h-3" />
            Technical ({getSkillsByCategory('technical').length})
          </TabsTrigger>
          <TabsTrigger value="soft" className="gap-1">
            <Users className="w-3 h-3" />
            Soft ({getSkillsByCategory('soft').length})
          </TabsTrigger>
          <TabsTrigger value="language" className="gap-1">
            <Brain className="w-3 h-3" />
            Language ({getSkillsByCategory('language').length})
          </TabsTrigger>
          <TabsTrigger value="certification" className="gap-1">
            <Award className="w-3 h-3" />
            Certs ({getSkillsByCategory('certification').length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <SkillsList 
            skills={skills} 
            onRemove={removeSkill} 
            onUpdate={updateSkill}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
            getProficiencyColor={getProficiencyColor}
          />
        </TabsContent>

        <TabsContent value="technical" className="space-y-4">
          <SkillsList 
            skills={getSkillsByCategory('technical')} 
            onRemove={removeSkill} 
            onUpdate={updateSkill}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
            getProficiencyColor={getProficiencyColor}
          />
        </TabsContent>

        <TabsContent value="soft" className="space-y-4">
          <SkillsList 
            skills={getSkillsByCategory('soft')} 
            onRemove={removeSkill} 
            onUpdate={updateSkill}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
            getProficiencyColor={getProficiencyColor}
          />
        </TabsContent>

        <TabsContent value="language" className="space-y-4">
          <SkillsList 
            skills={getSkillsByCategory('language')} 
            onRemove={removeSkill} 
            onUpdate={updateSkill}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
            getProficiencyColor={getProficiencyColor}
          />
        </TabsContent>

        <TabsContent value="certification" className="space-y-4">
          <SkillsList 
            skills={getSkillsByCategory('certification')} 
            onRemove={removeSkill} 
            onUpdate={updateSkill}
            getCategoryIcon={getCategoryIcon}
            getCategoryColor={getCategoryColor}
            getProficiencyColor={getProficiencyColor}
          />
        </TabsContent>
      </Tabs>

      {skills.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No skills added yet</p>
          <p className="text-sm">Start adding your skills to showcase your expertise</p>
        </div>
      )}
    </div>
  );
}

interface SkillsListProps {
  skills: Skill[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof Skill, value: any) => void;
  getCategoryIcon: (category: Skill['category']) => React.ReactNode;
  getCategoryColor: (category: Skill['category']) => string;
  getProficiencyColor: (proficiency: Skill['proficiency']) => string;
}

function SkillsList({ 
  skills, 
  onRemove, 
  onUpdate, 
  getCategoryIcon, 
  getCategoryColor, 
  getProficiencyColor 
}: SkillsListProps) {
  if (skills.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No skills in this category</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {skills.map((skill) => (
        <Card key={skill.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className={`flex items-center gap-2 px-2 py-1 rounded-full border ${getCategoryColor(skill.category)}`}>
                {getCategoryIcon(skill.category)}
                <span className="text-xs font-medium capitalize">{skill.category}</span>
              </div>
              
              <div className="min-w-0 flex-1">
                <Input
                  value={skill.name}
                  onChange={(e) => onUpdate(skill.id, 'name', e.target.value)}
                  className="border-none p-0 h-auto font-medium bg-transparent focus-visible:ring-0"
                />
              </div>
              
              <Badge className={getProficiencyColor(skill.proficiency)} variant="secondary">
                {skill.proficiency}
              </Badge>
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              <Select 
                value={skill.proficiency} 
                onValueChange={(value: any) => onUpdate(skill.id, 'proficiency', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => onRemove(skill.id)}
                className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}