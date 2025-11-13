// // // // // // // // import React, { useState } from 'react';
// // // // // // // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // // // // // // import { Button } from '@/components/ui/button';
// // // // // // // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // // // // // // import { PhotoUpload } from '@/components/PhotoUpload';
// // // // // // // // import { FaceDetectionResults } from '@/components/FaceDetectionResults';
// // // // // // // // import { faceDetectionService, FaceDetectionResult } from '@/services/faceDetectionService';
// // // // // // // // import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';
// // // // // // // // import { toast } from 'sonner';

// // // // // // // // const Index = () => {
// // // // // // // //   const [isProcessing, setIsProcessing] = useState(false);
// // // // // // // //   const [detectionResult, setDetectionResult] = useState<FaceDetectionResult | null>(null);
// // // // // // // //   const [imageUrl, setImageUrl] = useState<string | null>(null);

// // // // // // // //   const handleImageUpload = async (file: File, url: string) => {
// // // // // // // //     setImageUrl(url);
// // // // // // // //     setIsProcessing(true);
    
// // // // // // // //     try {
// // // // // // // //       toast.info('Processing image...', { 
// // // // // // // //         description: 'AI is detecting faces in your photo' 
// // // // // // // //       });

// // // // // // // //       // Create image element
// // // // // // // //       const img = new Image();
// // // // // // // //       img.onload = async () => {
// // // // // // // //         try {
// // // // // // // //           const result = await faceDetectionService.detectFaces(img);
// // // // // // // //           setDetectionResult(result);
          
// // // // // // // //           toast.success('Face detection completed!', {
// // // // // // // //             description: `Found ${result.totalFaces} students in the photo`
// // // // // // // //           });
// // // // // // // //         } catch (error) {
// // // // // // // //           console.error('Face detection error:', error);
// // // // // // // //           toast.error('Face detection failed', {
// // // // // // // //             description: 'Please try with a different image'
// // // // // // // //           });
// // // // // // // //         } finally {
// // // // // // // //           setIsProcessing(false);
// // // // // // // //         }
// // // // // // // //       };
      
// // // // // // // //       img.onerror = () => {
// // // // // // // //         toast.error('Failed to load image');
// // // // // // // //         setIsProcessing(false);
// // // // // // // //       };
      
// // // // // // // //       img.src = url;
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Error processing image:', error);
// // // // // // // //       toast.error('Error processing image');
// // // // // // // //       setIsProcessing(false);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleExportExcel = () => {
// // // // // // // //     if (!detectionResult) return;
    
// // // // // // // //     try {
// // // // // // // //       const studentDatabase = faceDetectionService.getStudentDatabase();
// // // // // // // //       generateAttendanceExcel(detectionResult, studentDatabase);
      
// // // // // // // //       toast.success('Excel file downloaded!', {
// // // // // // // //         description: 'Attendance data has been exported successfully'
// // // // // // // //       });
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Excel export error:', error);
// // // // // // // //       toast.error('Failed to export Excel file');
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleDownloadTemplate = () => {
// // // // // // // //     try {
// // // // // // // //       downloadAttendanceTemplate();
// // // // // // // //       toast.success('Template downloaded!', {
// // // // // // // //         description: 'Use this template to manage your student database'
// // // // // // // //       });
// // // // // // // //     } catch (error) {
// // // // // // // //       console.error('Template download error:', error);
// // // // // // // //       toast.error('Failed to download template');
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="min-h-screen bg-background">
// // // // // // // //       {/* Hero Section */}
// // // // // // // //       <div className="gradient-hero text-white relative">
// // // // // // // //         <div className="container mx-auto px-4 py-20 relative z-10">
// // // // // // // //           <div className="text-center max-w-5xl mx-auto">
// // // // // // // //             <div className="flex justify-center mb-8 animate-float">
// // // // // // // //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// // // // // // // //                 <Brain className="w-16 h-16" />
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// // // // // // // //               AI-Powered Attendance System
// // // // // // // //             </h1>
// // // // // // // //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// // // // // // // //               Revolutionize classroom attendance with advanced face detection technology. 
// // // // // // // //               Upload a class photo and instantly generate accurate attendance records with AI precision.
// // // // // // // //             </p>
// // // // // // // //             <div className="flex flex-wrap justify-center gap-4 animate-fade-in-scale">
// // // // // // // //               <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover-lift">
// // // // // // // //                 <Users className="w-5 h-5" />
// // // // // // // //                 <span className="font-medium">Multi-Face Detection</span>
// // // // // // // //               </div>
// // // // // // // //               <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover-lift">
// // // // // // // //                 <FileSpreadsheet className="w-5 h-5" />
// // // // // // // //                 <span className="font-medium">Excel Export</span>
// // // // // // // //               </div>
// // // // // // // //               <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20 hover-lift">
// // // // // // // //                 <Brain className="w-5 h-5" />
// // // // // // // //                 <span className="font-medium">AI-Powered</span>
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Main Content */}
// // // // // // // //       <div className="container mx-auto px-4 py-16">
// // // // // // // //         <div className="max-w-6xl mx-auto space-y-12">
          
// // // // // // // //           {/* Upload Section */}
// // // // // // // //           <Card className="gradient-card border-0 hover-lift">
// // // // // // // //             <CardHeader className="pb-6">
// // // // // // // //               <CardTitle className="text-2xl flex items-center gap-3">
// // // // // // // //                 <div className="p-2 bg-primary/10 rounded-lg">
// // // // // // // //                   <Users className="w-6 h-6 text-primary" />
// // // // // // // //                 </div>
// // // // // // // //                 Upload Class Photo
// // // // // // // //               </CardTitle>
// // // // // // // //               <p className="text-muted-foreground text-base leading-relaxed">
// // // // // // // //                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
// // // // // // // //               </p>
// // // // // // // //             </CardHeader>
// // // // // // // //             <CardContent className="space-y-8">
// // // // // // // //               <PhotoUpload 
// // // // // // // //                 onImageUpload={handleImageUpload} 
// // // // // // // //                 isProcessing={isProcessing}
// // // // // // // //               />
              
// // // // // // // //               {/* Action Buttons */}
// // // // // // // //               <div className="flex flex-wrap gap-4">
// // // // // // // //                 <Button
// // // // // // // //                   onClick={handleDownloadTemplate}
// // // // // // // //                   variant="outline"
// // // // // // // //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// // // // // // // //                 >
// // // // // // // //                   <Download className="w-4 h-4" />
// // // // // // // //                   Download Student Template
// // // // // // // //                 </Button>
                
// // // // // // // //                 {detectionResult && (
// // // // // // // //                   <Button
// // // // // // // //                     onClick={handleExportExcel}
// // // // // // // //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// // // // // // // //                   >
// // // // // // // //                     <FileSpreadsheet className="w-4 h-4" />
// // // // // // // //                     Export to Excel
// // // // // // // //                   </Button>
// // // // // // // //                 )}
// // // // // // // //               </div>
// // // // // // // //             </CardContent>
// // // // // // // //           </Card>

// // // // // // // //           {/* Results Section */}
// // // // // // // //           {detectionResult && imageUrl && (
// // // // // // // //             <FaceDetectionResults 
// // // // // // // //               result={detectionResult} 
// // // // // // // //               imageUrl={imageUrl} 
// // // // // // // //             />
// // // // // // // //           )}

