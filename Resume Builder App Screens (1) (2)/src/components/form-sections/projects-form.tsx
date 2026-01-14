import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Plus, Trash2, ExternalLink, Calendar, X } from "lucide-react";
import { Project, ProjectDocument } from "../../types/resume";
import { DocumentUpload } from "../document-upload";
import { AISuggestionButton } from "../ai-suggestion-button";
import { toast } from "sonner@2.0.3";

interface ProjectsFormProps {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}

export function ProjectsForm({ projects, onChange }: ProjectsFormProps) {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const addProject = () => {
    const newProject: Project = {
      id: `project-${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      url: '',
      startDate: '',
      endDate: '',
      documents: []
    };
    onChange([...projects, newProject]);
    setExpandedProject(newProject.id);
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    const updatedProjects = projects.map(project =>
      project.id === id ? { ...project, [field]: value } : project
    );
    onChange(updatedProjects);
  };

  const removeProject = (id: string) => {
    onChange(projects.filter(project => project.id !== id));
    if (expandedProject === id) {
      setExpandedProject(null);
    }
    toast.success("Project removed");
  };

  const addTechnology = (projectId: string, technology: string) => {
    if (!technology.trim()) return;
    
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    if (project.technologies.includes(technology.trim())) {
      toast.error("Technology already added");
      return;
    }

    const updatedTechnologies = [...project.technologies, technology.trim()];
    updateProject(projectId, 'technologies', updatedTechnologies);
  };

  const removeTechnology = (projectId: string, technologyToRemove: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const updatedTechnologies = project.technologies.filter(tech => tech !== technologyToRemove);
    updateProject(projectId, 'technologies', updatedTechnologies);
  };

  const updateDocuments = (projectId: string, documents: ProjectDocument[]) => {
    updateProject(projectId, 'documents', documents);
  };

  const handleTechnologyKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, projectId: string) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const input = e.target as HTMLInputElement;
      addTechnology(projectId, input.value);
      input.value = '';
    }
  };

  const getSuggestions = (field: string, project: Project) => {
    switch (field) {
      case 'name':
        return [
          "E-commerce Web Application",
          "Mobile Task Manager App",
          "Data Visualization Dashboard",
          "Machine Learning Classifier",
          "REST API Backend Service"
        ];
      case 'description':
        return [
          `Developed a ${project.name.toLowerCase() || 'full-stack application'} using modern web technologies with responsive design and optimized performance.`,
          `Built and deployed a scalable ${project.name.toLowerCase() || 'application'} with user authentication, data persistence, and real-time features.`,
          `Created an intuitive ${project.name.toLowerCase() || 'solution'} that improved user experience and increased efficiency by implementing best practices.`
        ];
      case 'technologies':
        return [
          "React", "Node.js", "TypeScript", "Python", "JavaScript",
          "MongoDB", "PostgreSQL", "AWS", "Docker", "Git",
          "Next.js", "Express.js", "Tailwind CSS", "Firebase", "GraphQL"
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2>Projects</h2>
        <p className="text-muted-foreground">
          Showcase your personal or professional projects that demonstrate your skills and experience.
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <Card key={project.id} className="p-6">
            <div className="space-y-4">
              {/* Project Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">
                      {project.name || `Project ${index + 1}`}
                    </h3>
                    {project.url && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(project.url, '_blank')}
                        className="h-6 w-6 p-0"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {project.description || "Click to add description"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedProject(
                      expandedProject === project.id ? null : project.id
                    )}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {expandedProject === project.id ? 'Collapse' : 'Edit'}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeProject(project.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Expanded Form */}
              {expandedProject === project.id && (
                <>
                  <Separator />
                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`project-name-${project.id}`}>Project Name *</Label>
                        <div className="flex gap-2">
                          <Input
                            id={`project-name-${project.id}`}
                            value={project.name}
                            onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                            placeholder="Enter project name"
                            required
                          />
                          <AISuggestionButton
                            suggestions={getSuggestions('name', project)}
                            onSuggestionClick={(suggestion) => updateProject(project.id, 'name', suggestion)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`project-url-${project.id}`}>Project URL</Label>
                        <Input
                          id={`project-url-${project.id}`}
                          value={project.url || ''}
                          onChange={(e) => updateProject(project.id, 'url', e.target.value)}
                          placeholder="https://github.com/username/project"
                        />
                      </div>
                    </div>

                    {/* Dates */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`project-start-${project.id}`}>Start Date *</Label>
                        <Input
                          id={`project-start-${project.id}`}
                          type="date"
                          value={project.startDate}
                          onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor={`project-end-${project.id}`}>End Date</Label>
                        <Input
                          id={`project-end-${project.id}`}
                          type="date"
                          value={project.endDate || ''}
                          onChange={(e) => updateProject(project.id, 'endDate', e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor={`project-description-${project.id}`}>Description *</Label>
                      <div className="flex gap-2">
                        <Textarea
                          id={`project-description-${project.id}`}
                          value={project.description}
                          onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                          placeholder="Describe the project, your role, and key accomplishments..."
                          rows={4}
                          className="flex-1"
                          required
                        />
                        <AISuggestionButton
                          suggestions={getSuggestions('description', project)}
                          onSuggestionClick={(suggestion) => updateProject(project.id, 'description', suggestion)}
                          className="self-start"
                        />
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <Label>Technologies Used</Label>
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add technology (press Enter)"
                            onKeyDown={(e) => handleTechnologyKeyDown(e, project.id)}
                          />
                          <AISuggestionButton
                            suggestions={getSuggestions('technologies', project)}
                            onSuggestionClick={(suggestion) => addTechnology(project.id, suggestion)}
                          />
                        </div>
                        
                        {project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="gap-2">
                                {tech}
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeTechnology(project.id, tech)}
                                  className="h-4 w-4 p-0 hover:bg-red-100 hover:text-red-600"
                                >
                                  <X className="w-3 h-3" />
                                </Button>
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Document Upload */}
                    <div className="space-y-2">
                      <Label>Project Documents</Label>
                      <p className="text-sm text-muted-foreground">
                        Upload relevant documents like project specifications, screenshots, or documentation.
                      </p>
                      <DocumentUpload
                        documents={project.documents || []}
                        onChange={(documents) => updateDocuments(project.id, documents)}
                        maxFiles={5}
                        maxFileSize={10}
                        acceptedTypes={['.pdf', '.doc', '.docx', '.txt', '.md', '.png', '.jpg', '.jpeg']}
                      />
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
          onClick={addProject}
          className="w-full border-dashed border-2 h-12 text-muted-foreground hover:text-foreground hover:border-primary/50"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>

      {projects.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No projects added yet</p>
          <p className="text-sm">Add your first project to showcase your work</p>
        </div>
      )}
    </div>
  );
}