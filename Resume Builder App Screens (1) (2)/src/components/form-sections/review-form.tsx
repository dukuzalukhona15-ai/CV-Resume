import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Alert, AlertDescription } from "../ui/alert";
import { CheckCircle, AlertCircle, Download, Eye, FileText, Globe } from "lucide-react";
import { ResumeData } from "../../types/resume";

interface ReviewFormProps {
  resumeData: ResumeData;
  onDownloadPDF: () => void;
  onDownloadHTML: () => void;
  onEditSection: (section: string) => void;
}

export function ReviewForm({ 
  resumeData, 
  onDownloadPDF, 
  onDownloadHTML, 
  onEditSection 
}: ReviewFormProps) {
  
  const getCompletionStatus = () => {
    const sections = [
      {
        name: 'Personal Information',
        key: 'personal',
        completed: !!(resumeData.personalInfo.fullName && resumeData.personalInfo.email && resumeData.personalInfo.phone),
        required: true,
        items: [
          { label: 'Full Name', value: resumeData.personalInfo.fullName },
          { label: 'Email', value: resumeData.personalInfo.email },
          { label: 'Phone', value: resumeData.personalInfo.phone },
          { label: 'Location', value: resumeData.personalInfo.location },
          { label: 'Summary', value: resumeData.personalInfo.summary }
        ]
      },
      {
        name: 'Experience',
        key: 'experience',
        completed: resumeData.experience.length > 0,
        required: false,
        count: resumeData.experience.length
      },
      {
        name: 'Education',
        key: 'education',
        completed: resumeData.education.length > 0,
        required: false,
        count: resumeData.education.length
      },
      {
        name: 'Skills',
        key: 'skills',
        completed: resumeData.skills.length > 0,
        required: false,
        count: resumeData.skills.length
      },
      {
        name: 'Projects',
        key: 'projects',
        completed: resumeData.projects.length > 0,
        required: false,
        count: resumeData.projects.length
      }
    ];

    const totalSections = sections.length;
    const completedSections = sections.filter(section => section.completed).length;
    const completionPercentage = Math.round((completedSections / totalSections) * 100);

    return { sections, completionPercentage, completedSections, totalSections };
  };

  const { sections, completionPercentage, completedSections, totalSections } = getCompletionStatus();

  const formatDate = (date: string) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const isResumeReady = completionPercentage >= 80 && resumeData.personalInfo.fullName && resumeData.personalInfo.email;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2>Review & Export</h2>
        <p className="text-muted-foreground">
          Review your resume, check for completeness, and export when ready.
        </p>
      </div>

      {/* Completion Status */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Resume Completeness</h3>
            <Badge variant={completionPercentage >= 80 ? "default" : "secondary"} className="text-sm">
              {completionPercentage}% Complete
            </Badge>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                completionPercentage >= 80 ? 'bg-green-500' : 
                completionPercentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          
          <p className="text-sm text-muted-foreground">
            {completedSections} of {totalSections} sections completed
          </p>
        </div>
      </Card>

      {/* Section Status */}
      <div className="grid gap-4">
        {sections.map((section) => (
          <Card key={section.key} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {section.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-orange-500" />
                )}
                <div>
                  <h4 className="font-medium">{section.name}</h4>
                  {section.count !== undefined && (
                    <p className="text-sm text-muted-foreground">
                      {section.count} {section.count === 1 ? 'entry' : 'entries'}
                    </p>
                  )}
                  {section.items && (
                    <p className="text-sm text-muted-foreground">
                      {section.items.filter(item => item.value).length}/{section.items.length} fields completed
                    </p>
                  )}
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEditSection(section.key)}
                className="text-blue-600 hover:text-blue-700"
              >
                {section.completed ? 'Edit' : 'Complete'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Resume Summary */}
      <Card className="p-6">
        <h3 className="font-medium mb-4">Resume Summary</h3>
        <div className="space-y-4">
          {/* Personal Info Summary */}
          <div>
            <h4 className="font-medium text-sm text-gray-600 uppercase tracking-wide mb-2">Personal Information</h4>
            <div className="space-y-1 text-sm">
              <p><span className="font-medium">{resumeData.personalInfo.fullName || 'No name provided'}</span></p>
              <p>{resumeData.personalInfo.email || 'No email provided'}</p>
              <p>{resumeData.personalInfo.phone || 'No phone provided'}</p>
              <p>{resumeData.personalInfo.location || 'No location provided'}</p>
              {resumeData.personalInfo.summary && (
                <p className="text-muted-foreground mt-2 leading-relaxed">
                  {resumeData.personalInfo.summary.slice(0, 150)}
                  {resumeData.personalInfo.summary.length > 150 ? '...' : ''}
                </p>
              )}
            </div>
          </div>

          <Separator />

          {/* Experience Summary */}
          {resumeData.experience.length > 0 && (
            <>
              <div>
                <h4 className="font-medium text-sm text-gray-600 uppercase tracking-wide mb-2">
                  Experience ({resumeData.experience.length})
                </h4>
                <div className="space-y-2">
                  {resumeData.experience.slice(0, 2).map((exp) => (
                    <div key={exp.id} className="text-sm">
                      <p className="font-medium">{exp.jobTitle} at {exp.company}</p>
                      <p className="text-muted-foreground">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </p>
                    </div>
                  ))}
                  {resumeData.experience.length > 2 && (
                    <p className="text-sm text-muted-foreground">
                      +{resumeData.experience.length - 2} more positions
                    </p>
                  )}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Education Summary */}
          {resumeData.education.length > 0 && (
            <>
              <div>
                <h4 className="font-medium text-sm text-gray-600 uppercase tracking-wide mb-2">
                  Education ({resumeData.education.length})
                </h4>
                <div className="space-y-2">
                  {resumeData.education.slice(0, 2).map((edu) => (
                    <div key={edu.id} className="text-sm">
                      <p className="font-medium">{edu.degree}</p>
                      <p className="text-muted-foreground">{edu.institution}</p>
                    </div>
                  ))}
                  {resumeData.education.length > 2 && (
                    <p className="text-sm text-muted-foreground">
                      +{resumeData.education.length - 2} more degrees
                    </p>
                  )}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Skills Summary */}
          {resumeData.skills.length > 0 && (
            <div>
              <h4 className="font-medium text-sm text-gray-600 uppercase tracking-wide mb-2">
                Skills ({resumeData.skills.length})
              </h4>
              <div className="flex flex-wrap gap-1">
                {resumeData.skills.slice(0, 8).map((skill) => (
                  <Badge key={skill.id} variant="outline" className="text-xs">
                    {skill.name}
                  </Badge>
                ))}
                {resumeData.skills.length > 8 && (
                  <Badge variant="outline" className="text-xs">
                    +{resumeData.skills.length - 8} more
                  </Badge>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Export Options */}
      <Card className="p-6">
        <h3 className="font-medium mb-4">Export Your Resume</h3>
        
        {!isResumeReady && (
          <Alert className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Complete at least the personal information section and aim for 80% completion to get the best results.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <Button
            onClick={onDownloadPDF}
            className="h-auto p-4 flex flex-col items-center gap-2"
            disabled={!resumeData.personalInfo.fullName}
          >
            <FileText className="w-6 h-6" />
            <div className="text-center">
              <p className="font-medium">Download PDF</p>
              <p className="text-xs opacity-80">Perfect for applications</p>
            </div>
          </Button>

          <Button
            onClick={onDownloadHTML}
            variant="outline"
            className="h-auto p-4 flex flex-col items-center gap-2"
            disabled={!resumeData.personalInfo.fullName}
          >
            <Globe className="w-6 h-6" />
            <div className="text-center">
              <p className="font-medium">Download HTML</p>
              <p className="text-xs opacity-80">For online portfolios</p>
            </div>
          </Button>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Export Tips:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• PDF format is recommended for job applications</li>
            <li>• Always review your resume before submitting</li>
            <li>• Tailor your resume for each job application</li>
            <li>• Keep your resume to 1-2 pages for best results</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}