import { useState } from "react";
import { OnboardingScreen } from "./components/onboarding";
import { ResumeBuilder } from "./components/resume-builder";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentView, setCurrentView] = useState<'onboarding' | 'builder'>('onboarding');

  if (currentView === 'onboarding') {
    return (
      <>
        <OnboardingScreen onGetStarted={() => setCurrentView('builder')} />
        <Toaster />
      </>
    );
  }

  return (
    <>
      <ResumeBuilder />
      <Toaster />
    </>
  );
}