import { Button } from "./ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface AISuggestionButtonProps {
  onSuggestion?: (suggestion: string) => void;
  context?: string;
  type?: 'summary' | 'experience' | 'achievement' | 'description' | 'skills';
  disabled?: boolean;
  // New props for simpler usage
  suggestions?: string[];
  onSuggestionClick?: (suggestion: string) => void;
}

export function AISuggestionButton({ 
  onSuggestion, 
  context, 
  type, 
  disabled = false,
  suggestions: providedSuggestions,
  onSuggestionClick
}: AISuggestionButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSuggestions, setGeneratedSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  
  // Use provided suggestions or generated ones
  const suggestions = providedSuggestions || generatedSuggestions;

  const getSuggestions = (type: string, context: string): string[] => {
    // Mock AI suggestions - in real app, this would call an AI API
    const suggestionMap: Record<string, string[]> = {
      summary: [
        "Experienced software engineer with 5+ years developing scalable web applications using React, Node.js, and cloud technologies. Proven track record of delivering high-quality solutions that improve user experience and drive business growth.",
        "Results-driven professional with expertise in full-stack development and team leadership. Passionate about creating innovative solutions and mentoring junior developers to achieve project success.",
        "Technical leader specializing in modern web technologies and agile methodologies. Strong background in architecting robust systems and implementing best practices for code quality and performance."
      ],
      experience: [
        "Led development of customer-facing web application that increased user engagement by 40% and reduced bounce rate by 25% through improved UX/UI design and performance optimization.",
        "Architected and implemented microservices infrastructure using Docker and Kubernetes, resulting in 50% faster deployment times and 99.9% uptime.",
        "Collaborated with cross-functional teams to deliver feature releases on schedule, improving development velocity by 30% through process improvements and automated testing."
      ],
      achievement: [
        "Increased system performance by 60% through code optimization and database query improvements",
        "Reduced deployment time from 2 hours to 15 minutes by implementing CI/CD pipeline",
        "Mentored 5 junior developers, leading to 100% retention rate and 3 internal promotions"
      ],
      description: [
        "Developed and maintained responsive web applications using modern frameworks and libraries",
        "Collaborated with design and product teams to implement user-centered solutions",
        "Participated in code reviews and maintained high code quality standards"
      ],
      skills: [
        "JavaScript, TypeScript, React, Node.js, Python, AWS, Docker, PostgreSQL",
        "Frontend: React, Vue.js, HTML5, CSS3, Tailwind CSS, Responsive Design",
        "Backend: Node.js, Express, Python, FastAPI, REST APIs, GraphQL"
      ]
    };

    return suggestionMap[type] || ["No suggestions available"];
  };

  const handleGenerateSuggestions = async () => {
    // If suggestions are provided, just open the popover
    if (providedSuggestions && providedSuggestions.length > 0) {
      setIsOpen(true);
      return;
    }
    
    setIsGenerating(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newSuggestions = getSuggestions(type || 'summary', context || '');
    setGeneratedSuggestions(newSuggestions);
    setIsGenerating(false);
    setIsOpen(true);
  };

  const handleSelectSuggestion = (suggestion: string) => {
    // Use the appropriate callback
    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    } else if (onSuggestion) {
      onSuggestion(suggestion);
    }
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          onClick={handleGenerateSuggestions}
          disabled={disabled || isGenerating || (providedSuggestions && providedSuggestions.length === 0)}
          className="gap-2"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          {isGenerating ? 'Generating...' : 'AI'}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-96 p-0" align="start">
        <div className="p-4 border-b">
          <h4 className="font-medium">AI Suggestions</h4>
          <p className="text-sm text-muted-foreground">Choose a suggestion or use as inspiration</p>
        </div>
        <div className="p-2 space-y-2 max-h-80 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSelectSuggestion(suggestion)}
              className="w-full text-left p-3 rounded-md hover:bg-accent text-sm leading-relaxed transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
        <div className="p-3 border-t bg-muted/50">
          <p className="text-xs text-muted-foreground">
            Smart suggestions are AI-generated — review before publishing.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}