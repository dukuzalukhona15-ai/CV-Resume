import { useState, useRef } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Upload, File, X, Download, Eye } from "lucide-react";
import { ProjectDocument } from "../types/resume";
import { toast } from "sonner@2.0.3";

interface DocumentUploadProps {
  documents: ProjectDocument[];
  onChange: (documents: ProjectDocument[]) => void;
  maxFiles?: number;
  maxFileSize?: number; // in MB
  acceptedTypes?: string[];
  disabled?: boolean;
}

export function DocumentUpload({
  documents = [],
  onChange,
  maxFiles = 5,
  maxFileSize = 10,
  acceptedTypes = ['.pdf', '.doc', '.docx', '.txt', '.md'],
  disabled = false
}: DocumentUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (files: FileList | null) => {
    if (!files || disabled) return;

    const newDocuments: ProjectDocument[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Check file count limit
      if (documents.length + newDocuments.length >= maxFiles) {
        toast.error(`Maximum ${maxFiles} files allowed`);
        break;
      }

      // Check file size
      if (file.size > maxFileSize * 1024 * 1024) {
        toast.error(`File "${file.name}" is too large. Maximum size is ${maxFileSize}MB`);
        continue;
      }

      // Check file type
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!acceptedTypes.includes(fileExtension || '')) {
        toast.error(`File type "${fileExtension}" is not supported`);
        continue;
      }

      // Create document object
      const document: ProjectDocument = {
        id: `doc-${Date.now()}-${i}`,
        name: file.name,
        type: file.type || 'application/octet-stream',
        size: file.size,
        url: URL.createObjectURL(file), // In real app, this would be uploaded to a server
        uploadedAt: new Date().toISOString()
      };

      newDocuments.push(document);
    }

    if (newDocuments.length > 0) {
      onChange([...documents, ...newDocuments]);
      toast.success(`${newDocuments.length} file(s) uploaded successfully`);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeDocument = (id: string) => {
    const updatedDocuments = documents.filter(doc => doc.id !== id);
    onChange(updatedDocuments);
    toast.success("Document removed");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const openDocument = (doc: ProjectDocument) => {
    // In a real app, this would open the document from the server
    window.open(doc.url, '_blank');
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <Card
        className={`
          border-2 border-dashed transition-colors cursor-pointer
          ${isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <div className="p-8 text-center">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Upload Project Documents
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Drag and drop files here, or click to browse
          </p>
          <div className="text-xs text-gray-400 space-y-1">
            <p>Supported formats: {acceptedTypes.join(', ')}</p>
            <p>Maximum file size: {maxFileSize}MB</p>
            <p>Maximum files: {maxFiles}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            disabled={disabled}
          >
            <Upload className="w-4 h-4 mr-2" />
            Choose Files
          </Button>
        </div>
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        className="hidden"
        onChange={(e) => handleFileUpload(e.target.files)}
        disabled={disabled}
      />

      {/* Document List */}
      {documents.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">Uploaded Documents</h4>
          <div className="space-y-2">
            {documents.map((doc) => (
              <Card key={doc.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <File className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-gray-900 truncate">
                        {doc.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>{formatFileSize(doc.size)}</span>
                        <span>•</span>
                        <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        openDocument(doc);
                      }}
                      className="h-8 w-8 p-0"
                      title="View document"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeDocument(doc.id);
                      }}
                      className="h-8 w-8 p-0 hover:bg-red-100 hover:text-red-600"
                      title="Remove document"
                      disabled={disabled}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {documents.length > 0 && (
        <div className="text-xs text-gray-500">
          {documents.length} of {maxFiles} files uploaded
        </div>
      )}
    </div>
  );
}