// // // // // // // //           {/* Instructions */}
// // // // // // // //           {!detectionResult && (
// // // // // // // //             <Card className="gradient-card border-0 hover-lift">
// // // // // // // //               <CardHeader>
// // // // // // // //                 <CardTitle className="text-2xl text-center mb-2">How It Works</CardTitle>
// // // // // // // //                 <p className="text-muted-foreground text-center">Simple 3-step process to digitize your attendance</p>
// // // // // // // //               </CardHeader>
// // // // // // // //               <CardContent>
// // // // // // // //                 <div className="grid md:grid-cols-3 gap-8">
// // // // // // // //                   <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl border border-primary/20 hover-lift">
// // // // // // // //                     <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce-gentle">
// // // // // // // //                       <span className="text-2xl font-bold text-primary">1</span>
// // // // // // // //                     </div>
// // // // // // // //                     <h3 className="font-bold text-lg mb-3">Upload Photo</h3>
// // // // // // // //                     <p className="text-muted-foreground leading-relaxed">
// // // // // // // //                       Take or upload a clear class photo with visible student faces for best results
// // // // // // // //                     </p>
// // // // // // // //                   </div>
                  
// // // // // // // //                   <div className="text-center p-8 bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl border border-accent/20 hover-lift">
// // // // // // // //                     <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/30 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce-gentle" style={{ animationDelay: '0.2s' }}>
// // // // // // // //                       <span className="text-2xl font-bold text-accent">2</span>
// // // // // // // //                     </div>
// // // // // // // //                     <h3 className="font-bold text-lg mb-3">AI Detection</h3>
// // // // // // // //                     <p className="text-muted-foreground leading-relaxed">
// // // // // // // //                       Our advanced AI automatically detects and identifies all student faces with high accuracy
// // // // // // // //                     </p>
// // // // // // // //                   </div>
                  
// // // // // // // //                   <div className="text-center p-8 bg-gradient-to-br from-success/5 to-success/10 rounded-2xl border border-success/20 hover-lift">
// // // // // // // //                     <div className="w-16 h-16 bg-gradient-to-br from-success/20 to-success/30 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce-gentle" style={{ animationDelay: '0.4s' }}>
// // // // // // // //                       <span className="text-2xl font-bold text-success">3</span>
// // // // // // // //                     </div>
// // // // // // // //                     <h3 className="font-bold text-lg mb-3">Export Results</h3>
// // // // // // // //                     <p className="text-muted-foreground leading-relaxed">
// // // // // // // //                       Download complete attendance records in Excel format for easy integration
// // // // // // // //                     </p>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               </CardContent>
// // // // // // // //             </Card>
// // // // // // // //           )}
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Index;




// // // // // // // import React, { useState } from 'react';
// // // // // // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // // // // // import { Button } from '@/components/ui/button';
// // // // // // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // // // // // import { toast } from 'sonner';
// // // // // // // import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';

// // // // // // // const Index = () => {
// // // // // // //   const [isProcessing, setIsProcessing] = useState(false);
// // // // // // //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// // // // // // //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// // // // // // //   const [file, setFile] = useState<File | null>(null);

// // // // // // //   // Handle file selection
// // // // // // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // // // //     if (e.target.files && e.target.files.length > 0) {
// // // // // // //       const selectedFile = e.target.files[0];
// // // // // // //       setFile(selectedFile);
// // // // // // //       setImageUrl(URL.createObjectURL(selectedFile));
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Upload to Flask API
// // // // // // //   const handleUpload = async () => {
// // // // // // //     if (!file) return toast.error('Please select an image first');

// // // // // // //     const formData = new FormData();
// // // // // // //     formData.append('file', file);

// // // // // // //     try {
// // // // // // //       setIsProcessing(true);
// // // // // // //       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// // // // // // //       const response = await fetch('http://localhost:5000/upload', {
// // // // // // //         method: 'POST',
// // // // // // //         body: formData,
// // // // // // //       });

// // // // // // //       if (!response.ok) throw new Error('Upload failed');

// // // // // // //       const data = await response.json();
// // // // // // //       setDetectedNames(data.detected_faces || []);

// // // // // // //       toast.success('Face detection completed!', {
// // // // // // //         description: `Found ${data.detected_faces.length} students in the photo`,
// // // // // // //       });
// // // // // // //     } catch (error) {
// // // // // // //       console.error(error);
// // // // // // //       toast.error('Face detection failed', { description: 'Try a different image' });
// // // // // // //     } finally {
// // // // // // //       setIsProcessing(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // Export detected names to Excel
// // // // // // // const handleExportExcel = () => {
// // // // // // //   if (!detectionResult) return;

// // // // // // //   try {
// // // // // // //     // Get all students from database/service
// // // // // // //     const studentDatabase = faceDetectionService.getStudentDatabase(); // should return array of {id, name, rollNumber}

// // // // // // //     // ✅ Pass both arguments
// // // // // // //     generateAttendanceExcel(detectionResult, studentDatabase);

// // // // // // //     toast.success('Excel file downloaded!', {
// // // // // // //       description: 'Attendance data has been exported successfully'
// // // // // // //     });
// // // // // // //   } catch (error) {
// // // // // // //     console.error('Excel export error:', error);
// // // // // // //     toast.error('Failed to export Excel file');
// // // // // // //   }
// // // // // // // };

// // // // // // //   // Download template
// // // // // // //   const handleDownloadTemplate = () => {
// // // // // // //     try {
// // // // // // //       downloadAttendanceTemplate();
// // // // // // //       toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
// // // // // // //     } catch (error) {
// // // // // // //       console.error(error);
// // // // // // //       toast.error('Failed to download template');
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen bg-background">
// // // // // // //       {/* Hero Section */}
// // // // // // //       <div className="gradient-hero text-white relative">
// // // // // // //         <div className="container mx-auto px-4 py-20 relative z-10">
// // // // // // //           <div className="text-center max-w-5xl mx-auto">
// // // // // // //             <div className="flex justify-center mb-8 animate-float">
// // // // // // //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// // // // // // //                 <Brain className="w-16 h-16" />
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// // // // // // //               AI-Powered Attendance System
// // // // // // //             </h1>
// // // // // // //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// // // // // // //               Revolutionize classroom attendance with advanced face detection technology. 
// // // // // // //               Upload a class photo and instantly generate accurate attendance records with AI precision.
// // // // // // //             </p>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Main Content */}
// // // // // // //       <div className="container mx-auto px-4 py-16">
// // // // // // //         <div className="max-w-6xl mx-auto space-y-12">
// // // // // // //           {/* Upload Section */}
// // // // // // //           <Card className="gradient-card border-0 hover-lift">
// // // // // // //             <CardHeader className="pb-6">
// // // // // // //               <CardTitle className="text-2xl flex items-center gap-3">
// // // // // // //                 <div className="p-2 bg-primary/10 rounded-lg">
// // // // // // //                   <Users className="w-6 h-6 text-primary" />
// // // // // // //                 </div>
// // // // // // //                 Upload Class Photo
// // // // // // //               </CardTitle>
// // // // // // //               <p className="text-muted-foreground text-base leading-relaxed">
// // // // // // //                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
// // // // // // //               </p>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent className="space-y-8">
// // // // // // //               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
// // // // // // //               {file && (
// // // // // // //                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
// // // // // // //                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
// // // // // // //                 </Button>
// // // // // // //               )}

// // // // // // //               {/* Action Buttons */}
// // // // // // //               <div className="flex flex-wrap gap-4 mt-4">
// // // // // // //                 <Button
// // // // // // //                   onClick={handleDownloadTemplate}
// // // // // // //                   variant="outline"
// // // // // // //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// // // // // // //                 >
// // // // // // //                   <Download className="w-4 h-4" />
// // // // // // //                   Download Student Template
// // // // // // //                 </Button>

// // // // // // //                 {detectedNames.length > 0 && (
// // // // // // //                   <Button
// // // // // // //                     onClick={handleExportExcel}
// // // // // // //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// // // // // // //                   >
// // // // // // //                     <FileSpreadsheet className="w-4 h-4" />
// // // // // // //                     Export to Excel
// // // // // // //                   </Button>
// // // // // // //                 )}
// // // // // // //               </div>
// // // // // // //             </CardContent>
// // // // // // //           </Card>

