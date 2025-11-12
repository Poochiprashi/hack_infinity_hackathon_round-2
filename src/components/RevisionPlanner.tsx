import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Calendar } from './ui/calendar';
import { Button } from './ui/button';
import { Calendar as CalendarIcon, Clock, AlertCircle, CheckCircle2, TrendingUp, Sparkles, Trophy, Zap } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export function RevisionPlanner() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const schedule = [
    {
      topic: 'Thermodynamics',
      subject: 'Physics',
      dueTime: 'Today, 4:00 PM',
      duration: '45 min',
      difficulty: 'Medium',
      progress: 65,
      priority: 'high',
      status: 'pending',
      emoji: '🔥',
    },
    {
      topic: 'Linear Algebra',
      subject: 'Mathematics',
      dueTime: 'Tomorrow, 10:00 AM',
      duration: '60 min',
      difficulty: 'Hard',
      progress: 45,
      priority: 'high',
      status: 'pending',
      emoji: '📐',
    },
    {
      topic: 'Computer Networks',
      subject: 'CS',
      dueTime: 'Tomorrow, 3:00 PM',
      duration: '30 min',
      difficulty: 'Easy',
      progress: 80,
      priority: 'medium',
      status: 'pending',
      emoji: '🌐',
    },
    {
      topic: 'Quantum Mechanics Ch3',
      subject: 'Physics',
      dueTime: 'Nov 14, 2:00 PM',
      duration: '50 min',
      difficulty: 'Hard',
      progress: 30,
      priority: 'medium',
      status: 'pending',
      emoji: '⚛️',
    },
    {
      topic: 'Organic Chemistry',
      subject: 'Chemistry',
      dueTime: 'Nov 15, 11:00 AM',
      duration: '40 min',
      difficulty: 'Medium',
      progress: 55,
      priority: 'low',
      status: 'pending',
      emoji: '⚗️',
    },
  ];

  const completedTopics = [
    { topic: 'Data Structures - Trees', score: 92, date: 'Nov 11', emoji: '💻' },
    { topic: 'Wave Mechanics', score: 88, date: 'Nov 10', emoji: '🌊' },
    { topic: 'Reaction Mechanisms', score: 95, date: 'Nov 9', emoji: '🧪' },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0';
      case 'Medium':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0';
      case 'Hard':
        return 'bg-gradient-to-r from-red-500 to-pink-500 text-white border-0';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityGradient = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'from-red-50 to-pink-50';
      case 'medium':
        return 'from-yellow-50 to-orange-50';
      default:
        return 'from-blue-50 to-cyan-50';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return { icon: AlertCircle, color: 'text-red-600' };
      case 'medium':
        return { icon: Clock, color: 'text-yellow-600' };
      default:
        return { icon: TrendingUp, color: 'text-blue-600' };
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card className="lg:col-span-1 border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-green-600" />
                <CardTitle>Revision Calendar 📅</CardTitle>
              </div>
              <CardDescription>Your personalized study schedule</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-xl border-2 border-green-100"
              />
              <div className="mt-6 space-y-3">
                <p className="text-sm text-gray-700 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-green-600" />
                  Priority Levels:
                </p>
                {[
                  { color: 'bg-red-500', label: 'High Priority', icon: '🔴' },
                  { color: 'bg-yellow-500', label: 'Medium Priority', icon: '🟡' },
                  { color: 'bg-blue-500', label: 'Low Priority', icon: '🔵' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className={`w-4 h-4 ${item.color} rounded-full shadow-md`} />
                    <span className="text-gray-600">{item.icon} {item.label}</span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Scheduled Revisions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-br from-violet-50 to-purple-50">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-violet-600" />
                <CardTitle>Upcoming Revisions</CardTitle>
              </div>
              <CardDescription>AI-generated schedule based on your performance</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {schedule.map((item, idx) => {
                  const PriorityIcon = getPriorityIcon(item.priority).icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className={`border-2 rounded-2xl p-5 bg-gradient-to-br ${getPriorityGradient(item.priority)} hover:shadow-lg transition-all cursor-pointer ${
                        item.priority === 'high' ? 'border-red-200' :
                        item.priority === 'medium' ? 'border-yellow-200' :
                        'border-blue-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl">{item.emoji}</span>
                            <div className="flex items-center gap-2">
                              <PriorityIcon className={`w-4 h-4 ${getPriorityIcon(item.priority).color}`} />
                              <h3 className="text-gray-900">{item.topic}</h3>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-1 bg-white/60 px-3 py-1 rounded-full">
                              <CalendarIcon className="w-3 h-3" />
                              {item.dueTime}
                            </div>
                            <div className="flex items-center gap-1 bg-white/60 px-3 py-1 rounded-full">
                              <Clock className="w-3 h-3" />
                              {item.duration}
                            </div>
                            <Badge variant="outline" className="bg-white/60">
                              {item.subject}
                            </Badge>
                          </div>
                        </div>
                        <Badge className={getDifficultyColor(item.difficulty)}>
                          {item.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">Progress</span>
                          <span className="text-gray-900">{item.progress}%</span>
                        </div>
                        <div className="h-2 bg-white/60 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-violet-500 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${item.progress}%` }}
                            transition={{ delay: idx * 0.1 + 0.3, duration: 0.8 }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-4">
                        <Button size="sm" className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 hover:from-violet-700 hover:to-purple-700">
                          <Zap className="w-3 h-3 mr-2" />
                          Start Revision
                        </Button>
                        <Button size="sm" variant="outline" className="border-violet-200 hover:bg-violet-50">
                          Reschedule
                        </Button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Completed Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-green-600" />
              <CardTitle>Recently Completed 🎉</CardTitle>
            </div>
            <CardDescription>Topics you've successfully mastered!</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {completedTopics.map((topic, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-5 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{topic.emoji}</span>
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0">
                      {topic.score}%
                    </Badge>
                  </div>
                  <p className="text-gray-900 mb-2">{topic.topic}</p>
                  <p className="text-sm text-gray-500">✨ Completed {topic.date}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Smart Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-gradient-to-br from-purple-600 via-violet-600 to-fuchsia-600 text-white border-0 shadow-2xl overflow-hidden">
          <CardContent className="p-8 relative">
            <motion.div
              className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <div className="flex items-start gap-4 relative z-10">
              <motion.div
                className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="w-7 h-7 text-yellow-300" />
              </motion.div>
              <div>
                <h3 className="text-white mb-3">AI Study Recommendations 🤖</h3>
                <ul className="space-y-2 text-purple-100">
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-300 mt-1">✨</span>
                    <span>Focus more on Hard difficulty topics - they need your attention!</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-300 mt-1">🎯</span>
                    <span>Your best study time is between 2 PM - 5 PM based on performance</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-300 mt-1">⚡</span>
                    <span>Review Thermodynamics before tomorrow's deadline to boost retention</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
