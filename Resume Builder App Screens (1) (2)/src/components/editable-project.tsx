import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, File, Eye } from "lucide-react";
import { Project, ProjectDocument } from "../types/resume";
import { EditableText } from "./editable-text";
import { EditableDate } from "./editable-date";
import { EditableList } from "./editable-list";

interface EditableProjectProps {
  project: Project;
  onChange: (project: Project) => void;
  disabled?: boolean;
  className?: string;
  variant?: 'minimal' | 'modern' | 'creative';
}

export function EditableProject({ 
  project, 
  onChange, 
  disabled = false, 
  className = "",
  variant = 'minimal' 
}: EditableProjectProps) {
  const formatDate = (date: string) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const updateField = (field: keyof Project, value: any) => {
    onChange({
      ...project,
      [field]: value
    });
  };

  const openDocument = (doc: ProjectDocument) => {
    window.open(doc.url, '_blank');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  if (variant === 'minimal') {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <EditableText
              value={project.name}
              onChange={(value) => updateField('name', value)}
              placeholder="Project Name"
              variant="h3"
              className="font-medium text-black"
              disabled={disabled}
            />
            {project.url && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(project.url, '_blank')}
                className="h-5 w-5 p-0"
                title="View project"
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            )}
          </div>
          <div className="text-sm text-gray-500 whitespace-nowrap ml-4 space-x-1">
            <EditableDate
              value={project.startDate}
              onChange={(value) => updateField('startDate', value)}
              placeholder="Start Date"
              disabled={disabled}
            />
            <span>-</span>
            {project.endDate ? (
              <EditableDate
                value={project.endDate}
                onChange={(value) => updateField('endDate', value)}
                placeholder="End Date"
                disabled={disabled}
                allowEmpty
              />
            ) : (
              <span>Present</span>
            )}
          </div>
        </div>
        
        <EditableText
          value={project.description}
          onChange={(value) => updateField('description', value)}
          placeholder="Project description"
          multiline
          className="text-sm text-gray-700"
          disabled={disabled}
        />
        
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech, idx) => (
              <Badge 
                key={idx} 
                variant="outline" 
                className="text-xs border-gray-300 text-gray-600"
              >
                {tech}
              </Badge>
            ))}
          </div>
        )}
        
        {!disabled && project.url && (
          <EditableText
            value={project.url}
            onChange={(value) => updateField('url', value)}
            placeholder="Project URL"
            className="text-sm text-blue-600"
            disabled={disabled}
          />
        )}
        
        {disabled && project.url && (
          <p className="text-sm text-blue-600">{project.url}</p>
        )}

        {/* Document display for resume preview */}
        {disabled && project.documents && project.documents.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Documents
            </p>
            <div className="flex flex-wrap gap-1">
              {project.documents.map((doc) => (
                <Button
                  key={doc.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => openDocument(doc)}
                  className="h-6 px-2 text-xs text-gray-600 hover:text-blue-600 hover:bg-blue-50 gap-1"
                  title={`${doc.name} (${formatFileSize(doc.size)})`}
                >
                  <File className="w-3 h-3" />
                  {doc.name}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'modern') {
    return (
      <div className={`border-l-4 border-orange-500 pl-4 ${className}`}>
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <EditableText
              value={project.name}
              onChange={(value) => updateField('name', value)}
              placeholder="Project Name"
              variant="h3"
              className="font-medium text-black"
              disabled={disabled}
            />
            {project.url && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => window.open(project.url, '_blank')}
                className="h-5 w-5 p-0"
                title="View project"
              >
                <ExternalLink className="w-3 h-3 text-orange-500" />
              </Button>
            )}
          </div>
          <div className="text-sm text-gray-500 space-x-1">
            <EditableDate
              value={project.startDate}
              onChange={(value) => updateField('startDate', value)}
              placeholder="Start Date"
              disabled={disabled}
            />
            <span>-</span>
            {project.endDate ? (
              <EditableDate
                value={project.endDate}
                onChange={(value) => updateField('endDate', value)}
                placeholder="End Date"
                disabled={disabled}
                allowEmpty
              />
            ) : (
              <span>Present</span>
            )}
          </div>
        </div>
        
        <EditableText
          value={project.description}
          onChange={(value) => updateField('description', value)}
          placeholder="Project description"
          multiline
          className="text-gray-700 mb-3"
          disabled={disabled}
        />
        
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {project.technologies.map((tech, idx) => (
              <Badge key={idx} variant="outline" className="text-xs border-orange-300 text-orange-600">
                {tech}
              </Badge>
            ))}
          </div>
        )}
        
        {!disabled && project.url && (
          <EditableText
            value={project.url}
            onChange={(value) => updateField('url', value)}
            placeholder="Project URL"
            className="text-sm text-blue-600 block"
            disabled={disabled}
          />
        )}
        
        {disabled && project.url && (
          <p className="text-sm text-blue-600 mb-2">{project.url}</p>
        )}

        {/* Document display */}
        {disabled && project.documents && project.documents.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Attachments
            </p>
            <div className="grid grid-cols-2 gap-2">
              {project.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-2 p-2 bg-gray-50 rounded border cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => openDocument(doc)}
                >
                  <File className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-gray-900 truncate">{doc.name}</p>
                    <p className="text-xs text-gray-500">{formatFileSize(doc.size)}</p>
                  </div>
                  <Eye className="w-3 h-3 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Creative variant
  return (
    <div className={`bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-white/20 relative overflow-hidden ${className}`}>
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full -mr-10 -mt-10"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <EditableText
            value={project.name}
            onChange={(value) => updateField('name', value)}
            placeholder="Project Name"
            variant="h3"
            className="text-xl font-semibold text-gray-800"
            disabled={disabled}
          />
          {project.url && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => window.open(project.url, '_blank')}
              className="h-6 w-6 p-0"
              title="View project"
            >
              <ExternalLink className="w-4 h-4 text-purple-500" />
            </Button>
          )}
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium space-x-1">
          <EditableDate
            value={project.startDate}
            onChange={(value) => updateField('startDate', value)}
            placeholder="Start Date"
            disabled={disabled}
          />
          <span>-</span>
          {project.endDate ? (
            <EditableDate
              value={project.endDate}
              onChange={(value) => updateField('endDate', value)}
              placeholder="End Date"
              disabled={disabled}
              allowEmpty
            />
          ) : (
            <span>Present</span>
          )}
        </div>
      </div>
      
      <EditableText
        value={project.description}
        onChange={(value) => updateField('description', value)}
        placeholder="Project description"
        multiline
        className="text-gray-700 mb-4"
        disabled={disabled}
      />
      
      {project.technologies && project.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, idx) => (
            <Badge 
              key={idx} 
              className={`
                text-white border-0 px-3 py-1 text-sm font-medium rounded-full shadow-lg
                ${idx % 4 === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' : ''}
                ${idx % 4 === 1 ? 'bg-gradient-to-r from-purple-500 to-purple-600' : ''}
                ${idx % 4 === 2 ? 'bg-gradient-to-r from-pink-500 to-pink-600' : ''}
                ${idx % 4 === 3 ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' : ''}
              `}
            >
              {tech}
            </Badge>
          ))}
        </div>
      )}
      
      {!disabled && project.url && (
        <EditableText
          value={project.url}
          onChange={(value) => updateField('url', value)}
          placeholder="Project URL"
          className="text-sm text-blue-600 block"
          disabled={disabled}
        />
      )}
      
      {disabled && project.url && (
        <p className="text-sm text-blue-600 mb-4">{project.url}</p>
      )}

      {/* Document display */}
      {disabled && project.documents && project.documents.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            Project Files
          </p>
          <div className="space-y-2">
            {project.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-3 p-3 bg-white/50 rounded-xl border border-white/40 cursor-pointer hover:bg-white/70 transition-colors"
                onClick={() => openDocument(doc)}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <File className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(doc.size)}</p>
                </div>
                <Eye className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}