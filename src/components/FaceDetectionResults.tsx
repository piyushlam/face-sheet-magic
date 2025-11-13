import React from 'react';
import { Users, CheckCircle, Camera } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DetectedFace, FaceDetectionResult } from '@/services/faceDetectionService';

interface FaceDetectionResultsProps {
  result: FaceDetectionResult;
  imageUrl: string;
}

export const FaceDetectionResults: React.FC<FaceDetectionResultsProps> = ({ result, imageUrl }) => {
  return (
    <div className="space-y-8 animate-slide-up">
      {/* Detection Summary */}
      <Card className="gradient-card border-0 hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users className="w-6 h-6 text-primary" />
            </div>
            Detection Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20 hover-lift">
              <div className="text-3xl font-bold text-primary mb-2 animate-bounce-gentle">{result.totalFaces}</div>
              <div className="text-sm font-medium text-muted-foreground">Faces Detected</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-success/5 to-success/10 rounded-xl border border-success/20 hover-lift">
              <div className="text-3xl font-bold text-success mb-2 animate-bounce-gentle">{result.faces.length}</div>
              <div className="text-sm font-medium text-muted-foreground">Students Present</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-warning/5 to-warning/10 rounded-xl border border-warning/20 hover-lift">
              <div className="text-3xl font-bold text-warning mb-2 animate-bounce-gentle">
                {Math.round((result.faces.length / 8) * 100)}%
              </div>
              <div className="text-sm font-medium text-muted-foreground">Attendance Rate</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl border border-accent/20 hover-lift">
              <div className="text-3xl font-bold text-accent mb-2 animate-bounce-gentle">
                {new Date().toLocaleDateString()}
              </div>
              <div className="text-sm font-medium text-muted-foreground">Date</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detected Faces with Image */}
      <Card className="gradient-card border-0 hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Camera className="w-6 h-6 text-accent" />
            </div>
            Detected Faces
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative inline-block rounded-xl overflow-hidden shadow-elevated">
            <img 
              src={imageUrl} 
              alt="Class photo with detections" 
              className="max-w-full h-auto transition-transform duration-300 hover:scale-105"
            />
            {result.faces.map((face, index) => (
              <div
                key={face.id}
                className="face-detection-overlay"
                style={{
                  left: `${(face.box.xmin / result.imageWidth) * 100}%`,
                  top: `${(face.box.ymin / result.imageHeight) * 100}%`,
                  width: `${((face.box.xmax - face.box.xmin) / result.imageWidth) * 100}%`,
                  height: `${((face.box.ymax - face.box.ymin) / result.imageHeight) * 100}%`,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="absolute -top-8 left-0 bg-gradient-to-r from-primary to-accent text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg">
                  {face.studentName}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Attendance List */}
      <Card className="gradient-card border-0 hover-lift">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-success/10 rounded-lg">
              <CheckCircle className="w-6 h-6 text-success" />
            </div>
            Attendance List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {result.faces.map((face, index) => (
              <div 
                key={face.id} 
                className="flex items-center justify-between p-4 bg-gradient-to-r from-muted/20 to-muted/10 rounded-xl border border-border/50 hover-lift transition-all duration-300 hover:border-primary/30"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary border-2 border-primary/20">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-base">{face.studentName}</div>
                    <div className="text-sm text-muted-foreground">ID: {face.studentId}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="default" className="bg-gradient-to-r from-success to-success/80 text-white border-0 shadow-sm">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Present
                  </Badge>
                  <div className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                    {Math.round(face.confidence * 100)}% confidence
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};