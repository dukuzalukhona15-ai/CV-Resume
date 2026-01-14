# ResumeAI - Intelligent Resume Builder

[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-black.svg)](https://ui.shadcn.com/)

An intelligent resume builder application that helps users create ATS-friendly resumes with AI assistance, real-time preview, and multiple export formats.

## 🌟 Features

### Core Functionality
- **Multi-step Form Builder**: Guided resume creation with Personal Info, Experience, Education, Skills, Projects, and Review sections
- **Live Preview**: Real-time resume preview that updates as users fill out forms
- **AI-Powered Suggestions**: Smart content recommendations and keyword optimization
- **Template Gallery**: Multiple professional resume templates (Minimal ATS-friendly, Modern Professional, Creative Scannable)
- **ATS Optimization**: Built-in ATS checker with job matching capabilities
- **Data Persistence**: Local storage with session management
- **Export Options**: Multiple formats (PDF, DOCX, HTML)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### User Experience
- **Onboarding Flow**: Smooth introduction to the application
- **WYSIWYG Editor**: What-you-see-is-what-you-get resume editing
- **Document Upload**: Import existing resume data
- **Revision History**: Track changes and feedback
- **Privacy-Focused**: Local data storage with clear privacy messaging

## 🏗️ Architecture

### Technology Stack
- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4.0 with custom design system
- **UI Components**: shadcn/ui component library
- **State Management**: React hooks with local storage
- **Form Handling**: React Hook Form with validation
- **Icons**: Lucide React
- **Notifications**: Sonner toast system

### Project Structure

```
ResumeAI/
├── App.tsx                     # Main application entry point
├── components/                 # React components
│   ├── form-sections/         # Multi-step form components
│   │   ├── personal-info-form.tsx
│   │   ├── experience-form.tsx
│   │   ├── education-form.tsx
│   │   ├── skills-form.tsx
│   │   ├── projects-form.tsx
│   │   └── review-form.tsx
│   ├── ui/                    # shadcn/ui components
│   ├── onboarding.tsx         # Welcome and introduction
│   ├── resume-builder.tsx     # Main builder interface
│   ├── resume-preview.tsx     # Live preview component
│   ├── template-gallery.tsx   # Template selection
│   ├── stepper.tsx           # Form navigation
│   └── [editable-components] # WYSIWYG editing components
├── hooks/                     # Custom React hooks
│   └── useLocalStorage.ts    # Data persistence
├── types/                     # TypeScript definitions
│   └── resume.ts             # Resume data structures
├── styles/                    # Global styles and design system
│   └── globals.css
└── guidelines/               # Development guidelines
    └── Guidelines.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Usage
1. **Onboarding**: New users are greeted with an introduction screen
2. **Form Completion**: Fill out resume sections step-by-step with live preview
3. **AI Assistance**: Use AI suggestions for content optimization
4. **Template Selection**: Choose from professional templates
5. **Export**: Download in preferred format (PDF/DOCX/HTML)

## 📱 Component Documentation

### Core Components

#### `App.tsx`
Main application component managing view state between onboarding and builder.
- **State**: `currentView` - toggles between 'onboarding' and 'builder'
- **Rendering**: Conditional rendering of OnboardingScreen or ResumeBuilder

#### `OnboardingScreen`
Welcome interface introducing users to ResumeAI features.
- **Props**: `onGetStarted` - callback to transition to builder
- **Features**: Feature highlights, getting started guidance

#### `ResumeBuilder`
Main builder interface with form sections and live preview.
- **Features**: Multi-step form, template selection, AI suggestions, export options
- **State Management**: Integrates with useLocalStorage for data persistence

#### `ResumePreview`
Live preview component showing formatted resume output.
- **Features**: Real-time updates, template switching, editable components
- **Templates**: Supports multiple resume layouts

### Form Sections

#### `PersonalInfoForm`
Captures basic contact information and professional summary.
- **Fields**: Name, email, phone, location, LinkedIn, website, summary

#### `ExperienceForm`
Work history with company details and achievements.
- **Fields**: Company, position, dates, description, achievements
- **Features**: Multiple entries, reorderable list

#### `EducationForm`
Educational background and certifications.
- **Fields**: Institution, degree, field of study, graduation date, GPA

#### `SkillsForm`
Technical and soft skills categorization.
- **Features**: Skill categories, proficiency levels, keyword suggestions

#### `ProjectsForm`
Project portfolio with descriptions and technologies.
- **Fields**: Project name, description, technologies, links, dates

#### `ReviewForm`
Final review and optimization suggestions.
- **Features**: ATS score, keyword analysis, export options

### Editable Components

#### `EditableText`
Inline text editing for resume preview.
- **Features**: Click-to-edit, auto-save, validation

#### `EditableList`
Editable list items with add/remove functionality.
- **Features**: Dynamic list management, drag-and-drop reordering

#### `EditableDate`
Date field editing with formatting options.
- **Features**: Date picker, format selection, validation

#### `EditableSkills`
Skill management with categorization.
- **Features**: Skill grouping, proficiency indicators

#### `EditableProject`
Project entry editing with rich formatting.
- **Features**: Multi-field editing, technology tags

## 🎨 Design System

### Color Palette
The application uses a sophisticated color system with light and dark mode support:

- **Primary**: Deep navy (#030213) for headers and key actions
- **Secondary**: Light gray (#ececf0) for backgrounds and secondary elements
- **Accent**: Clean whites and grays for optimal readability
- **Semantic Colors**: Success, warning, and error states for feedback

### Typography
- **Base Font Size**: 16px for optimal readability
- **Headings**: Medium weight (500) with appropriate sizing scale
- **Body Text**: Normal weight (400) with 1.5 line height
- **Interactive Elements**: Medium weight for buttons and labels

### Spacing & Layout
- **Radius**: 0.625rem (10px) for consistent rounded corners
- **Grid System**: Responsive layout with mobile-first approach
- **White Space**: Generous spacing for modern, clean appearance

## 🔧 Development Guidelines

### Code Standards
- **TypeScript**: Strict typing for all components and utilities
- **Component Structure**: Functional components with hooks
- **File Naming**: kebab-case for files, PascalCase for components
- **Import Organization**: Absolute imports from project root

### Styling Guidelines
- **Tailwind Classes**: Use utility classes for styling
- **Custom CSS**: Minimal custom CSS, leverage design tokens
- **Responsive Design**: Mobile-first responsive approach
- **Accessibility**: WCAG 2.1 AA compliance

### State Management
- **Local State**: React useState for component-specific state
- **Persistent State**: useLocalStorage hook for resume data
- **Form State**: React Hook Form for complex form handling

## 🔗 API Reference

### Custom Hooks

#### `useLocalStorage<T>(key: string, initialValue: T)`
Persistent local storage hook with JSON serialization.
- **Parameters**: 
  - `key`: Storage key identifier
  - `initialValue`: Default value if no stored data exists
- **Returns**: `[value, setValue]` tuple for state management

### Type Definitions

#### `ResumeData`
Main resume data structure containing all user information:
```typescript
interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  projects: Project[];
  // Additional fields...
}
```

## 🛠️ Maintenance & Updates

### Adding New Components
1. Create component in appropriate `/components` subdirectory
2. Follow existing naming conventions and TypeScript patterns
3. Import and integrate in parent components
4. Update documentation as needed

### Modifying Templates
1. Update template definitions in `template-gallery.tsx`
2. Modify corresponding preview components
3. Test across different resume data scenarios
4. Ensure responsive behavior

### Extending Form Sections
1. Create new form component in `/components/form-sections/`
2. Add corresponding type definitions in `/types/resume.ts`
3. Integrate in main `ResumeBuilder` component
4. Update preview components to display new data

## 📊 Performance Considerations

- **Lazy Loading**: Components loaded on-demand
- **Local Storage**: Efficient data persistence without external dependencies
- **Responsive Images**: Optimized for different screen sizes
- **Bundle Optimization**: Tree-shaking for minimal bundle size

## 🔒 Privacy & Security

- **Local Data Storage**: All resume data stored locally in browser
- **No External Transmission**: Data never leaves user's device
- **Privacy-First Design**: Clear messaging about data handling
- **GDPR Compliant**: Respects user data privacy preferences

## 🤝 Contributing

1. Follow existing code style and patterns
2. Add TypeScript types for new features
3. Test across different devices and browsers
4. Update documentation for new features
5. Ensure accessibility compliance

## 📝 License

[Add your license information here]

## 🆘 Support

For issues, feature requests, or questions:
- Create an issue in the project repository
- Follow the existing issue templates
- Provide detailed reproduction steps for bugs

---

**ResumeAI** - Empowering job seekers with intelligent, ATS-optimized resume creation.