import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ResumeData, ResumeSection } from "../types/resume";
import { motion } from "motion/react";
import { Calendar, MapPin, Mail, Phone, Globe, Linkedin } from "lucide-react";
import { EditableText } from "./editable-text";
import { EditableList } from "./editable-list";
import { EditableDate } from "./editable-date";
import { EditableSkills } from "./editable-skills";
import { EditableProject } from "./editable-project";

interface ResumePreviewProps {
  data: ResumeData;
  activeSection?: ResumeSection;
  template?: 'minimal' | 'modern' | 'creative';
  onChange?: (data: ResumeData) => void;
  editable?: boolean;
}

export function ResumePreview({ data, activeSection, template = 'minimal', onChange, editable = false }: ResumePreviewProps) {
  const getSectionHighlight = (section: ResumeSection) => {
    return activeSection === section ? 'ring-2 ring-primary ring-offset-2' : '';
  };

  const formatDate = (date: string) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      year: 'numeric' 
    });
  };

  // Helper functions for updating data
  const updatePersonalInfo = (field: keyof typeof data.personalInfo, value: string) => {
    if (!onChange) return;
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value
      }
    });
  };

  const updateExperience = (index: number, field: string, value: any) => {
    if (!onChange) return;
    const updatedExperience = [...data.experience];
    updatedExperience[index] = {
      ...updatedExperience[index],
      [field]: value
    };
    onChange({
      ...data,
      experience: updatedExperience
    });
  };

  const updateEducation = (index: number, field: string, value: any) => {
    if (!onChange) return;
    const updatedEducation = [...data.education];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value
    };
    onChange({
      ...data,
      education: updatedEducation
    });
  };

  const updateProjects = (index: number, field: string, value: any) => {
    if (!onChange) return;
    const updatedProjects = [...data.projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value
    };
    onChange({
      ...data,
      projects: updatedProjects
    });
  };

  const updateSkills = (skills: string[]) => {
    if (!onChange) return;
    const updatedSkills = skills.map((name, index) => ({
      id: data.skills[index]?.id || `skill-${index}`,
      name,
      category: data.skills[index]?.category || 'technical' as const,
      proficiency: data.skills[index]?.proficiency || 'intermediate' as const
    }));
    onChange({
      ...data,
      skills: updatedSkills
    });
  };

  if (template === 'minimal') {
    return (
      <Card className="w-full h-fit bg-white text-black shadow-lg">
        <div className="p-8 space-y-6">
          {/* Personal Info */}
          <motion.div 
            className={`space-y-3 ${getSectionHighlight('personal')}`}
            layout
          >
            <EditableText
              value={data.personalInfo.fullName}
              onChange={(value) => updatePersonalInfo('fullName', value)}
              placeholder="Your Full Name"
              variant="h1"
              className="text-3xl font-medium text-black"
              disabled={!editable}
            />
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <EditableText
                  value={data.personalInfo.email}
                  onChange={(value) => updatePersonalInfo('email', value)}
                  placeholder="your.email@example.com"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <EditableText
                  value={data.personalInfo.phone}
                  onChange={(value) => updatePersonalInfo('phone', value)}
                  placeholder="+1 (555) 123-4567"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <EditableText
                  value={data.personalInfo.location}
                  onChange={(value) => updatePersonalInfo('location', value)}
                  placeholder="City, State"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4" />
                <EditableText
                  value={data.personalInfo.website}
                  onChange={(value) => updatePersonalInfo('website', value)}
                  placeholder="www.yourwebsite.com"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-1">
                <Linkedin className="w-4 h-4" />
                <EditableText
                  value={data.personalInfo.linkedin}
                  onChange={(value) => updatePersonalInfo('linkedin', value)}
                  placeholder="linkedin.com/in/yourname"
                  disabled={!editable}
                />
              </div>
            </div>

            <EditableText
              value={data.personalInfo.summary}
              onChange={(value) => updatePersonalInfo('summary', value)}
              placeholder="Write a brief professional summary highlighting your key skills, experience, and career objectives."
              multiline
              className="text-sm text-gray-700 leading-relaxed"
              disabled={!editable}
            />
          </motion.div>

          {/* Experience */}
          {data.experience.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('experience')}`}
              layout
            >
              <h2 className="text-lg font-medium text-black uppercase tracking-wide border-b border-gray-300 pb-1">
                Experience
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp, index) => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-1">
                        <EditableText
                          value={exp.jobTitle}
                          onChange={(value) => updateExperience(index, 'jobTitle', value)}
                          placeholder="Job Title"
                          variant="h3"
                          className="font-medium text-black"
                          disabled={!editable}
                        />
                        <div className="flex gap-2 text-sm text-gray-600">
                          <EditableText
                            value={exp.company}
                            onChange={(value) => updateExperience(index, 'company', value)}
                            placeholder="Company Name"
                            disabled={!editable}
                          />
                          <span>•</span>
                          <EditableText
                            value={exp.location}
                            onChange={(value) => updateExperience(index, 'location', value)}
                            placeholder="Location"
                            disabled={!editable}
                          />
                        </div>
                      </div>
                      <div className="text-sm text-gray-500 whitespace-nowrap ml-4 space-x-1">
                        <EditableDate
                          value={exp.startDate}
                          onChange={(value) => updateExperience(index, 'startDate', value)}
                          placeholder="Start Date"
                          disabled={!editable}
                        />
                        <span>-</span>
                        {exp.current ? (
                          <span>Present</span>
                        ) : (
                          <EditableDate
                            value={exp.endDate}
                            onChange={(value) => updateExperience(index, 'endDate', value)}
                            placeholder="End Date"
                            disabled={!editable}
                            allowEmpty
                          />
                        )}
                      </div>
                    </div>
                    
                    <EditableText
                      value={exp.description}
                      onChange={(value) => updateExperience(index, 'description', value)}
                      placeholder="Brief description of your role and responsibilities"
                      multiline
                      className="text-sm text-gray-700"
                      disabled={!editable}
                    />
                    
                    <EditableList
                      items={exp.achievements}
                      onChange={(achievements) => updateExperience(index, 'achievements', achievements)}
                      placeholder="Add achievement or responsibility"
                      className="text-sm text-gray-700"
                      disabled={!editable}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('education')}`}
              layout
            >
              <h2 className="text-lg font-medium text-black uppercase tracking-wide border-b border-gray-300 pb-1">
                Education
              </h2>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-black">{edu.degree}</h3>
                      <p className="text-sm text-gray-600">{edu.institution} • {edu.location}</p>
                      {edu.honors && <p className="text-sm text-gray-600">{edu.honors}</p>}
                    </div>
                    <div className="text-right text-sm text-gray-500 whitespace-nowrap ml-4">
                      <p>{formatDate(edu.graduationDate)}</p>
                      {edu.gpa && <p>GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('skills')}`}
              layout
            >
              <h2 className="text-lg font-medium text-black uppercase tracking-wide border-b border-gray-300 pb-1">
                Skills
              </h2>
              <EditableSkills
                skills={data.skills}
                onChange={updateSkills}
                className="flex flex-wrap gap-2"
                disabled={!editable}
                variant="default"
              />
            </motion.div>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('projects')}`}
              layout
            >
              <h2 className="text-lg font-medium text-black uppercase tracking-wide border-b border-gray-300 pb-1">
                Projects
              </h2>
              <div className="space-y-4">
                {data.projects.map((project, index) => (
                  <EditableProject
                    key={project.id}
                    project={project}
                    onChange={(updatedProject) => {
                      const updatedProjects = [...data.projects];
                      updatedProjects[index] = updatedProject;
                      onChange && onChange({
                        ...data,
                        projects: updatedProjects
                      });
                    }}
                    disabled={!editable}
                    variant="minimal"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Card>
    );
  }

  // Modern Template
  if (template === 'modern') {
    return (
      <Card className="w-full h-fit bg-white text-black shadow-lg overflow-hidden">
        <div className="p-8 space-y-8">
          {/* Header with accent bar */}
          <motion.div 
            className={`relative ${getSectionHighlight('personal')}`}
            layout
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>
            
            <EditableText
              value={data.personalInfo.fullName}
              onChange={(value) => updatePersonalInfo('fullName', value)}
              placeholder="Your Full Name"
              variant="h1"
              className="text-4xl font-light text-black mt-4 mb-2"
              disabled={!editable}
            />
            
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-500" />
                  <EditableText
                    value={data.personalInfo.email}
                    onChange={(value) => updatePersonalInfo('email', value)}
                    placeholder="your.email@example.com"
                    disabled={!editable}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-500" />
                  <EditableText
                    value={data.personalInfo.phone}
                    onChange={(value) => updatePersonalInfo('phone', value)}
                    placeholder="+1 (555) 123-4567"
                    disabled={!editable}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <EditableText
                    value={data.personalInfo.location}
                    onChange={(value) => updatePersonalInfo('location', value)}
                    placeholder="City, State"
                    disabled={!editable}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-blue-500" />
                  <EditableText
                    value={data.personalInfo.website}
                    onChange={(value) => updatePersonalInfo('website', value)}
                    placeholder="www.yourwebsite.com"
                    disabled={!editable}
                  />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <EditableText
                value={data.personalInfo.summary}
                onChange={(value) => updatePersonalInfo('summary', value)}
                placeholder="Write a brief professional summary highlighting your key skills, experience, and career objectives."
                multiline
                className="text-gray-700 leading-relaxed italic"
                disabled={!editable}
              />
            </div>
          </motion.div>

          {/* Experience with modern styling */}
          {data.experience.length > 0 && (
            <motion.div 
              className={`space-y-6 ${getSectionHighlight('experience')}`}
              layout
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">E</span>
                </div>
                <h2 className="text-2xl font-light text-black">Experience</h2>
              </div>
              
              <div className="space-y-6 pl-11">
                {data.experience.map((exp, index) => (
                  <div key={exp.id} className="relative">
                    {index < data.experience.length - 1 && (
                      <div className="absolute left-0 top-8 w-px h-full bg-gray-200"></div>
                    )}
                    <div className="absolute left-0 top-3 w-2 h-2 bg-blue-500 rounded-full"></div>
                    
                    <div className="ml-6 space-y-3">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <EditableText
                            value={exp.jobTitle}
                            onChange={(value) => updateExperience(index, 'jobTitle', value)}
                            placeholder="Job Title"
                            variant="h3"
                            className="text-lg font-medium text-black"
                            disabled={!editable}
                          />
                          <EditableText
                            value={exp.company}
                            onChange={(value) => updateExperience(index, 'company', value)}
                            placeholder="Company Name"
                            className="text-blue-600 font-medium"
                            disabled={!editable}
                          />
                          <EditableText
                            value={exp.location}
                            onChange={(value) => updateExperience(index, 'location', value)}
                            placeholder="Location"
                            className="text-sm text-gray-500"
                            disabled={!editable}
                          />
                        </div>
                        <div className="text-sm bg-gray-100 px-3 py-1 rounded-full text-gray-600 space-x-1">
                          <EditableDate
                            value={exp.startDate}
                            onChange={(value) => updateExperience(index, 'startDate', value)}
                            placeholder="Start Date"
                            disabled={!editable}
                          />
                          <span>-</span>
                          {exp.current ? (
                            <span>Present</span>
                          ) : (
                            <EditableDate
                              value={exp.endDate}
                              onChange={(value) => updateExperience(index, 'endDate', value)}
                              placeholder="End Date"
                              disabled={!editable}
                              allowEmpty
                            />
                          )}
                        </div>
                      </div>
                      
                      <EditableText
                        value={exp.description}
                        onChange={(value) => updateExperience(index, 'description', value)}
                        placeholder="Brief description of your role and responsibilities"
                        multiline
                        className="text-gray-700"
                        disabled={!editable}
                      />
                      
                      <EditableList
                        items={exp.achievements}
                        onChange={(achievements) => updateExperience(index, 'achievements', achievements)}
                        placeholder="Add achievement or responsibility"
                        className="text-gray-700"
                        disabled={!editable}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Education, Skills, Projects with similar modern styling */}
          {data.education.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('education')}`}
              layout
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">E</span>
                </div>
                <h2 className="text-2xl font-light text-black">Education</h2>
              </div>
              <div className="grid gap-4 pl-11">
                {data.education.map((edu) => (
                  <div key={edu.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <EditableText
                          value={edu.degree}
                          onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'degree', value)}
                          placeholder="Degree"
                          variant="h3"
                          className="font-medium text-black"
                          disabled={!editable}
                        />
                        <EditableText
                          value={edu.institution}
                          onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'institution', value)}
                          placeholder="Institution"
                          className="text-green-600 font-medium"
                          disabled={!editable}
                        />
                        <EditableText
                          value={edu.location}
                          onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'location', value)}
                          placeholder="Location"
                          className="text-sm text-gray-500"
                          disabled={!editable}
                        />
                        <EditableText
                          value={edu.honors}
                          onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'honors', value)}
                          placeholder="Honors (optional)"
                          className="text-sm text-blue-600"
                          disabled={!editable}
                        />
                      </div>
                      <div className="text-right text-sm space-y-1">
                        <div className="bg-green-100 px-2 py-1 rounded text-green-700">
                          <EditableDate
                            value={edu.graduationDate}
                            onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'graduationDate', value)}
                            placeholder="Graduation Date"
                            disabled={!editable}
                          />
                        </div>
                        <EditableText
                          value={edu.gpa}
                          onChange={(value) => updateEducation(data.education.findIndex(e => e.id === edu.id), 'gpa', value)}
                          placeholder="GPA (optional)"
                          className="text-gray-500"
                          disabled={!editable}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Skills with modern pill design */}
          {data.skills.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('skills')}`}
              layout
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">S</span>
                </div>
                <h2 className="text-2xl font-light text-black">Skills</h2>
              </div>
              <div className="pl-11">
                <EditableSkills
                  skills={data.skills}
                  onChange={updateSkills}
                  className="flex flex-wrap gap-3"
                  disabled={!editable}
                  variant="modern"
                />
              </div>
            </motion.div>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('projects')}`}
              layout
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">P</span>
                </div>
                <h2 className="text-2xl font-light text-black">Projects</h2>
              </div>
              <div className="space-y-6 pl-11">
                {data.projects.map((project, index) => (
                  <EditableProject
                    key={project.id}
                    project={project}
                    onChange={(updatedProject) => {
                      const updatedProjects = [...data.projects];
                      updatedProjects[index] = updatedProject;
                      onChange && onChange({
                        ...data,
                        projects: updatedProjects
                      });
                    }}
                    disabled={!editable}
                    variant="modern"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Card>
    );
  }

  // Creative Template
  if (template === 'creative') {
    return (
      <Card className="w-full h-fit bg-gradient-to-br from-slate-50 to-blue-50 text-black shadow-xl overflow-hidden">
        <div className="p-8 space-y-6">
          {/* Creative Header */}
          <motion.div 
            className={`text-center space-y-4 ${getSectionHighlight('personal')}`}
            layout
          >
            <div className="relative">
              <EditableText
                value={data.personalInfo.fullName}
                onChange={(value) => updatePersonalInfo('fullName', value)}
                placeholder="Your Full Name"
                variant="h1"
                className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-center"
                disabled={!editable}
              />
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-600 to-pink-600 rounded-full"></div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 mt-6">
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <Mail className="w-4 h-4 text-blue-500" />
                <EditableText
                  value={data.personalInfo.email}
                  onChange={(value) => updatePersonalInfo('email', value)}
                  placeholder="your.email@example.com"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <Phone className="w-4 h-4 text-green-500" />
                <EditableText
                  value={data.personalInfo.phone}
                  onChange={(value) => updatePersonalInfo('phone', value)}
                  placeholder="+1 (555) 123-4567"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <MapPin className="w-4 h-4 text-red-500" />
                <EditableText
                  value={data.personalInfo.location}
                  onChange={(value) => updatePersonalInfo('location', value)}
                  placeholder="City, State"
                  disabled={!editable}
                />
              </div>
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <Globe className="w-4 h-4 text-purple-500" />
                <EditableText
                  value={data.personalInfo.website}
                  onChange={(value) => updatePersonalInfo('website', value)}
                  placeholder="www.yourwebsite.com"
                  disabled={!editable}
                />
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-white/20">
              <EditableText
                value={data.personalInfo.summary}
                onChange={(value) => updatePersonalInfo('summary', value)}
                placeholder="Write a brief professional summary highlighting your key skills, experience, and career objectives."
                multiline
                className="text-gray-700 leading-relaxed text-center italic text-lg"
                disabled={!editable}
              />
            </div>
          </motion.div>

          {/* Creative sections with colorful styling */}
          {data.experience.length > 0 && (
            <motion.div 
              className={`space-y-6 ${getSectionHighlight('experience')}`}
              layout
            >
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Experience</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="space-y-6">
                {data.experience.map((exp, index) => (
                  <div key={exp.id} className="bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-white/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -mr-10 -mt-10"></div>
                    
                    <div className="flex justify-between items-start mb-4">
                      <div className="space-y-1">
                        <EditableText
                          value={exp.jobTitle}
                          onChange={(value) => updateExperience(index, 'jobTitle', value)}
                          placeholder="Job Title"
                          variant="h3"
                          className="text-xl font-semibold text-gray-800"
                          disabled={!editable}
                        />
                        <EditableText
                          value={exp.company}
                          onChange={(value) => updateExperience(index, 'company', value)}
                          placeholder="Company Name"
                          className="text-lg text-blue-600 font-medium"
                          disabled={!editable}
                        />
                        <EditableText
                          value={exp.location}
                          onChange={(value) => updateExperience(index, 'location', value)}
                          placeholder="Location"
                          className="text-gray-500"
                          disabled={!editable}
                        />
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium space-x-1">
                        <EditableDate
                          value={exp.startDate}
                          onChange={(value) => updateExperience(index, 'startDate', value)}
                          placeholder="Start Date"
                          disabled={!editable}
                        />
                        <span>-</span>
                        {exp.current ? (
                          <span>Present</span>
                        ) : (
                          <EditableDate
                            value={exp.endDate}
                            onChange={(value) => updateExperience(index, 'endDate', value)}
                            placeholder="End Date"
                            disabled={!editable}
                            allowEmpty
                          />
                        )}
                      </div>
                    </div>
                    
                    <EditableText
                      value={exp.description}
                      onChange={(value) => updateExperience(index, 'description', value)}
                      placeholder="Brief description of your role and responsibilities"
                      multiline
                      className="text-gray-700 mb-4"
                      disabled={!editable}
                    />
                    
                    <EditableList
                      items={exp.achievements}
                      onChange={(achievements) => updateExperience(index, 'achievements', achievements)}
                      placeholder="Add achievement or responsibility"
                      className="text-gray-700"
                      disabled={!editable}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Other sections with creative styling */}
          {data.education.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('education')}`}
              layout
            >
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Education</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto rounded-full"></div>
              </div>
              <div className="grid gap-4">
                {data.education.map((edu) => (
                  <div key={edu.id} className="bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-white/20">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{edu.degree}</h3>
                        <p className="text-green-600 font-medium">{edu.institution}</p>
                        <p className="text-gray-500">{edu.location}</p>
                        {edu.honors && <p className="text-blue-600 italic">{edu.honors}</p>}
                      </div>
                      <div className="text-right">
                        <div className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm">
                          {formatDate(edu.graduationDate)}
                        </div>
                        {edu.gpa && <p className="text-gray-500 mt-2 text-sm">GPA: {edu.gpa}</p>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Skills with creative hexagon-like design */}
          {data.skills.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('skills')}`}
              layout
            >
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Skills</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
              </div>
              <EditableSkills
                skills={data.skills}
                onChange={updateSkills}
                className="flex flex-wrap justify-center gap-3"
                disabled={!editable}
                variant="creative"
              />
            </motion.div>
          )}

          {/* Projects with creative card design */}
          {data.projects.length > 0 && (
            <motion.div 
              className={`space-y-4 ${getSectionHighlight('projects')}`}
              layout
            >
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Projects</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
              </div>
              <div className="grid gap-6">
                {data.projects.map((project, index) => (
                  <EditableProject
                    key={project.id}
                    project={project}
                    onChange={(updatedProject) => {
                      const updatedProjects = [...data.projects];
                      updatedProjects[index] = updatedProject;
                      onChange && onChange({
                        ...data,
                        projects: updatedProjects
                      });
                    }}
                    disabled={!editable}
                    variant="creative"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Card>
    );
  }

  return <div>Template not found</div>;
}