import { pipeline, env } from '@huggingface/transformers';

// Configure transformers.js
env.allowLocalModels = false;
env.useBrowserCache = true;

export interface DetectedFace {
  id: string;
  box: {
    xmin: number;
    ymin: number;
    xmax: number;
    ymax: number;
  };
  confidence: number;
  studentName?: string;
  studentId?: string;
}

export interface FaceDetectionResult {
  faces: DetectedFace[];
  imageWidth: number;
  imageHeight: number;
  totalFaces: number;
}

class FaceDetectionService {
  private detector: any = null;
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;
    
    try {
      console.log('Initializing face detection model...');
      this.detector = await pipeline(
        'object-detection',
        'Xenova/yolos-tiny',
        { device: 'webgpu' }
      );
      this.isInitialized = true;
      console.log('Face detection model initialized successfully');
    } catch (error) {
      console.error('Failed to initialize face detection:', error);
      throw error;
    }
  }

  async detectFaces(imageElement: HTMLImageElement): Promise<FaceDetectionResult> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      console.log('Starting face detection...');
      
      // Create canvas to get image data
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');

      canvas.width = imageElement.naturalWidth;
      canvas.height = imageElement.naturalHeight;
      ctx.drawImage(imageElement, 0, 0);

      // Convert to base64 for the model
      const imageData = canvas.toDataURL('image/jpeg', 0.8);
      
      // Run detection
      const detections = await this.detector(imageData);
      console.log('Raw detections:', detections);

      // Filter for person/face detections and convert to our format
      const faces: DetectedFace[] = detections
        .filter((detection: any) => detection.label === 'person' && detection.score > 0.3)
        .map((detection: any, index: number) => ({
          id: `face-${index}`,
          box: {
            xmin: detection.box.xmin,
            ymin: detection.box.ymin,
            xmax: detection.box.xmax,
            ymax: detection.box.ymax,
          },
          confidence: detection.score,
          studentName: `Student ${index + 1}`, // Mock student names for now
          studentId: `STU${String(index + 1).padStart(3, '0')}`
        }));

      const result: FaceDetectionResult = {
        faces,
        imageWidth: canvas.width,
        imageHeight: canvas.height,
        totalFaces: faces.length
      };

      console.log('Face detection completed:', result);
      return result;
    } catch (error) {
      console.error('Error during face detection:', error);
      throw error;
    }
  }

  // Mock student database for demonstration
  private mockStudentDatabase = [
    { id: 'STU001', name: 'Alice Johnson', rollNumber: 'CS001' },
    { id: 'STU002', name: 'Bob Smith', rollNumber: 'CS002' },
    { id: 'STU003', name: 'Carol Davis', rollNumber: 'CS003' },
    { id: 'STU004', name: 'David Wilson', rollNumber: 'CS004' },
    { id: 'STU005', name: 'Emma Brown', rollNumber: 'CS005' },
    { id: 'STU006', name: 'Frank Miller', rollNumber: 'CS006' },
    { id: 'STU007', name: 'Grace Lee', rollNumber: 'CS007' },
    { id: 'STU008', name: 'Henry Taylor', rollNumber: 'CS008' },
  ];

  getStudentDatabase() {
    return this.mockStudentDatabase;
  }
}

export const faceDetectionService = new FaceDetectionService();