// // // // // // //           {/* Results Section */}
// // // // // // //           {detectedNames.length > 0 && imageUrl && (
// // // // // // //             <Card className="gradient-card border-0 hover-lift">
// // // // // // //               <CardHeader>
// // // // // // //                 <CardTitle className="text-2xl">Detected Faces ({detectedNames.length})</CardTitle>
// // // // // // //               </CardHeader>
// // // // // // //               <CardContent>
// // // // // // //                 <div className="flex flex-wrap gap-4">
// // // // // // //                   {detectedNames.map((name, idx) => (
// // // // // // //                     <div key={idx} className="p-4 bg-white/10 rounded-xl border border-white/20 flex-1">
// // // // // // //                       <p className="text-white font-medium">{name}</p>
// // // // // // //                     </div>
// // // // // // //                   ))}
// // // // // // //                 </div>
// // // // // // //               </CardContent>
// // // // // // //             </Card>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Index;
 








// // // // // // import React, { useState } from 'react';
// // // // // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // // // // import { Button } from '@/components/ui/button';
// // // // // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // // // // import { toast } from 'sonner';
// // // // // // import * as XLSX from 'xlsx';
// // // // // // import { downloadAttendanceTemplate } from '@/utils/excelExport';

// // // // // // const Index = () => {
// // // // // //   const [isProcessing, setIsProcessing] = useState(false);
// // // // // //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// // // // // //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// // // // // //   const [file, setFile] = useState<File | null>(null);

// // // // // //   // Handle file selection
// // // // // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // // //     if (e.target.files && e.target.files.length > 0) {
// // // // // //       const selectedFile = e.target.files[0];
// // // // // //       setFile(selectedFile);
// // // // // //       setImageUrl(URL.createObjectURL(selectedFile));
// // // // // //       setDetectedNames([]);
// // // // // //     }
// // // // // //   };

// // // // // //   // Upload to Flask API
// // // // // //   const handleUpload = async () => {
// // // // // //     if (!file) return toast.error('Please select an image first');

// // // // // //     const formData = new FormData();
// // // // // //     formData.append('file', file);

// // // // // //     try {
// // // // // //       setIsProcessing(true);
// // // // // //       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// // // // // //       const response = await fetch('http://localhost:5000/upload', {
// // // // // //         method: 'POST',
// // // // // //         body: formData,
// // // // // //       });

// // // // // //       if (!response.ok) throw new Error('Upload failed');

// // // // // //       const data = await response.json();
// // // // // //       const names: string[] = data.detected_faces || [];
// // // // // //       setDetectedNames(names);

// // // // // //       toast.success('Face detection completed!', {
// // // // // //         description: `Found ${names.length} students in the photo`,
// // // // // //       });
// // // // // //     } catch (error) {
// // // // // //       console.error(error);
// // // // // //       toast.error('Face detection failed', { description: 'Try a different image' });
// // // // // //     } finally {
// // // // // //       setIsProcessing(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // Export detected names to Excel
// // // // // //   const handleExportExcel = () => {
// // // // // //     if (detectedNames.length === 0) return;

// // // // // //     try {
// // // // // //       const wb = XLSX.utils.book_new();
// // // // // //       const date = new Date();
// // // // // //       const dateStr = date.toLocaleDateString();
// // // // // //       const timeStr = date.toLocaleTimeString();

// // // // // //       // Prepare data
// // // // // //       const sheetData = [
// // // // // //         ['AI-Powered Attendance'],
// // // // // //         ['Date:', dateStr],
// // // // // //         ['Time:', timeStr],
// // // // // //         [],
// // // // // //         ['S.No', 'Student Name', 'Status'],
// // // // // //         ...detectedNames.map((name, idx) => [idx + 1, name, 'Present'])
// // // // // //       ];

// // // // // //       const ws = XLSX.utils.aoa_to_sheet(sheetData);
// // // // // //       XLSX.utils.book_append_sheet(wb, ws, 'Attendance');

// // // // // //       const filename = `Attendance_${dateStr.replace(/\//g, '-')}_${timeStr.replace(/:/g, '-')}.xlsx`;
// // // // // //       XLSX.writeFile(wb, filename);

// // // // // //       toast.success('Excel file downloaded!', { description: 'Attendance exported successfully' });
// // // // // //     } catch (error) {
// // // // // //       console.error(error);
// // // // // //       toast.error('Failed to export Excel file');
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="min-h-screen bg-background">
// // // // // //       {/* Hero Section */}
// // // // // //       <div className="gradient-hero text-white relative">
// // // // // //         <div className="container mx-auto px-4 py-20 relative z-10">
// // // // // //           <div className="text-center max-w-5xl mx-auto">
// // // // // //             <div className="flex justify-center mb-8 animate-float">
// // // // // //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// // // // // //                 <Brain className="w-16 h-16" />
// // // // // //               </div>
// // // // // //             </div>
// // // // // //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// // // // // //               AI-Powered Attendance System
// // // // // //             </h1>
// // // // // //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// // // // // //               Revolutionize classroom attendance with advanced face detection technology. 
// // // // // //               Upload a class photo and instantly generate accurate attendance records.
// // // // // //             </p>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Main Content */}
// // // // // //       <div className="container mx-auto px-4 py-16">
// // // // // //         <div className="max-w-6xl mx-auto space-y-12">
// // // // // //           {/* Upload Section */}
// // // // // //           <Card className="gradient-card border-0 hover-lift">
// // // // // //             <CardHeader className="pb-6">
// // // // // //               <CardTitle className="text-2xl flex items-center gap-3">
// // // // // //                 <div className="p-2 bg-primary/10 rounded-lg">
// // // // // //                   <Users className="w-6 h-6 text-primary" />
// // // // // //                 </div>
// // // // // //                 Upload Class Photo
// // // // // //               </CardTitle>
// // // // // //               <p className="text-muted-foreground text-base leading-relaxed">
// // // // // //                 Upload a clear photo of your class. Our AI will detect all visible students.
// // // // // //               </p>
// // // // // //             </CardHeader>
// // // // // //             <CardContent className="space-y-8">
// // // // // //               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
// // // // // //               {file && (
// // // // // //                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
// // // // // //                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
// // // // // //                 </Button>
// // // // // //               )}

// // // // // //               <div className="flex flex-wrap gap-4 mt-4">
// // // // // //                 <Button
// // // // // //                   onClick={downloadAttendanceTemplate}
// // // // // //                   variant="outline"
// // // // // //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// // // // // //                 >
// // // // // //                   <Download className="w-4 h-4" />
// // // // // //                   Download Student Template
// // // // // //                 </Button>

// // // // // //                 {detectedNames.length > 0 && (
// // // // // //                   <Button
// // // // // //                     onClick={handleExportExcel}
// // // // // //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// // // // // //                   >
// // // // // //                     <FileSpreadsheet className="w-4 h-4" />
// // // // // //                     Export to Excel
// // // // // //                   </Button>
// // // // // //                 )}
// // // // // //               </div>
// // // // // //             </CardContent>
// // // // // //           </Card>

// // // // // //           {/* Results Section */}
// // // // // //           {detectedNames.length > 0 && imageUrl && (
// // // // // //             <Card className="gradient-card border-0 hover-lift">
// // // // // //               <CardHeader>
// // // // // //                 <CardTitle className="text-2xl">Detected Faces ({detectedNames.length})</CardTitle>
// // // // // //               </CardHeader>
// // // // // //               <CardContent>
// // // // // //                 <div className="flex flex-wrap gap-4">
// // // // // //                   {detectedNames.map((name, idx) => (
// // // // // //                     <div key={idx} className="p-4 bg-white/10 rounded-xl border border-white/20 flex-1">
// // // // // //                       <p className="text-white font-medium">{name}</p>
// // // // // //                     </div>
// // // // // //                   ))}
// // // // // //                 </div>
// // // // // //               </CardContent>
// // // // // //             </Card>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Index;










