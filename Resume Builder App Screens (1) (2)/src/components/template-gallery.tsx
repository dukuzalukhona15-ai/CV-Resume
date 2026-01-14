import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Eye } from "lucide-react";
import { ResumeData } from "../types/resume";
import { ResumePreview } from "./resume-preview";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

interface Template {
  id: 'minimal' | 'modern' | 'creative';
  name: string;
  description: string;
  features: string[];
  preview: string;
  atsScore: number;
  bestFor: string[];
}

interface TemplateGalleryProps {
  selectedTemplate: 'minimal' | 'modern' | 'creative';
  onTemplateSelect: (template: 'minimal' | 'modern' | 'creative') => void;
  resumeData: ResumeData;
}

const templates: Template[] = [
  {
    id: 'minimal',
    name: 'Minimal Professional',
    description: 'Clean, ATS-friendly design that focuses on content readability and passes all applicant tracking systems.',
    features: ['ATS-Optimized', 'Clean Typography', 'Easy to Scan', 'Professional'],
    preview: 'A clean, traditional layout with clear sections and minimal styling.',
    atsScore: 95,
    bestFor: ['Corporate Jobs', 'Finance', 'Consulting', 'Government', 'Traditional Industries']
  },
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Contemporary design with subtle colors and modern typography while maintaining excellent ATS compatibility.',
    features: ['Modern Design', 'Color Accents', 'Timeline Layout', 'ATS-Compatible'],
    preview: 'A contemporary layout with timeline design and professional color accents.',
    atsScore: 90,
    bestFor: ['Tech Companies', 'Startups', 'Marketing', 'Design', 'Modern Industries']
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    description: 'Eye-catching design with gradients and creative elements, perfect for creative roles while staying scannable.',
    features: ['Creative Design', 'Gradient Elements', 'Visual Appeal', 'Scannable'],
    preview: 'A visually appealing layout with creative elements and gradient styling.',
    atsScore: 80,
    bestFor: ['Creative Agencies', 'Design Roles', 'Marketing', 'Media', 'Freelancing']
  }
];

export function TemplateGallery({ selectedTemplate, onTemplateSelect, resumeData }: TemplateGalleryProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-medium mb-2">Choose Your Template</h2>
        <p className="text-muted-foreground">
          Select a resume template that matches your industry and personal style. All templates are designed to be ATS-friendly.
        </p>
      </div>

      <div className="grid gap-8">
        {templates.map((template) => (
          <Card key={template.id} className={`p-6 transition-all ${
            selectedTemplate === template.id ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'
          }`}>
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Template Info */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-medium">{template.name}</h3>
                    {selectedTemplate === template.id && (
                      <Badge className="bg-primary text-primary-foreground gap-1">
                        <Check className="w-3 h-3" />
                        Selected
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">ATS Score:</span>
                    <Badge variant={template.atsScore >= 90 ? 'default' : template.atsScore >= 80 ? 'secondary' : 'outline'}>
                      {template.atsScore}%
                    </Badge>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {template.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">Key Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {template.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Best For</h4>
                    <div className="flex flex-wrap gap-2">
                      {template.bestFor.map((industry, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {industry}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => onTemplateSelect(template.id)}
                    className={selectedTemplate === template.id ? 'gap-2' : ''}
                  >
                    {selectedTemplate === template.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        Selected
                      </>
                    ) : (
                      'Select Template'
                    )}
                  </Button>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        <Eye className="w-4 h-4" />
                        Full Preview
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl h-[80vh] overflow-hidden">
                      <DialogHeader>
                        <DialogTitle>{template.name} - Full Preview</DialogTitle>
                        <DialogDescription>
                          Preview your resume with the {template.name} template design
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex-1 overflow-y-auto">
                        <div className="transform scale-75 origin-top-left w-[133%] h-[133%]">
                          <ResumePreview 
                            data={resumeData} 
                            template={template.id}
                          />
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Template Preview */}
              <div className="lg:max-w-sm">
                <div className="border rounded-lg overflow-hidden bg-gray-50">
                  <div className="p-2">
                    <div className="transform scale-50 origin-top-left w-[200%] h-[300px] overflow-hidden">
                      <ResumePreview 
                        data={{
                          ...resumeData,
                          personalInfo: {
                            ...resumeData.personalInfo,
                            fullName: resumeData.personalInfo.fullName || 'John Doe',
                            email: resumeData.personalInfo.email || 'john.doe@email.com',
                            phone: resumeData.personalInfo.phone || '+1 (555) 123-4567',
                            location: resumeData.personalInfo.location || 'San Francisco, CA',
                            summary: resumeData.personalInfo.summary || 'Experienced professional with expertise in delivering high-quality solutions and driving business growth through innovative approaches and collaborative leadership.'
                          },
                          experience: resumeData.experience.length > 0 ? resumeData.experience : [{
                            id: '1',
                            jobTitle: 'Senior Software Engineer',
                            company: 'Tech Company Inc.',
                            location: 'San Francisco, CA',
                            startDate: '2022-01',
                            endDate: '',
                            current: true,
                            description: 'Lead development of scalable web applications using modern technologies.',
                            achievements: ['Increased system performance by 40%', 'Led team of 5 developers']
                          }],
                          skills: resumeData.skills.length > 0 ? resumeData.skills : [
                            { id: '1', name: 'JavaScript', category: 'technical' as const, proficiency: 'expert' as const },
                            { id: '2', name: 'React', category: 'technical' as const, proficiency: 'expert' as const },
                            { id: '3', name: 'Node.js', category: 'technical' as const, proficiency: 'advanced' as const }
                          ]
                        }} 
                        template={template.id}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Preview with sample data
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-medium">?</span>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-blue-900">Not sure which template to choose?</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              <strong>For traditional industries</strong> (finance, law, government): Choose Minimal Professional.
              <br />
              <strong>For modern companies</strong> (tech, startups, marketing): Choose Modern Professional.
              <br />
              <strong>For creative roles</strong> (design, media, freelancing): Choose Creative Professional.
            </p>
            <p className="text-xs text-blue-600 mt-3">
              💡 You can always change your template later and your content will automatically adapt.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}