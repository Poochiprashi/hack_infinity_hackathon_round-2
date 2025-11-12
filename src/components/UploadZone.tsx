import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Upload, FileText, Image, CheckCircle2, Loader2, FileImage, Sparkles, Zap, CloudUpload } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { motion, AnimatePresence } from 'motion/react';

export function UploadZone() {
  const [processing, setProcessing] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [progress, setProgress] = useState(0);

  const handleFileUpload = () => {
    setProcessing(true);
    setUploadComplete(false);
    setProgress(0);

    // Simulate processing stages
    const stages = [
      { name: 'Uploading document... 📤', duration: 1000 },
      { name: 'Reader Agent: Extracting text... 📖', duration: 1500 },
      { name: 'Reader Agent: Segmenting topics... 🔍', duration: 1500 },
      { name: 'Flashcard Agent: Generating flashcards... 🎴', duration: 1800 },
      { name: 'Quiz Agent: Creating quiz questions... 🧠', duration: 1800 },
      { name: 'Planner Agent: Updating revision schedule... 📅', duration: 1000 },
    ];

    let currentStage = 0;
    const totalDuration = stages.reduce((sum, stage) => sum + stage.duration, 0);
    let elapsed = 0;

    const processStage = () => {
      if (currentStage < stages.length) {
        setProcessingStage(stages[currentStage].name);
        
        setTimeout(() => {
          elapsed += stages[currentStage].duration;
          setProgress((elapsed / totalDuration) * 100);
          currentStage++;
          processStage();
        }, stages[currentStage].duration);
      } else {
        setProcessing(false);
        setUploadComplete(true);
      }
    };

    processStage();
  };

  const documents = [
    { name: 'Quantum_Mechanics_Ch3.pdf', type: 'PDF', pages: 24, topics: 5, status: 'processed', date: '2 days ago', color: 'from-blue-500 to-cyan-500' },
    { name: 'OrganicChem_Notes.pdf', type: 'PDF', pages: 18, topics: 4, status: 'processed', date: '3 days ago', color: 'from-purple-500 to-fuchsia-500' },
    { name: 'DataStructures_Slides.pdf', type: 'PDF', pages: 45, topics: 8, status: 'processed', date: '1 week ago', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
            <div className="flex items-center gap-2 mb-2">
              <CloudUpload className="w-6 h-6 text-blue-600" />
              <CardTitle className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Upload Materials 📚
              </CardTitle>
            </div>
            <CardDescription>Let our Reader Agent extract and organize your study content!</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {/* Upload Area */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="border-3 border-dashed border-blue-300 rounded-3xl p-12 text-center bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all cursor-pointer group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5"
                  animate={{
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <motion.div 
                    className="bg-gradient-to-br from-blue-600 to-cyan-600 p-6 rounded-3xl shadow-lg"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Upload className="w-10 h-10 text-white" />
                  </motion.div>
                  <div>
                    <p className="text-gray-900 mb-2">Drop your study materials here or click to browse</p>
                    <p className="text-sm text-gray-600">PDFs, images, handwritten notes - we support it all!</p>
                  </div>
                  <Button 
                    onClick={handleFileUpload} 
                    disabled={processing}
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-0 shadow-lg hover:shadow-xl"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing Magic...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Select Files to Upload
                        <Sparkles className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Processing Status */}
            <AnimatePresence>
              {processing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Alert className="bg-gradient-to-r from-blue-600 to-cyan-600 border-0 text-white shadow-xl">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-5 h-5 text-white" />
                    </motion.div>
                    <AlertDescription>
                      <div className="space-y-3">
                        <p className="text-white">{processingStage}</p>
                        <div className="bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                          <motion.div
                            className="h-full bg-white/80"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Upload Complete */}
            <AnimatePresence>
              {uploadComplete && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Alert className="bg-gradient-to-r from-green-600 to-emerald-600 border-0 text-white shadow-xl">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    <AlertDescription className="text-white">
                      🎉 Document processed successfully! Generated 12 flashcards, 8 quiz questions, and updated your revision plan.
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Supported Formats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: FileText, label: 'PDF Documents', desc: 'Text & scanned', gradient: 'from-red-500 to-pink-500' },
                { icon: FileImage, label: 'Slides & Presentations', desc: 'PPT, PPTX', gradient: 'from-blue-500 to-indigo-500' },
                { icon: Image, label: 'Handwritten Notes', desc: 'JPG, PNG', gradient: 'from-green-500 to-emerald-500' },
              ].map((format, idx) => (
                <motion.div
                  key={format.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-3 p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-blue-100 hover:shadow-md transition-all"
                >
                  <div className={`bg-gradient-to-br ${format.gradient} p-3 rounded-xl shadow-md`}>
                    <format.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">{format.label}</p>
                    <p className="text-xs text-gray-500">{format.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Processed Documents */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-purple-50 to-fuchsia-50">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              <CardTitle>Processed Documents</CardTitle>
            </div>
            <CardDescription>Your study materials analyzed by AI agents</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {documents.map((doc, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center justify-between p-5 bg-gradient-to-br from-white to-purple-50 rounded-2xl border border-purple-100 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className={`bg-gradient-to-br ${doc.color} p-3 rounded-xl shadow-md`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <FileText className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <p className="text-gray-900">{doc.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm text-gray-500">
                          📄 {doc.pages} pages • 🎯 {doc.topics} topics • ⏰ {doc.date}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Processed
                  </Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