// // // // // import React, { useState } from 'react';
// // // // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // // // import { Button } from '@/components/ui/button';
// // // // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // // // import { toast } from 'sonner';
// // // // // import * as XLSX from 'xlsx';
// // // // // import { downloadAttendanceTemplate } from '@/utils/excelExport';

// // // // // const Index = () => {
// // // // //   const [isProcessing, setIsProcessing] = useState(false);
// // // // //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// // // // //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// // // // //   const [file, setFile] = useState<File | null>(null);

// // // // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // //     if (e.target.files && e.target.files.length > 0) {
// // // // //       const selectedFile = e.target.files[0];
// // // // //       setFile(selectedFile);
// // // // //       setImageUrl(URL.createObjectURL(selectedFile));
// // // // //       setDetectedNames([]);
// // // // //     }
// // // // //   };

// // // // //   const handleUpload = async () => {
// // // // //     if (!file) return toast.error('Please select an image first');

// // // // //     const formData = new FormData();
// // // // //     formData.append('file', file);

// // // // //     try {
// // // // //       setIsProcessing(true);
// // // // //       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// // // // //       const response = await fetch('http://localhost:5000/upload', {
// // // // //         method: 'POST',
// // // // //         body: formData,
// // // // //       });

// // // // //       if (!response.ok) throw new Error('Upload failed');

// // // // //       const data = await response.json();
// // // // //       const names: string[] = data.detected_faces || [];
// // // // //       setDetectedNames(names);

// // // // //       toast.success('Face detection completed!', {
// // // // //         description: `Found ${names.length} students in the photo`,
// // // // //       });
// // // // //     } catch (error) {
// // // // //       console.error(error);
// // // // //       toast.error('Face detection failed', { description: 'Try a different image' });
// // // // //     } finally {
// // // // //       setIsProcessing(false);
// // // // //     }
// // // // //   };

// // // // //   const handleExportExcel = () => {
// // // // //     if (detectedNames.length === 0) return;

// // // // //     try {
// // // // //       const wb = XLSX.utils.book_new();
// // // // //       const date = new Date();
// // // // //       const dateStr = date.toLocaleDateString();
// // // // //       const timeStr = date.toLocaleTimeString();

// // // // //       const sheetData = [
// // // // //         ['AI-Powered Attendance'],
// // // // //         ['Date:', dateStr],
// // // // //         ['Time:', timeStr],
// // // // //         [],
// // // // //         ['S.No', 'Student Name', 'Status'],
// // // // //         ...detectedNames.map((name, idx) => [idx + 1, name, 'Present'])
// // // // //       ];

// // // // //       const ws = XLSX.utils.aoa_to_sheet(sheetData);
// // // // //       XLSX.utils.book_append_sheet(wb, ws, 'Attendance');

// // // // //       const filename = `Attendance_${dateStr.replace(/\//g, '-')}_${timeStr.replace(/:/g, '-')}.xlsx`;
// // // // //       XLSX.writeFile(wb, filename);

// // // // //       toast.success('Excel file downloaded!', { description: 'Attendance exported successfully' });
// // // // //     } catch (error) {
// // // // //       console.error(error);
// // // // //       toast.error('Failed to export Excel file');
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
// // // // //       {/* Hero Section */}
// // // // //       <div className="relative text-white py-24">
// // // // //         <div className="container mx-auto px-4 text-center">
// // // // //           <div className="inline-flex items-center justify-center mb-6 animate-float">
// // // // //             <div className="p-6 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 rounded-full shadow-lg animate-pulse">
// // // // //               <Brain className="w-16 h-16 text-white" />
// // // // //             </div>
// // // // //           </div>
// // // // //           <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-300 to-purple-300 animate-fade-in">
// // // // //             AI-Powered Attendance
// // // // //           </h1>
// // // // //           <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed text-gray-200 animate-slide-up">
// // // // //             Upload a class photo and automatically generate accurate attendance records using advanced face detection AI.
// // // // //           </p>
// // // // //           <div className="flex justify-center gap-4 flex-wrap animate-fade-in-scale">
// // // // //             <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:scale-105 transition-transform duration-300">
// // // // //               <Users className="w-5 h-5" />
// // // // //               Multi-Face Detection
// // // // //             </div>
// // // // //             <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:scale-105 transition-transform duration-300">
// // // // //               <FileSpreadsheet className="w-5 h-5" />
// // // // //               Excel Export
// // // // //             </div>
// // // // //             <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:scale-105 transition-transform duration-300">
// // // // //               <Brain className="w-5 h-5" />
// // // // //               AI-Powered
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* Upload Section */}
// // // // //       <div className="container mx-auto px-4 py-12">
// // // // //         <Card className="bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 text-white border-0 shadow-xl hover:scale-105 transition-transform duration-300">
// // // // //           <CardHeader className="pb-6">
// // // // //             <CardTitle className="text-2xl flex items-center gap-3">
// // // // //               <Users className="w-6 h-6 text-white" />
// // // // //               Upload Class Photo
// // // // //             </CardTitle>
// // // // //             <p className="text-gray-200 text-base leading-relaxed">
// // // // //               Upload a clear class photo. AI will detect and identify students automatically.
// // // // //             </p>
// // // // //           </CardHeader>
// // // // //           <CardContent className="space-y-6">
// // // // //             <input type="file" accept="image/*" onChange={handleFileChange} className="w-full rounded-lg p-2 text-black" />
// // // // //             {file && (
// // // // //               <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white shadow-lg">
// // // // //                 {isProcessing ? 'Processing...' : 'Upload & Detect'}
// // // // //               </Button>
// // // // //             )}

// // // // //             <div className="flex flex-wrap gap-4 mt-4">
// // // // //               <Button onClick={downloadAttendanceTemplate} variant="outline" className="gap-2 hover-lift border-white/30 hover:border-white hover:bg-white/10">
// // // // //                 <Download className="w-4 h-4" />
// // // // //                 Download Student Template
// // // // //               </Button>
// // // // //               {detectedNames.length > 0 && (
// // // // //                 <Button onClick={handleExportExcel} className="gap-2 bg-gradient-to-r from-yellow-400 via-red-400 to-pink-500 hover:from-yellow-300 hover:to-pink-400 text-white shadow-lg">
// // // // //                   <FileSpreadsheet className="w-4 h-4" />
// // // // //                   Export to Excel
// // // // //                 </Button>
// // // // //               )}
// // // // //             </div>
// // // // //           </CardContent>
// // // // //         </Card>

// // // // //         {/* Detected Faces */}
// // // // //         {detectedNames.length > 0 && imageUrl && (
// // // // //           <Card className="mt-12 bg-gray-800/80 text-white border-0 shadow-lg hover:scale-105 transition-transform duration-300">
// // // // //             <CardHeader>
// // // // //               <CardTitle className="text-2xl">Detected Faces ({detectedNames.length})</CardTitle>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //               <div className="grid md:grid-cols-4 gap-6">
// // // // //                 {detectedNames.map((name, idx) => (
// // // // //                   <div key={idx} className="p-4 bg-white/10 rounded-xl border border-white/20 text-center hover:scale-105 transition-transform duration-300">
// // // // //                     <p className="text-white font-semibold">{name}</p>
// // // // //                   </div>
// // // // //                 ))}
// // // // //               </div>
// // // // //             </CardContent>
// // // // //           </Card>
// // // // //         )}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Index;






