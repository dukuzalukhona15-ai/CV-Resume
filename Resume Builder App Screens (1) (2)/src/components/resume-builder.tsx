import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Stepper } from "./stepper";
import { ResumePreview } from "./resume-preview";
import { PersonalInfoForm } from "./form-sections/personal-info-form";
import { ExperienceForm } from "./form-sections/experience-form";
import { ProjectsForm } from "./form-sections/projects-form";
import { EducationForm } from "./form-sections/education-form";
import { SkillsForm } from "./form-sections/skills-form";
import { ReviewForm } from "./form-sections/review-form";
import { TemplateGallery } from "./template-gallery";
import { useResumeStorage } from "../hooks/useLocalStorage";
import { ResumeSection, StepperItem } from "../types/resume";
import { ArrowLeft, ArrowRight, Save, Settings, Download, FileText, Edit, Eye } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";

export function ResumeBuilder() {
  const { resumeData, setResumeData, localStorageEnabled, setLocalStorageEnabled, clearResumeData } = useResumeStorage();
  const [currentSection, setCurrentSection] = useState<ResumeSection>('personal');
  const [editMode, setEditMode] = useState(true); // Start in edit mode for better UX
  const resumeRef = useRef<HTMLDivElement>(null);

  // Download functionality
  const downloadAsPDF = async () => {
    try {
      // Temporarily disable edit mode for clean export
      const wasEditMode = editMode;
      setEditMode(false);
      
      // Wait for re-render
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const element = resumeRef.current;
      if (!element) {
        toast.error("Resume preview not found");
        return;
      }

      // Create a temporary container for the PDF content
      const printContent = element.cloneNode(true) as HTMLElement;
      
      // Create a new window for printing
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        toast.error("Please allow popups for this site to download PDF");
        return;
      }

      // Write the content to the new window
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>${resumeData.personalInfo.fullName || 'Resume'}</title>
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #000; background: #fff; }
              @page { margin: 0.5in; size: letter; }
              .resume-container { max-width: 8.5in; margin: 0 auto; background: white; }
              @media print {
                body { -webkit-print-color-adjust: exact; }
                .resume-container { box-shadow: none !important; }
              }
            </style>
          </head>
          <body>
            <div class="resume-container">
              ${printContent.innerHTML}
            </div>
          </body>
        </html>
      `);
      
      printWindow.document.close();
      
      // Wait for content to load, then print
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
        
        // Restore edit mode
        setEditMode(wasEditMode);
        toast.success("Resume downloaded successfully!");
      }, 500);
      
    } catch (error) {
      console.error('Download failed:', error);
      toast.error("Failed to download resume. Please try again.");
    }
  };

  const downloadAsHTML = () => {
    try {
      const element = resumeRef.current;
      if (!element) {
        toast.error("Resume preview not found");
        return;
      }

      const htmlContent = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>${resumeData.personalInfo.fullName || 'Resume'}</title>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #000; background: #f5f5f5; padding: 20px; }
              .resume-container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
              h1 { font-size: 2rem; margin-bottom: 0.5rem; }
              h2 { font-size: 1.25rem; margin: 1.5rem 0 0.75rem 0; padding-bottom: 0.25rem; border-bottom: 1px solid #e5e5e5; text-transform: uppercase; letter-spacing: 0.05em; }
              h3 { font-size: 1.1rem; margin-bottom: 0.25rem; }
              p { margin-bottom: 0.5rem; line-height: 1.6; }
              ul { margin-left: 1rem; margin-bottom: 0.5rem; }
              li { margin-bottom: 0.25rem; }
              .contact-info { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem; font-size: 0.9rem; color: #666; }
              .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
              .skill-badge { background: #f3f4f6; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.875rem; }
            </style>
          </head>
          <body>
            <div class="resume-container">
              ${element.innerHTML}
            </div>
          </body>
        </html>
      `;

      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${resumeData.personalInfo.fullName || 'resume'}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success("HTML resume downloaded successfully!");
    } catch (error) {
      console.error('HTML download failed:', error);
      toast.error("Failed to download HTML resume. Please try again.");
    }
  };
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);

  const steps: StepperItem[] = [
    { id: 'personal', label: 'Personal Info', completed: false, current: false },
    { id: 'experience', label: 'Experience', completed: false, current: false },
    { id: 'education', label: 'Education', completed: false, current: false },
    { id: 'skills', label: 'Skills', completed: false, current: false },
    { id: 'projects', label: 'Projects', completed: false, current: false },
    { id: 'templates', label: 'Templates', completed: false, current: false },
    { id: 'review', label: 'Review', completed: false, current: false }
  ];

  // Update step completion status
  const updatedSteps = steps.map(step => ({
    ...step,
    current: step.id === currentSection,
    completed: isStepCompleted(step.id)
  }));

  function isStepCompleted(stepId: ResumeSection): boolean {
    switch (stepId) {
      case 'personal':
        return !!(resumeData.personalInfo.fullName && resumeData.personalInfo.email && resumeData.personalInfo.phone);
      case 'experience':
        return resumeData.experience.length > 0;
      case 'education':
        return resumeData.education.length > 0;
      case 'skills':
        return resumeData.skills.length > 0;
      case 'projects':
        return resumeData.projects.length > 0;
      default:
        return false;
    }
  }

  const handleStepClick = (stepId: ResumeSection) => {
    setCurrentSection(stepId);
  };

  const handleNext = () => {
    const currentIndex = steps.findIndex(step => step.id === currentSection);
    if (currentIndex < steps.length - 1) {
      setCurrentSection(steps[currentIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    const currentIndex = steps.findIndex(step => step.id === currentSection);
    if (currentIndex > 0) {
      setCurrentSection(steps[currentIndex - 1].id);
    }
  };

  const handleSave = () => {
    if (localStorageEnabled) {
      setResumeData(resumeData);
      setShowSaveConfirmation(true);
      setTimeout(() => setShowSaveConfirmation(false), 3000);
    }
  };

  const handleLocalStorageToggle = (enabled: boolean) => {
    setLocalStorageEnabled(enabled);
    if (enabled) {
      setResumeData(resumeData);
    }
  };

  const renderCurrentForm = () => {
    switch (currentSection) {
      case 'personal':
        return (
          <PersonalInfoForm
            data={resumeData.personalInfo}
            onChange={(personalInfo) => setResumeData({ ...resumeData, personalInfo })}
          />
        );
      case 'experience':
        return (
          <ExperienceForm
            data={resumeData.experience}
            onChange={(experience) => setResumeData({ ...resumeData, experience })}
          />
        );
      case 'education':
        return (
          <EducationForm
            education={resumeData.education}
            onChange={(education) => setResumeData({ ...resumeData, education })}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            skills={resumeData.skills}
            onChange={(skills) => setResumeData({ ...resumeData, skills })}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            projects={resumeData.projects}
            onChange={(projects) => setResumeData({ ...resumeData, projects })}
          />
        );
      case 'templates':
        return (
          <TemplateGallery
            selectedTemplate={resumeData.template}
            onTemplateSelect={(template) => setResumeData({ ...resumeData, template })}
            resumeData={resumeData}
          />
        );
      case 'review':
        return (
          <ReviewForm
            resumeData={resumeData}
            onDownloadPDF={downloadAsPDF}
            onDownloadHTML={downloadAsHTML}
            onEditSection={(section) => setCurrentSection(section as ResumeSection)}
          />
        );
      default:
        return null;
    }
  };

  const currentStepIndex = steps.findIndex(step => step.id === currentSection);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-4 w-px bg-border" />
            <h1 className="font-medium">Resume Builder</h1>
            {editMode && (
              <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                <Edit className="w-3 h-3" />
                Edit Mode Active
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-3">
            {showSaveConfirmation && (
              <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
                Saved locally!
              </Badge>
            )}
            
            {/* Edit Mode Toggle */}
            <Button 
              variant={editMode ? "default" : "outline"} 
              size="sm" 
              onClick={() => setEditMode(!editMode)}
              className="gap-2"
            >
              {editMode ? <Eye className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
              {editMode ? "Preview" : "Edit"}
            </Button>
            
            {/* Download Buttons */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={downloadAsPDF} className="gap-2">
                <FileText className="w-4 h-4" />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={downloadAsHTML} className="gap-2">
                <Download className="w-4 h-4" />
                HTML
              </Button>
            </div>
            
            <Button variant="outline" onClick={handleSave} className="gap-2" disabled={!localStorageEnabled}>
              <Save className="w-4 h-4" />
              Save Progress
            </Button>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Privacy Settings</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Save data locally (browser storage)</Label>
                      <p className="text-sm text-muted-foreground">
                        Your data is never uploaded unless you choose to export or save to cloud.
                      </p>
                    </div>
                    <Switch
                      checked={localStorageEnabled}
                      onCheckedChange={handleLocalStorageToggle}
                    />
                  </div>
                  
                  {localStorageEnabled && (
                    <Alert>
                      <AlertDescription>
                        ✓ Local storage enabled. Your resume data will be saved in your browser.
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="pt-4 border-t">
                    <Button 
                      variant="destructive" 
                      onClick={clearResumeData}
                      className="w-full"
                    >
                      Clear All Data
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2 text-center">
                      This action cannot be undone.
                    </p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Stepper */}
      <Stepper steps={updatedSteps} onStepClick={handleStepClick} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            {editMode && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                💡 <strong>Tip:</strong> You can click directly on the resume preview to edit content inline!
              </div>
            )}
            <Card className="p-6">
              {renderCurrentForm()}
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentStepIndex === 0}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <Button 
                onClick={handleNext}
                disabled={currentStepIndex === steps.length - 1}
                className="gap-2"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Live Preview</h3>
                <div className="flex gap-2">
                  <Button 
                    variant={resumeData.template === 'minimal' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setResumeData({ ...resumeData, template: 'minimal' })}
                  >
                    Minimal
                  </Button>
                  <Button 
                    variant={resumeData.template === 'modern' ? 'default' : 'ghost'} 
                    size="sm"
                    onClick={() => setResumeData({ ...resumeData, template: 'modern' })}
                  >
                    Modern
                  </Button>
                  <Button 
                    variant={resumeData.template === 'creative' ? 'default' : 'ghost'} 
                    size="sm"
                    onClick={() => setResumeData({ ...resumeData, template: 'creative' })}
                  >
                    Creative
                  </Button>
                </div>
              </div>
              
              <div className="h-fit max-h-[calc(100vh-200px)] overflow-y-auto" ref={resumeRef}>
                <ResumePreview 
                  data={resumeData} 
                  activeSection={currentSection}
                  template={resumeData.template}
                  onChange={setResumeData}
                  editable={editMode}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}