import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dashboard } from './components/Dashboard';
import { UploadZone } from './components/UploadZone';
import { FlashcardViewer } from './components/FlashcardViewer';
import { QuizInterface } from './components/QuizInterface';
import { RevisionPlanner } from './components/RevisionPlanner';
import { ChatInterface } from './components/ChatInterface';
import { PerformanceAnalytics } from './components/PerformanceAnalytics';
import { BookOpen, Upload, CreditCard, Brain, Calendar, MessageCircle, BarChart3, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-violet-300/30 to-fuchsia-300/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-300/30 to-cyan-300/30 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <header className="relative bg-white/80 backdrop-blur-xl border-b border-violet-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-violet-600 via-fuchsia-600 to-purple-600 p-3 rounded-2xl shadow-lg">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                </motion.div>
              </div>
              <div>
                <h1 className="text-gray-900 bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">StudyBuddy AI</h1>
                <p className="text-sm text-gray-500">Your Smart Study Companion ✨</p>
              </div>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-200">
                <motion.div 
                  className="w-2 h-2 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">5 AI Agents Ready</span>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <TabsList className="inline-flex w-auto gap-2 bg-white/80 backdrop-blur-xl p-2 rounded-2xl shadow-lg border border-violet-100">
              {[
                { value: 'dashboard', icon: BarChart3, label: 'Dashboard', gradient: 'from-violet-600 to-purple-600' },
                { value: 'upload', icon: Upload, label: 'Upload', gradient: 'from-blue-600 to-cyan-600' },
                { value: 'flashcards', icon: CreditCard, label: 'Flashcards', gradient: 'from-fuchsia-600 to-pink-600' },
                { value: 'quiz', icon: Brain, label: 'Quiz', gradient: 'from-orange-600 to-red-600' },
                { value: 'planner', icon: Calendar, label: 'Planner', gradient: 'from-green-600 to-emerald-600' },
                { value: 'chat', icon: MessageCircle, label: 'Chat', gradient: 'from-indigo-600 to-blue-600' },
                { value: 'analytics', icon: BarChart3, label: 'Stats', gradient: 'from-purple-600 to-violet-600' },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:text-white rounded-xl px-4 py-2 transition-all"
                  style={{
                    backgroundImage: activeTab === tab.value ? `linear-gradient(to bottom right, var(--tw-gradient-stops))` : undefined,
                  }}
                >
                  <tab.icon className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.value && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute inset-0 bg-gradient-to-br ${tab.gradient} rounded-xl -z-10`}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </motion.div>

          <TabsContent value="dashboard" className="space-y-6">
            <Dashboard onNavigate={setActiveTab} />
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <UploadZone />
          </TabsContent>

          <TabsContent value="flashcards" className="space-y-6">
            <FlashcardViewer />
          </TabsContent>

          <TabsContent value="quiz" className="space-y-6">
            <QuizInterface />
          </TabsContent>

          <TabsContent value="planner" className="space-y-6">
            <RevisionPlanner />
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <ChatInterface />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <PerformanceAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