// // // // import React, { useState } from 'react';
// // // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // // import { Button } from '@/components/ui/button';
// // // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // // import { toast } from 'sonner';
// // // // //import { excelExport, downloadAttendanceTemplate } from '@/utils/excelExport';
// // // // import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';


// // // // const Index = () => {
// // // //   const [isProcessing, setIsProcessing] = useState(false);
// // // //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// // // //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// // // //   const [file, setFile] = useState<File | null>(null);

// // // //   // Handle file selection
// // // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // //     if (e.target.files && e.target.files.length > 0) {
// // // //       const selectedFile = e.target.files[0];
// // // //       setFile(selectedFile);
// // // //       setImageUrl(URL.createObjectURL(selectedFile));
// // // //     }
// // // //   };

// // // //   // Upload to Flask API
// // // //   const handleUpload = async () => {
// // // //     if (!file) return toast.error('Please select an image first');

// // // //     const formData = new FormData();
// // // //     formData.append('file', file);

// // // //     try {
// // // //       setIsProcessing(true);
// // // //       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// // // //       const response = await fetch('http://localhost:5000/upload', {
// // // //         method: 'POST',
// // // //         body: formData,
// // // //       });

// // // //       if (!response.ok) throw new Error('Upload failed');

// // // //       const data = await response.json();
// // // //       setDetectedNames(data.detected_faces || []);

// // // //       toast.success('Face detection completed!', {
// // // //         description: `Found ${data.detected_faces.length} students in the photo`,
// // // //       });
// // // //     } catch (error) {
// // // //       console.error(error);
// // // //       toast.error('Face detection failed', { description: 'Try a different image' });
// // // //     } finally {
// // // //       setIsProcessing(false);
// // // //     }
// // // //   };

// // // //   // Export detected names to Excel
// // // //   const handleExportExcel = () => {
// // // //     if (detectedNames.length === 0) return;
// // // //     try {
// // // //       // Example: simulate a student database
// // // //       const studentDatabase = detectedNames.map((name, index) => ({
// // // //         id: `STU${index + 1}`,
// // // //         name,
// // // //         rollNumber: `R${index + 1}`,
// // // //       }));

// // // //       generateAttendanceExcel(
// // // //         { faces: detectedNames.map((name, idx) => ({ studentId: `STU${idx + 1}`, confidence: 0.95 })) },
// // // //         studentDatabase
// // // //       );

// // // //       toast.success('Excel file downloaded!', { description: 'Attendance data exported successfully' });
// // // //     } catch (error) {
// // // //       console.error(error);
// // // //       toast.error('Failed to export Excel file');
// // // //     }
// // // //   };

// // // //   // Download template
// // // //   const handleDownloadTemplate = () => {
// // // //     try {
// // // //       downloadAttendanceTemplate();
// // // //       toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
// // // //     } catch (error) {
// // // //       console.error(error);
// // // //       toast.error('Failed to download template');
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-background">
// // // //       {/* Hero Section */}
// // // //       <div className="gradient-hero text-white relative">
// // // //         <div className="container mx-auto px-4 py-20 relative z-10">
// // // //           <div className="text-center max-w-5xl mx-auto">
// // // //             <div className="flex justify-center mb-8 animate-float">
// // // //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// // // //                 <Brain className="w-16 h-16" />
// // // //               </div>
// // // //             </div>
// // // //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// // // //               AI-Powered Attendance System
// // // //             </h1>
// // // //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// // // //               Revolutionize classroom attendance with advanced face detection technology. 
// // // //               Upload a class photo and instantly generate accurate attendance records with AI precision.
// // // //             </p>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Main Content */}
// // // //       <div className="container mx-auto px-4 py-16">
// // // //         <div className="max-w-6xl mx-auto space-y-12">
// // // //           {/* Upload Section */}
// // // //           <Card className="gradient-card border-0 hover-lift">
// // // //             <CardHeader className="pb-6">
// // // //               <CardTitle className="text-2xl flex items-center gap-3">
// // // //                 <div className="p-2 bg-primary/10 rounded-lg">
// // // //                   <Users className="w-6 h-6 text-primary" />
// // // //                 </div>
// // // //                 Upload Class Photo
// // // //               </CardTitle>
// // // //               <p className="text-muted-foreground text-base leading-relaxed">
// // // //                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
// // // //               </p>
// // // //             </CardHeader>
// // // //             <CardContent className="space-y-8">
// // // //               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
// // // //               {file && (
// // // //                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
// // // //                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
// // // //                 </Button>
// // // //               )}

// // // //               {/* Action Buttons */}
// // // //               <div className="flex flex-wrap gap-4 mt-4">
// // // //                 <Button
// // // //                   onClick={handleDownloadTemplate}
// // // //                   variant="outline"
// // // //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// // // //                 >
// // // //                   <Download className="w-4 h-4" />
// // // //                   Download Student Template
// // // //                 </Button>

// // // //                 {detectedNames.length > 0 && (
// // // //                   <Button
// // // //                     onClick={handleExportExcel}
// // // //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// // // //                   >
// // // //                     <FileSpreadsheet className="w-4 h-4" />
// // // //                     Export to Excel
// // // //                   </Button>
// // // //                 )}
// // // //               </div>
// // // //             </CardContent>
// // // //           </Card>

// // // //           {/* Detected Faces Section */}
// // // //           {detectedNames.length > 0 && imageUrl && (
// // // //             <Card className="mt-12 bg-gray-800/80 text-white border-0 shadow-lg hover:scale-105 transition-transform duration-300 relative overflow-hidden">
// // // //               <CardHeader>
// // // //                 <CardTitle className="text-2xl relative z-10">Detected Faces ({detectedNames.length})</CardTitle>
// // // //               </CardHeader>
// // // //               <CardContent className="relative z-10">
// // // //                 <div className="grid md:grid-cols-4 gap-6">
// // // //                   {detectedNames.map((name, idx) => (
// // // //                     <div
// // // //                       key={idx}
// // // //                       className="relative p-4 bg-white/10 rounded-xl border border-white/20 text-center hover:scale-105 transition-transform duration-300 shadow-glow animate-pulse"
// // // //                     >
// // // //                       {/* Sparkles */}
// // // //                       <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
// // // //                         {[...Array(5)].map((_, i) => (
// // // //                           <span
// // // //                             key={i}
// // // //                             className="absolute bg-white/60 rounded-full w-1.5 h-1.5 animate-float"
// // // //                             style={{
// // // //                               top: `${Math.random() * 100}%`,
// // // //                               left: `${Math.random() * 100}%`,
// // // //                               animationDelay: `${Math.random() * 1}s`,
// // // //                             }}
// // // //                           />
// // // //                         ))}
// // // //                       </div>
// // // //                       <p className="text-white font-semibold relative z-10">{name}</p>
// // // //                     </div>
// // // //                   ))}
// // // //                 </div>
// // // //               </CardContent>
// // // //             </Card>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Index;










// // // import React, { useState } from 'react';
// // // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // // import { Button } from '@/components/ui/button';
// // // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // // import { toast } from 'sonner';
// // // import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';
// // // import { FaceDetectionResult as ServiceFaceDetectionResult } from '@/services/faceDetectionService';


// // // interface DetectedFace {
// // //   id: string;
// // //   studentId: string;
// // //   confidence: number;
// // // }

// // // interface FaceDetectionResult {
// // //   faces: DetectedFace[];
// // // }

// // // const Index = () => {
// // //   const [isProcessing, setIsProcessing] = useState(false);
// // //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// // //   const [detectionResult, setDetectionResult] = useState<FaceDetectionResult>({ faces: [] });
// // //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// // //   const [file, setFile] = useState<File | null>(null);


// // //   // Handle file selection
// // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // //     if (e.target.files && e.target.files.length > 0) {
// // //       const selectedFile = e.target.files[0];
// // //       setFile(selectedFile);
// // //       setImageUrl(URL.createObjectURL(selectedFile));
// // //     }
// // //   };

