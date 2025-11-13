import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Camera, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface PhotoUploadProps {
  onImageUpload: (file: File, imageUrl: string) => void;
  isProcessing?: boolean;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({ onImageUpload, isProcessing }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setUploadedFile(file);
      onImageUpload(file, url);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    multiple: false
  });

  const clearImage = () => {
    setPreviewUrl(null);
    setUploadedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
  };

  return (
    <Card className="gradient-card border-0 hover-lift">
      {!previewUrl ? (
        <div
          {...getRootProps()}
          className={`
            p-10 border-2 border-dashed rounded-xl text-center cursor-pointer 
            transition-all duration-500 ease-out relative overflow-hidden
            ${isDragActive 
              ? 'border-primary bg-primary/10 shadow-glow scale-[1.02] animate-pulse-glow' 
              : 'border-muted-foreground/30 hover:border-primary hover:bg-primary/5 hover:scale-[1.01]'
            }
            ${isProcessing ? 'pointer-events-none opacity-60' : ''}
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-6 animate-fade-in">
            <div className={`
              p-6 rounded-full transition-all duration-300 
              ${isDragActive 
                ? 'bg-primary text-primary-foreground shadow-glow animate-bounce-gentle' 
                : 'bg-muted/50 hover:bg-primary/20 animate-float'
              }
            `}>
              <Camera className="w-10 h-10" />
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Upload Class Photo
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                {isDragActive 
                  ? '✨ Drop the photo here to begin AI detection...' 
                  : 'Drag & drop a class photo, or click to select from your device'
                }
              </p>
              <Button 
                variant="outline" 
                className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
              >
                <Upload className="w-4 h-4" />
                Choose File
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative animate-fade-in-scale">
          <div className="relative overflow-hidden rounded-xl shadow-elevated">
            <img 
              src={previewUrl} 
              alt="Uploaded class photo" 
              className="w-full h-auto max-h-96 object-contain transition-transform duration-300 hover:scale-105"
            />
            {isProcessing && (
              <div className="processing-overlay absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8 rounded-2xl glass-morphism">
                  <div className="relative mb-4">
                    <div className="animate-spin w-12 h-12 border-3 border-primary/30 border-t-primary rounded-full mx-auto"></div>
                    <div className="absolute inset-0 animate-ping w-12 h-12 border-2 border-primary/20 rounded-full mx-auto"></div>
                  </div>
                  <p className="text-base font-medium bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    AI Processing Faces...
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Please wait while we detect students
                  </p>
                </div>
              </div>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={clearImage}
            className="absolute top-3 right-3 gap-1 hover-lift bg-background/80 backdrop-blur-sm border-destructive/30 hover:border-destructive hover:bg-destructive/5"
            disabled={isProcessing}
          >
            <X className="w-3 h-3" />
            Remove
          </Button>
        </div>
      )}
    </Card>
  );
};