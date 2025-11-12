import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { BookOpen, CreditCard, Brain, Calendar, MessageCircle, Upload, TrendingUp, Target, Flame, Sparkles, Zap, Trophy, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    { label: 'Study Streak', value: '7 days', icon: Flame, color: 'text-orange-600', bg: 'bg-gradient-to-br from-orange-50 to-red-50', gradient: 'from-orange-500 to-red-500' },
    { label: 'Topics Mastered', value: '12/20', icon: Target, color: 'text-green-600', bg: 'bg-gradient-to-br from-green-50 to-emerald-50', gradient: 'from-green-500 to-emerald-500' },
    { label: 'Quiz Accuracy', value: '84%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-gradient-to-br from-blue-50 to-cyan-50', gradient: 'from-blue-500 to-cyan-500' },
    { label: 'Flashcards', value: '156', icon: CreditCard, color: 'text-purple-600', bg: 'bg-gradient-to-br from-purple-50 to-fuchsia-50', gradient: 'from-purple-500 to-fuchsia-500' },
  ];

  const agents = [
    {
      id: 'reader',
      name: 'Reader Agent',
      description: 'Extract and structure your study materials',
      icon: BookOpen,
      status: 'active',
      action: () => onNavigate('upload'),
      stats: '3 documents processed',
      gradient: 'from-blue-500 to-cyan-500',
      emoji: '📚',
    },
    {
      id: 'flashcard',
      name: 'Flashcard Agent',
      description: 'Auto-generate topic flashcards',
      icon: CreditCard,
      status: 'active',
      action: () => onNavigate('flashcards'),
      stats: '156 cards created',
      gradient: 'from-fuchsia-500 to-pink-500',
      emoji: '🎴',
    },
    {
      id: 'quiz',
      name: 'Quiz Agent',
      description: 'Adaptive quizzes based on performance',
      icon: Brain,
      status: 'active',
      action: () => onNavigate('quiz'),
      stats: '23 quizzes completed',
      gradient: 'from-orange-500 to-red-500',
      emoji: '🧠',
    },
    {
      id: 'planner',
      name: 'Planner Agent',
      description: 'Smart revision scheduling',
      icon: Calendar,
      status: 'active',
      action: () => onNavigate('planner'),
      stats: '5 topics due today',
      gradient: 'from-green-500 to-emerald-500',
      emoji: '📅',
    },
    {
      id: 'chat',
      name: 'Chat Agent',
      description: 'Ask doubts from your materials',
      icon: MessageCircle,
      status: 'active',
      action: () => onNavigate('chat'),
      stats: '47 doubts resolved',
      gradient: 'from-indigo-500 to-blue-500',
      emoji: '💬',
    },
  ];

  const recentActivity = [
    { topic: 'Quantum Mechanics', type: 'Quiz', score: 85, time: '2 hours ago' },
    { topic: 'Organic Chemistry', type: 'Flashcards', score: 92, time: '5 hours ago' },
    { topic: 'Data Structures', type: 'Quiz', score: 78, time: '1 day ago' },
  ];

  const upcomingRevisions = [
    { topic: 'Thermodynamics', difficulty: 'Medium', dueIn: 'Today, 4:00 PM', progress: 65 },
    { topic: 'Linear Algebra', difficulty: 'Hard', dueIn: 'Tomorrow, 10:00 AM', progress: 45 },
    { topic: 'Computer Networks', difficulty: 'Easy', dueIn: 'Tomorrow, 3:00 PM', progress: 80 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-fuchsia-600 to-purple-600 rounded-3xl p-8 text-white shadow-2xl"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <span className="text-sm text-violet-100">Good to see you!</span>
          </div>
          <h2 className="text-white mb-2">Welcome back, Student! 👋</h2>
          <p className="text-violet-100 mb-6 max-w-2xl">
            You're doing amazing! Keep up the great work. Your AI study agents are ready to help you ace your exams.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => onNavigate('quiz')} className="bg-white text-violet-600 hover:bg-violet-50">
              <Zap className="w-4 h-4 mr-2" />
              Start Quick Quiz
            </Button>
            <Button onClick={() => onNavigate('upload')} variant="outline" className="border-white/30 text-white hover:bg-white/10">
              <Upload className="w-4 h-4 mr-2" />
              Upload Materials
            </Button>
          </div>
        </div>
        <motion.div
          className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <CardContent className={`p-6 ${stat.bg} relative`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-gray-900">{stat.value}</p>
                  </div>
                  <motion.div
                    className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-2xl shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <stat.icon className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* AI Agents Grid */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-gray-900">Your AI Study Agents</h2>
          <Badge className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-0">
            <Sparkles className="w-3 h-3 mr-1" />
            All Active
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="cursor-pointer"
              onClick={agent.action}
            >
              <Card className="h-full border-2 border-violet-100 hover:border-violet-300 transition-all duration-300 overflow-hidden group bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <motion.div
                      className={`bg-gradient-to-br ${agent.gradient} p-3 rounded-2xl shadow-lg relative`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <agent.icon className="w-5 h-5 text-white relative z-10" />
                      <motion.div
                        className="absolute inset-0 bg-white rounded-2xl"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1, opacity: 0.2 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{agent.emoji}</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    </div>
                  </div>
                  <CardTitle className="group-hover:text-violet-600 transition-colors">{agent.name}</CardTitle>
                  <CardDescription>{agent.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${agent.gradient}`}
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">{agent.stats}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-br from-violet-50 to-fuchsia-50">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-violet-600" />
              <CardTitle>Recent Activity</CardTitle>
            </div>
            <CardDescription>Your latest study sessions</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-br from-gray-50 to-violet-50 rounded-xl hover:shadow-md transition-shadow border border-violet-100"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      activity.score >= 90 ? 'bg-gradient-to-br from-green-500 to-emerald-500' :
                      activity.score >= 80 ? 'bg-gradient-to-br from-blue-500 to-cyan-500' :
                      'bg-gradient-to-br from-orange-500 to-red-500'
                    }`}>
                      <span className="text-white">{activity.score >= 90 ? '🎉' : activity.score >= 80 ? '😊' : '💪'}</span>
                    </div>
                    <div>
                      <p className="text-gray-900">{activity.topic}</p>
                      <p className="text-sm text-gray-500">{activity.type} • {activity.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`${
                      activity.score >= 90 ? 'text-green-600' :
                      activity.score >= 80 ? 'text-blue-600' :
                      'text-orange-600'
                    }`}>{activity.score}%</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Revisions */}
        <Card className="border-0 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              <CardTitle>Upcoming Revisions</CardTitle>
            </div>
            <CardDescription>Topics scheduled for review</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3">
              {upcomingRevisions.map((revision, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="space-y-2 p-4 rounded-xl bg-gradient-to-br from-white to-green-50 border border-green-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-900">{revision.topic}</p>
                      <p className="text-sm text-gray-500">⏰ {revision.dueIn}</p>
                    </div>
                    <Badge className={
                      revision.difficulty === 'Hard' ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white border-0' :
                      revision.difficulty === 'Medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0' :
                      'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0'
                    }>
                      {revision.difficulty}
                    </Badge>
                  </div>
                  <div className="relative">
                    <Progress value={revision.progress} className="h-2" />
                    <span className="text-xs text-gray-500 mt-1 block">{revision.progress}% complete</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-gradient-to-br from-violet-600 via-fuchsia-600 to-purple-600 text-white border-0 shadow-2xl overflow-hidden">
          <CardContent className="p-8 relative">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Trophy className="w-8 h-8 text-yellow-300" />
                </div>
                <div>
                  <h3 className="text-white mb-2">Ready to level up? 🚀</h3>
                  <p className="text-violet-100">Upload new materials or continue your learning journey</p>
                </div>
              </div>
              <Button onClick={() => onNavigate('upload')} className="bg-white text-violet-600 hover:bg-violet-50 shadow-lg">
                <Upload className="w-4 h-4 mr-2" />
                Upload Materials
              </Button>
            </div>
            <motion.div
              className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