// // //   // Upload to Flask API
// // //   const handleUpload = async () => {
// // //     if (!file) return toast.error('Please select an image first');

// // //     const formData = new FormData();
// // //     formData.append('file', file);

// // //     try {
// // //       setIsProcessing(true);
// // //       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// // //       const response = await fetch('http://localhost:5000/upload', {
// // //         method: 'POST',
// // //         body: formData,
// // //       });

// // //       if (!response.ok) throw new Error('Upload failed');

// // //       const data = await response.json();

// // //       // Save detected names
// // //       setDetectedNames(data.detected_faces.map((item: any) => item.name));

// // //       // Map API result to DetectedFace[]
// // //       const faces: DetectedFace[] = (data.detected_faces || []).map((item: any, idx: number) => ({
// // //         id: `face-${idx}`,
// // //         studentId: item.studentId,
// // //         confidence: item.confidence || 0.95, // default confidence if missing
// // //       }));

// // //       setDetectionResult({ faces });

// // //       toast.success('Face detection completed!', {
// // //         description: `Found ${faces.length} students in the photo`,
// // //       });
// // //     } catch (error) {
// // //       console.error(error);
// // //       toast.error('Face detection failed', { description: 'Try a different image' });
// // //     } finally {
// // //       setIsProcessing(false);
// // //     }
// // //   };

// // //   // Export detected names to Excel
// // //   const handleExportExcel = () => {
// // //     if (detectionResult.faces.length === 0) return;

// // //     try {
// // //       // Example: simulate a student database
// // //       const studentDatabase = detectedNames.map((name, index) => ({
// // //         id: `STU${index + 1}`,
// // //         name,
// // //         rollNumber: `R${index + 1}`,
// // //       }));

// // //       // ✅ Pass both arguments correctly
// // //       generateAttendanceExcel(detectionResult, studentDatabase);

// // //       toast.success('Excel file downloaded!', { description: 'Attendance data exported successfully' });
// // //     } catch (error) {
// // //       console.error(error);
// // //       toast.error('Failed to export Excel file');
// // //     }
// // //   };

// // //   // Download template
// // //   const handleDownloadTemplate = () => {
// // //     try {
// // //       downloadAttendanceTemplate();
// // //       toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
// // //     } catch (error) {
// // //       console.error(error);
// // //       toast.error('Failed to download template');
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-background">
// // //       {/* Hero Section */}
// // //       <div className="gradient-hero text-white relative">
// // //         <div className="container mx-auto px-4 py-20 relative z-10">
// // //           <div className="text-center max-w-5xl mx-auto">
// // //             <div className="flex justify-center mb-8 animate-float">
// // //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// // //                 <Brain className="w-16 h-16" />
// // //               </div>
// // //             </div>
// // //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// // //               AI-Powered Attendance System
// // //             </h1>
// // //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// // //               Revolutionize classroom attendance with advanced face detection technology. 
// // //               Upload a class photo and instantly generate accurate attendance records with AI precision.
// // //             </p>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* Main Content */}
// // //       <div className="container mx-auto px-4 py-16">
// // //         <div className="max-w-6xl mx-auto space-y-12">
// // //           {/* Upload Section */}
// // //           <Card className="gradient-card border-0 hover-lift">
// // //             <CardHeader className="pb-6">
// // //               <CardTitle className="text-2xl flex items-center gap-3">
// // //                 <div className="p-2 bg-primary/10 rounded-lg">
// // //                   <Users className="w-6 h-6 text-primary" />
// // //                 </div>
// // //                 Upload Class Photo
// // //               </CardTitle>
// // //               <p className="text-muted-foreground text-base leading-relaxed">
// // //                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
// // //               </p>
// // //             </CardHeader>
// // //             <CardContent className="space-y-8">
// // //               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
// // //               {file && (
// // //                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
// // //                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
// // //                 </Button>
// // //               )}

// // //               {/* Action Buttons */}
// // //               <div className="flex flex-wrap gap-4 mt-4">
// // //                 <Button
// // //                   onClick={handleDownloadTemplate}
// // //                   variant="outline"
// // //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// // //                 >
// // //                   <Download className="w-4 h-4" />
// // //                   Download Student Template
// // //                 </Button>

// // //                 {detectedNames.length > 0 && (
// // //                   <Button
// // //                     onClick={handleExportExcel}
// // //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// // //                   >
// // //                     <FileSpreadsheet className="w-4 h-4" />
// // //                     Export to Excel
// // //                   </Button>
// // //                 )}
// // //               </div>
// // //             </CardContent>
// // //           </Card>

// // //           {/* Detected Faces Section */}
// // //           {detectedNames.length > 0 && imageUrl && (
// // //             <Card className="mt-12 bg-gray-800/80 text-white border-0 shadow-lg hover:scale-105 transition-transform duration-300 relative overflow-hidden">
// // //               <CardHeader>
// // //                 <CardTitle className="text-2xl relative z-10">Detected Faces ({detectedNames.length})</CardTitle>
// // //               </CardHeader>
// // //               <CardContent className="relative z-10">
// // //                 <div className="grid md:grid-cols-4 gap-6">
// // //                   {detectedNames.map((name, idx) => (
// // //                     <div
// // //                       key={idx}
// // //                       className="relative p-4 bg-white/10 rounded-xl border border-white/20 text-center hover:scale-105 transition-transform duration-300 shadow-glow animate-pulse"
// // //                     >
// // //                       {/* Sparkles */}
// // //                       <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
// // //                         {[...Array(5)].map((_, i) => (
// // //                           <span
// // //                             key={i}
// // //                             className="absolute bg-white/60 rounded-full w-1.5 h-1.5 animate-float"
// // //                             style={{
// // //                               top: `${Math.random() * 100}%`,
// // //                               left: `${Math.random() * 100}%`,
// // //                               animationDelay: `${Math.random() * 1}s`,
// // //                             }}
// // //                           />
// // //                         ))}
// // //                       </div>
// // //                       <p className="text-white font-semibold relative z-10">{name}</p>
// // //                     </div>
// // //                   ))}
// // //                 </div>
// // //               </CardContent>
// // //             </Card>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Index;











// // import React, { useState } from 'react';
// // import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// // import { Button } from '@/components/ui/button';
// // import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// // import { toast } from 'sonner';
// // import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';
// // import { FaceDetectionResult } from '@/services/faceDetectionService';

// // const Index = () => {
// //   const [isProcessing, setIsProcessing] = useState(false);
// //   const [detectedNames, setDetectedNames] = useState<string[]>([]);
// //   const [imageUrl, setImageUrl] = useState<string | null>(null);
// //   const [file, setFile] = useState<File | null>(null);
// //   const [detectionResult, setDetectionResult] = useState<FaceDetectionResult | null>(null);

// //   // Handle file selection
// //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     if (e.target.files && e.target.files.length > 0) {
// //       const selectedFile = e.target.files[0];
// //       setFile(selectedFile);
// //       setImageUrl(URL.createObjectURL(selectedFile));
// //     }
// //   };

// //   const handleUpload = async () => {
// //   if (!file) return toast.error('Please select an image first');

// //   try {
// //     setIsProcessing(true);
// //     toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

// //     // Load image for detection
// //     const img = new Image();
// //     img.src = URL.createObjectURL(file);

// //     img.onload = async () => {
// //       // Detect faces using in-browser service
// //       const detectionResult = await faceDetectionService.detectFaces(img);

// //       console.log('Detected Faces:', detectionResult);

// //       // Extract names for UI display
// //       const names = detectionResult.faces.map(face => face.studentName || `Student`);
// //       setDetectedNames(names);

