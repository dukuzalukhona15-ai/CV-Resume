import { Check } from "lucide-react";
import { ResumeSection, StepperItem } from "../types/resume";

interface StepperProps {
  steps: StepperItem[];
  onStepClick: (stepId: ResumeSection) => void;
}

export function Stepper({ steps, onStepClick }: StepperProps) {
  return (
    <nav className="w-full border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <ol className="flex items-center justify-between">
          {steps.map((step, index) => (
            <li key={step.id} className="flex-1 flex items-center">
              <button
                onClick={() => onStepClick(step.id)}
                className="flex items-center gap-3 group"
              >
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all
                  ${step.current 
                    ? 'bg-primary border-primary text-primary-foreground' 
                    : step.completed 
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-background border-muted-foreground text-muted-foreground group-hover:border-primary group-hover:text-primary'
                  }
                `}>
                  {step.completed ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <span className={`
                  text-sm font-medium transition-colors hidden sm:block
                  ${step.current 
                    ? 'text-foreground' 
                    : step.completed 
                    ? 'text-foreground'
                    : 'text-muted-foreground group-hover:text-foreground'
                  }
                `}>
                  {step.label}
                </span>
              </button>
              
              {index < steps.length - 1 && (
                <div className={`
                  flex-1 h-0.5 mx-4 transition-colors
                  ${steps[index + 1].completed || steps[index + 1].current 
                    ? 'bg-primary' 
                    : 'bg-muted'
                  }
                `} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}