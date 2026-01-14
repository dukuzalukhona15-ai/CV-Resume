import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { FileText, CheckCircle, Download, Sparkles, Linkedin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface OnboardingScreenProps {
  onGetStarted: () => void;
}

export function OnboardingScreen({ onGetStarted }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <FileText className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-medium text-foreground">ResumeAI</span>
        </div>
        <div className="text-sm text-muted-foreground">
          Already have an account? <button className="text-primary hover:underline">Sign in</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl font-medium leading-tight text-foreground">
                Build an ATS-friendly resume in minutes
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Create professional resumes that get past applicant tracking systems and land you more interviews.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-xl">
                  <Sparkles className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Smart Content</h3>
                  <p className="text-muted-foreground">AI-powered suggestions to enhance your experience and skills</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-xl">
                  <CheckCircle className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">ATS Checker</h3>
                  <p className="text-muted-foreground">Ensure your resume passes applicant tracking systems</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-accent rounded-xl">
                  <Download className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-1">Export to PDF/DOCX/HTML</h3>
                  <p className="text-muted-foreground">Download in multiple formats for any application</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="text-base px-8 py-6" onClick={onGetStarted}>
                Create Resume
              </Button>
              <Button variant="outline" size="lg" className="text-base px-8 py-6" onClick={onGetStarted}>
                <Linkedin className="w-5 h-5 mr-2" />
                Import LinkedIn
              </Button>
            </div>

            {/* Privacy Note */}
            <p className="text-sm text-muted-foreground max-w-md pt-4">
              Your data stays private — stored locally unless you choose to save to the cloud
            </p>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <Card className="p-8 bg-card border-0 shadow-lg">
              <div className="aspect-[4/5] relative overflow-hidden rounded-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1587116987928-21e47bd76cd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN1bWUlMjBkb2N1bWVudCUyMHByb2Zlc3Npb25hbCUyMGNsZWFufGVufDF8fHx8MTc1NzQwMzg2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Professional resume document"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay with transformation visual */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent">
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-card/95 backdrop-blur-sm border rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-muted rounded-full"></div>
                        <span>Raw data</span>
                        <div className="flex-1 border-t border-dashed border-muted-foreground/30"></div>
                        <span>Polished resume</span>
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        AI transforms your experience into compelling content
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}