// //       // Save detectionResult to use for Excel export
// //       setDetectionResult(detectionResult);

// //       toast.success('Face detection completed!', {
// //         description: `Found ${detectionResult.faces.length} students in the photo`,
// //       });
// //     };
// //   } catch (error) {
// //     console.error(error);
// //     toast.error('Face detection failed', { description: 'Try a different image' });
// //   } finally {
// //     setIsProcessing(false);
// //   }
// // };


// //       // Update detected names for UI
// //       setDetectedNames(data.detected_faces.map((item: any) => item.name));

// //       // Construct the service-compatible FaceDetectionResult
// //       const faces = (data.detected_faces || []).map((item: any, idx: number) => ({
// //         id: `face-${idx}`,
// //         studentId: item.studentId,
// //         confidence: item.confidence || 0.95,
// //       }));

// //       setDetectionResult({
// //         faces,
// //         imageWidth: data.imageWidth || 0,
// //         imageHeight: data.imageHeight || 0,
// //         totalFaces: faces.length,
// //       });

// //       toast.success('Face detection completed!', {
// //         description: `Found ${faces.length} students in the photo`,
// //       });
// //     } catch (error) {
// //       console.error(error);
// //       toast.error('Face detection failed', { description: 'Try a different image' });
// //     } finally {
// //       setIsProcessing(false);
// //     }
// //   };

// //   // Export detected names to Excel
// //   const handleExportExcel = () => {
// //     if (!detectionResult || detectedNames.length === 0) return;

// //     try {
// //       // Simulated student database
// //       const studentDatabase = detectedNames.map((name, index) => ({
// //         id: `STU${index + 1}`,
// //         name,
// //         rollNumber: `R${index + 1}`,
// //       }));

// //       generateAttendanceExcel(detectionResult, studentDatabase);

// //       toast.success('Excel file downloaded!', { description: 'Attendance data exported successfully' });
// //     } catch (error) {
// //       console.error(error);
// //       toast.error('Failed to export Excel file');
// //     }
// //   };

// //   // Download template
// //   const handleDownloadTemplate = () => {
// //     try {
// //       downloadAttendanceTemplate();
// //       toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
// //     } catch (error) {
// //       console.error(error);
// //       toast.error('Failed to download template');
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-background">
// //       {/* Hero Section */}
// //       <div className="gradient-hero text-white relative">
// //         <div className="container mx-auto px-4 py-20 relative z-10">
// //           <div className="text-center max-w-5xl mx-auto">
// //             <div className="flex justify-center mb-8 animate-float">
// //               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
// //                 <Brain className="w-16 h-16" />
// //               </div>
// //             </div>
// //             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
// //               AI-Powered Attendance System
// //             </h1>
// //             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
// //               Revolutionize classroom attendance with advanced face detection technology. 
// //               Upload a class photo and instantly generate accurate attendance records with AI precision.
// //             </p>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Main Content */}
// //       <div className="container mx-auto px-4 py-16">
// //         <div className="max-w-6xl mx-auto space-y-12">
// //           {/* Upload Section */}
// //           <Card className="gradient-card border-0 hover-lift">
// //             <CardHeader className="pb-6">
// //               <CardTitle className="text-2xl flex items-center gap-3">
// //                 <div className="p-2 bg-primary/10 rounded-lg">
// //                   <Users className="w-6 h-6 text-primary" />
// //                 </div>
// //                 Upload Class Photo
// //               </CardTitle>
// //               <p className="text-muted-foreground text-base leading-relaxed">
// //                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
// //               </p>
// //             </CardHeader>
// //             <CardContent className="space-y-8">
// //               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
// //               {file && (
// //                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
// //                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
// //                 </Button>
// //               )}

// //               {/* Action Buttons */}
// //               <div className="flex flex-wrap gap-4 mt-4">
// //                 <Button
// //                   onClick={handleDownloadTemplate}
// //                   variant="outline"
// //                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
// //                 >
// //                   <Download className="w-4 h-4" />
// //                   Download Student Template
// //                 </Button>

// //                 {detectedNames.length > 0 && (
// //                   <Button
// //                     onClick={handleExportExcel}
// //                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
// //                   >
// //                     <FileSpreadsheet className="w-4 h-4" />
// //                     Export to Excel
// //                   </Button>
// //                 )}
// //               </div>
// //             </CardContent>
// //           </Card>

// //           {/* Detected Faces Section */}
// //           {detectedNames.length > 0 && imageUrl && (
// //             <Card className="mt-12 bg-gray-800/80 text-white border-0 shadow-lg hover:scale-105 transition-transform duration-300 relative overflow-hidden">
// //               <CardHeader>
// //                 <CardTitle className="text-2xl relative z-10">Detected Faces ({detectedNames.length})</CardTitle>
// //               </CardHeader>
// //               <CardContent className="relative z-10">
// //                 <div className="grid md:grid-cols-4 gap-6">
// //                   {detectedNames.map((name, idx) => (
// //                     <div
// //                       key={idx}
// //                       className="relative p-4 bg-white/10 rounded-xl border border-white/20 text-center hover:scale-105 transition-transform duration-300 shadow-glow animate-pulse"
// //                     >
// //                       {/* Sparkles */}
// //                       <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
// //                         {[...Array(5)].map((_, i) => (
// //                           <span
// //                             key={i}
// //                             className="absolute bg-white/60 rounded-full w-1.5 h-1.5 animate-float"
// //                             style={{
// //                               top: `${Math.random() * 100}%`,
// //                               left: `${Math.random() * 100}%`,
// //                               animationDelay: `${Math.random() * 1}s`,
// //                             }}
// //                           />
// //                         ))}
// //                       </div>
// //                       <p className="text-white font-semibold relative z-10">{name}</p>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </CardContent>
// //             </Card>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Index;




// import React, { useState } from 'react';
// import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
// import { toast } from 'sonner';
// import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';
// import { faceDetectionService, FaceDetectionResult } from '@/services/faceDetectionService';

// const Index = () => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [detectedNames, setDetectedNames] = useState<string[]>([]);
//   const [imageUrl, setImageUrl] = useState<string | null>(null);
//   const [file, setFile] = useState<File | null>(null);
//   const [detectionResult, setDetectionResult] = useState<FaceDetectionResult | null>(null);

//   // Handle file selection
//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       const selectedFile = e.target.files[0];
//       setFile(selectedFile);
//       setImageUrl(URL.createObjectURL(selectedFile));
//       setDetectedNames([]);
//       setDetectionResult(null);
//     }
//   };

//   // Handle image upload & face detection
//   const handleUpload = async () => {
//     if (!file) return toast.error('Please select an image first');

//     try {
//       setIsProcessing(true);
//       toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

//       const img = new Image();
//       img.src = URL.createObjectURL(file);

//       img.onload = async () => {
//         // Detect faces using in-browser service
//         const result = await faceDetectionService.detectFaces(img);

//         // Extract student names
//         const names = result.faces.map(face => face.studentName || `Student`);
//         setDetectedNames(names);

//         // Save detection result for Excel export
//         setDetectionResult(result);

//         toast.success('Face detection completed!', {
//           description: `Found ${result.faces.length} students in the photo`,
//         });
//       };
//     } catch (error) {
//       console.error(error);
//       toast.error('Face detection failed', { description: 'Try a different image' });
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   // Export detected names to Excel
//   const handleExportExcel = () => {
//   if (!detectionResult || detectionResult.faces.length === 0) return;

//   try {
//     // Construct student database from detected faces
//     const studentDatabase = detectionResult.faces.map((face, idx) => ({
//       id: face.studentId || `STU${idx + 1}`,
//       name: face.studentName || `Student ${idx + 1}`,
//       rollNumber: `R${idx + 1}`,
//     }));

//     generateAttendanceExcel(detectionResult, studentDatabase);

//     toast.success('Excel file downloaded!', { description: 'Attendance data exported successfully' });
//   } catch (error) {
//     console.error(error);
//     toast.error('Failed to export Excel file');
//   }
// };

//   // Download template
//   const handleDownloadTemplate = () => {
//     try {
//       downloadAttendanceTemplate();
//       toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to download template');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <div className="gradient-hero text-white relative">
//         <div className="container mx-auto px-4 py-20 relative z-10">
//           <div className="text-center max-w-5xl mx-auto">
//             <div className="flex justify-center mb-8 animate-float">
//               <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
//                 <Brain className="w-16 h-16" />
//               </div>
//             </div>
//             <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
//               AI-Powered Attendance System
//             </h1>
//             <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
//               Revolutionize classroom attendance with advanced face detection technology. 
//               Upload a class photo and instantly generate accurate attendance records with AI precision.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="max-w-6xl mx-auto space-y-12">
//           {/* Upload Section */}
//           <Card className="gradient-card border-0 hover-lift">
//             <CardHeader className="pb-6">
//               <CardTitle className="text-2xl flex items-center gap-3">
//                 <div className="p-2 bg-primary/10 rounded-lg">
//                   <Users className="w-6 h-6 text-primary" />
//                 </div>
//                 Upload Class Photo
//               </CardTitle>
//               <p className="text-muted-foreground text-base leading-relaxed">
//                 Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
//               </p>
//             </CardHeader>
//             <CardContent className="space-y-8">
//               <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
//               {file && (
//                 <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
//                   {isProcessing ? 'Processing...' : 'Upload & Detect'}
//                 </Button>
//               )}

//               {/* Action Buttons */}
//               <div className="flex flex-wrap gap-4 mt-4">
//                 <Button
//                   onClick={handleDownloadTemplate}
//                   variant="outline"
//                   className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
//                 >
//                   <Download className="w-4 h-4" />
//                   Download Student Template
//                 </Button>

//                 {detectedNames.length > 0 && (
//                   <Button
//                     onClick={handleExportExcel}
//                     className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
//                   >
//                     <FileSpreadsheet className="w-4 h-4" />
//                     Export to Excel
//                   </Button>
//                 )}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Detected Faces Section */}
//          {detectionResult && imageUrl && (
//   <Card className="mt-12 bg-gray-900/80 text-white border-0 shadow-lg relative overflow-hidden">
//     <CardHeader>
//       <CardTitle className="text-2xl relative z-10">
//         Detected Faces ({detectionResult.totalFaces})
//       </CardTitle>
//     </CardHeader>
//     <CardContent className="relative z-10">
//       <div className="relative w-full" style={{ paddingTop: `${(detectionResult.imageHeight / detectionResult.imageWidth) * 100}%` }}>
//         {/* Image as background */}
//         <img
//           src={imageUrl}
//           alt="Uploaded"
//           className="absolute top-0 left-0 w-full h-full object-contain"
//         />

//         {/* Bounding boxes */}
//         {detectionResult.faces.map((face, idx) => {
//           const left = (face.box.xmin / detectionResult.imageWidth) * 100;
//           const top = (face.box.ymin / detectionResult.imageHeight) * 100;
//           const width = ((face.box.xmax - face.box.xmin) / detectionResult.imageWidth) * 100;
//           const height = ((face.box.ymax - face.box.ymin) / detectionResult.imageHeight) * 100;

//           return (
//             <div
//               key={idx}
//               className="absolute border-2 border-primary rounded-lg bg-primary/20 flex flex-col items-center justify-center text-white text-xs font-semibold"
//               style={{
//                 left: `${left}%`,
//                 top: `${top}%`,
//                 width: `${width}%`,
//                 height: `${height}%`,
//                 pointerEvents: 'none',
//               }}
//             >
//               <span>{face.studentName}</span>
//               <span className="text-[10px]">{Math.round(face.confidence * 100)}%</span>
//             </div>
//           );
//         })}
//       </div>
//     </CardContent>
//   </Card>
// )}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Index;





import React, { useState } from 'react';
import { Download, Users, Brain, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { generateAttendanceExcel, downloadAttendanceTemplate } from '@/utils/excelExport';
import { FaceDetectionResult } from '@/services/faceDetectionService';
import { faceDetectionService } from '@/services/faceDetectionService';
import { FaceDetectionResults } from '@/components/FaceDetectionResults';

const Index = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [detectionResult, setDetectionResult] = useState<FaceDetectionResult | null>(null);

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setImageUrl(URL.createObjectURL(selectedFile));
      setDetectionResult(null); // reset previous result
    }
  };

  // Upload and detect faces
  const handleUpload = async () => {
    if (!file) return toast.error('Please select an image first');

    try {
      setIsProcessing(true);
      toast.info('Processing image...', { description: 'AI is detecting faces in your photo' });

      // Load image
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = async () => {
        const result = await faceDetectionService.detectFaces(img);
        setDetectionResult(result);
        toast.success('Face detection completed!', {
          description: `Found ${result.faces.length} students in the photo`,
        });
      };
    } catch (error) {
      console.error(error);
      toast.error('Face detection failed', { description: 'Try a different image' });
    } finally {
      setIsProcessing(false);
    }
  };

  // Export Excel
  const handleExportExcel = () => {
    if (!detectionResult || detectionResult.faces.length === 0) return;

    try {
      const studentDatabase = detectionResult.faces.map((face, index) => ({
        id: face.studentId || `STU${index + 1}`,
        name: face.studentName || `Student ${index + 1}`,
        rollNumber: `R${index + 1}`,
      }));

      generateAttendanceExcel(detectionResult, studentDatabase);
      toast.success('Excel file downloaded!', { description: 'Attendance data exported successfully' });
    } catch (error) {
      console.error(error);
      toast.error('Failed to export Excel file');
    }
  };

  // Download template
  const handleDownloadTemplate = () => {
    try {
      downloadAttendanceTemplate();
      toast.success('Template downloaded!', { description: 'Use it to manage your student database' });
    } catch (error) {
      console.error(error);
      toast.error('Failed to download template');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="gradient-hero text-white relative">
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <div className="flex justify-center mb-8 animate-float">
              <div className="p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-glow">
                <Brain className="w-16 h-16" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in bg-gradient-to-r from-white via-white to-white/90 bg-clip-text">
              AI-Powered Attendance System
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-white/95 leading-relaxed animate-slide-up max-w-3xl mx-auto">
              Revolutionize classroom attendance with advanced face detection technology. Upload a class photo and instantly generate accurate attendance records with AI precision.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Upload Section */}
          <Card className="gradient-card border-0 hover-lift">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                Upload Class Photo
              </CardTitle>
              <p className="text-muted-foreground text-base leading-relaxed">
                Upload a clear photo of your class. Our advanced AI will automatically detect and identify all visible students with high precision.
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              <input type="file" accept="image/*" onChange={handleFileChange} className="w-full" />
              {file && (
                <Button onClick={handleUpload} disabled={isProcessing} className="w-full mt-4">
                  {isProcessing ? 'Processing...' : 'Upload & Detect'}
                </Button>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 mt-4">
                <Button
                  onClick={handleDownloadTemplate}
                  variant="outline"
                  className="gap-2 hover-lift border-primary/30 hover:border-primary hover:bg-primary/5"
                >
                  <Download className="w-4 h-4" />
                  Download Student Template
                </Button>

                {detectionResult && detectionResult.faces.length > 0 && (
                  <Button
                    onClick={handleExportExcel}
                    className="gap-2 hover-lift bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-glow"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Export to Excel
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Face Detection Results */}
          {detectionResult && imageUrl && (
            <FaceDetectionResults result={detectionResult} imageUrl={imageUrl} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
