import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  Brain,
  Calendar,
  Sparkles,
  Trophy,
  Zap,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

export function PerformanceAnalytics() {
  const weeklyProgress = [
    { day: "Mon", score: 75, time: 45 },
    { day: "Tue", score: 82, time: 60 },
    { day: "Wed", score: 78, time: 50 },
    { day: "Thu", score: 88, time: 70 },
    { day: "Fri", score: 85, time: 55 },
    { day: "Sat", score: 92, time: 80 },
    { day: "Sun", score: 89, time: 65 },
  ];

  const topicPerformance = [
    {
      topic: "Quantum\nMechanics",
      score: 88,
      quizzes: 8,
      improvement: 12,
    },
    {
      topic: "Data\nStructures",
      score: 92,
      quizzes: 12,
      improvement: 8,
    },
    {
      topic: "Organic\nChemistry",
      score: 76,
      quizzes: 6,
      improvement: -3,
    },
    {
      topic: "Linear\nAlgebra",
      score: 84,
      quizzes: 7,
      improvement: 15,
    },
    {
      topic: "Thermo-\ndynamics",
      score: 79,
      quizzes: 5,
      improvement: 5,
    },
  ];

  const difficultyDistribution = [
    { name: "Easy", value: 45, color: "#10b981" },
    { name: "Medium", value: 35, color: "#f59e0b" },
    { name: "Hard", value: 20, color: "#ef4444" },
  ];

  const strengthsWeaknesses = {
    strengths: [
      { area: "Data Structures", score: 92, emoji: "💻" },
      { area: "Quantum Mechanics", score: 88, emoji: "⚛️" },
      { area: "Linear Algebra", score: 84, emoji: "📐" },
    ],
    weaknesses: [
      { area: "Organic Chemistry", score: 76, emoji: "⚗️" },
      { area: "Thermodynamics", score: 79, emoji: "🔥" },
      { area: "Computer Networks", score: 81, emoji: "🌐" },
    ],
  };

  const stats = [
    {
      label: "Overall Average",
      value: "84%",
      change: "+5%",
      trend: "up",
      icon: Target,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      label: "Study Streak",
      value: "7 days",
      change: "Active",
      trend: "up",
      icon: Calendar,
      gradient: "from-orange-500 to-red-500",
    },
    {
      label: "Total Study Time",
      value: "425 min",
      change: "+18%",
      trend: "up",
      icon: Brain,
      gradient: "from-purple-500 to-fuchsia-500",
    },
    {
      label: "Topics Mastered",
      value: "12/20",
      change: "+3",
      trend: "up",
      icon: Award,
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 rounded-3xl p-8 text-white shadow-2xl"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Trophy className="w-8 h-8 text-yellow-300" />
            </motion.div>
            <div>
              <h2 className="text-white">
                Your Performance Stats
              </h2>
              <p className="text-violet-100">
                Keep crushing it! 🚀
              </p>
            </div>
          </div>
        </div>
        <motion.div
          className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </motion.div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="border-0 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              <CardContent
                className={`p-6 bg-gradient-to-br ${stat.gradient} text-white relative`}
              >
                <motion.div
                  className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <stat.icon className="w-8 h-8 text-white/80" />
                  <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                    {stat.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    )}
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-sm text-white/80 mb-1">
                  {stat.label}
                </p>
                <p className="text-white">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm p-1 rounded-2xl shadow-lg border border-violet-100">
          <TabsTrigger
            value="overview"
            className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="topics"
            className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
          >
            Topics
          </TabsTrigger>
          <TabsTrigger
            value="insights"
            className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-600 data-[state=active]:to-purple-600 data-[state=active]:text-white"
          >
            Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Weekly Progress Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <CardTitle>Weekly Performance 📊</CardTitle>
                </div>
                <CardDescription>
                  Your quiz scores and study time over the past
                  week
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyProgress}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e0e7ff"
                    />
                    <XAxis dataKey="day" stroke="#6366f1" />
                    <YAxis stroke="#6366f1" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor:
                          "rgba(255, 255, 255, 0.9)",
                        border: "2px solid #6366f1",
                        borderRadius: "12px",
                        backdropFilter: "blur(10px)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="url(#colorScore)"
                      strokeWidth={3}
                      name="Quiz Score %"
                      dot={{ fill: "#6366f1", r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="time"
                      stroke="url(#colorTime)"
                      strokeWidth={3}
                      name="Study Time (min)"
                      dot={{ fill: "#10b981", r: 6 }}
                    />
                    <defs>
                      <linearGradient
                        id="colorScore"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop
                          offset="100%"
                          stopColor="#a855f7"
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorTime"
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="#10b981" />
                        <stop
                          offset="100%"
                          stopColor="#06b6d4"
                        />
                      </linearGradient>
                    </defs>
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Difficulty Distribution */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-br from-purple-50 to-fuchsia-50">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-600" />
                    <CardTitle>
                      Question Difficulty 🎯
                    </CardTitle>
                  </div>
                  <CardDescription>
                    Breakdown of attempted questions
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <ResponsiveContainer
                    width="100%"
                    height={250}
                  >
                    <PieChart>
                      <Pie
                        data={difficultyDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) =>
                          `${entry.name}: ${entry.value}%`
                        }
                        outerRadius={90}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {difficultyDistribution.map(
                          (entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.color}
                            />
                          ),
                        )}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            "rgba(255, 255, 255, 0.9)",
                          border: "2px solid #a855f7",
                          borderRadius: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            {/* Study Patterns */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-orange-600" />
                    <CardTitle>Study Patterns 🧠</CardTitle>
                  </div>
                  <CardDescription>
                    Your learning habits analyzed
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-3">
                    {[
                      {
                        label: "Peak Performance Time",
                        value: "2 PM - 5 PM",
                        icon: "⏰",
                      },
                      {
                        label: "Avg. Session Duration",
                        value: "58 minutes",
                        icon: "⌛",
                      },
                      {
                        label: "Preferred Difficulty",
                        value: "Medium",
                        icon: "🎯",
                      },
                      {
                        label: "Completion Rate",
                        value: "94%",
                        icon: "✅",
                      },
                    ].map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl"
                      >
                        <span className="text-sm text-gray-700 flex items-center gap-2">
                          <span>{item.icon}</span>
                          {item.label}
                        </span>
                        <span className="text-gray-900">
                          {item.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-orange-100">
                    <p className="text-sm text-gray-900 mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Most Active Days
                    </p>
                    <div className="flex gap-2">
                      {[
                        "Mon",
                        "Tue",
                        "Wed",
                        "Thu",
                        "Fri",
                        "Sat",
                        "Sun",
                      ].map((day, idx) => (
                        <motion.div
                          key={day}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={{ scale: 1.1, y: -5 }}
                          className={`flex-1 h-16 rounded-xl flex items-end justify-center pb-2 transition-all ${
                            idx === 5 || idx === 3
                              ? "bg-gradient-to-t from-violet-600 to-purple-600 text-white shadow-lg"
                              : "bg-gradient-to-t from-gray-100 to-gray-200 text-gray-600"
                          }`}
                        >
                          <span className="text-xs">{day}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        <TabsContent value="topics" className="space-y-6">
          {/* Topic Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-green-600" />
                  <CardTitle>Performance by Topic 📚</CardTitle>
                </div>
                <CardDescription>
                  Your scores across different subjects
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={topicPerformance}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#d1fae5"
                    />
                    <XAxis
                      dataKey="topic"
                      angle={0}
                      textAnchor="middle"
                      height={60}
                      stroke="#059669"
                    />
                    <YAxis stroke="#059669" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor:
                          "rgba(255, 255, 255, 0.9)",
                        border: "2px solid #10b981",
                        borderRadius: "12px",
                      }}
                    />
                    <Bar
                      dataKey="score"
                      fill="url(#colorBar)"
                      name="Average Score %"
                      radius={[12, 12, 0, 0]}
                    />
                    <defs>
                      <linearGradient
                        id="colorBar"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#10b981" />
                        <stop
                          offset="100%"
                          stopColor="#06b6d4"
                        />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Detailed Topic Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-br from-indigo-50 to-blue-50">
                <CardTitle>Topic Details 📊</CardTitle>
                <CardDescription>
                  Detailed breakdown with improvement trends
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {topicPerformance.map((topic, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="p-5 bg-gradient-to-br from-white to-indigo-50 rounded-2xl border-2 border-indigo-100 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-gray-900">
                            {topic.topic.replace("\n", " ")}
                          </p>
                          <p className="text-sm text-gray-500">
                            🎯 {topic.quizzes} quizzes completed
                          </p>
                        </div>
                        <div className="text-right flex items-center gap-2">
                          <div>
                            <p className="text-gray-900">
                              {topic.score}%
                            </p>
                            <Badge
                              className={
                                topic.improvement >= 0
                                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0"
                                  : "bg-gradient-to-r from-red-500 to-pink-500 text-white border-0"
                              }
                            >
                              {topic.improvement >= 0
                                ? "↗"
                                : "↘"}{" "}
                              {Math.abs(topic.improvement)}%
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-indigo-500 to-blue-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${topic.score}%` }}
                          transition={{
                            delay: idx * 0.1 + 0.3,
                            duration: 0.8,
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strengths */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-green-600" />
                    <CardTitle>Your Strengths 💪</CardTitle>
                  </div>
                  <CardDescription>
                    Topics where you excel!
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {strengthsWeaknesses.strengths.map(
                      (item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="space-y-2 p-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-gray-900 flex items-center gap-2">
                              <span className="text-2xl">
                                {item.emoji}
                              </span>
                              {item.area}
                            </span>
                            <span className="text-green-600">
                              {item.score}%
                            </span>
                          </div>
                          <div className="h-2 bg-white rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                              initial={{ width: 0 }}
                              animate={{
                                width: `${item.score}%`,
                              }}
                              transition={{
                                delay: idx * 0.1 + 0.3,
                                duration: 0.8,
                              }}
                            />
                          </div>
                        </motion.div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Areas for Improvement */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-gradient-to-br from-orange-50 to-red-50">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-600" />
                    <CardTitle>
                      Growth Opportunities 🎯
                    </CardTitle>
                  </div>
                  <CardDescription>
                    Topics to focus on next
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {strengthsWeaknesses.weaknesses.map(
                      (item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="space-y-2 p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-gray-900 flex items-center gap-2">
                              <span className="text-2xl">
                                {item.emoji}
                              </span>
                              {item.area}
                            </span>
                            <span className="text-orange-600">
                              {item.score}%
                            </span>
                          </div>
                          <div className="h-2 bg-white rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                              initial={{ width: 0 }}
                              animate={{
                                width: `${item.score}%`,
                              }}
                              transition={{
                                delay: idx * 0.1 + 0.3,
                                duration: 0.8,
                              }}
                            />
                          </div>
                        </motion.div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* AI Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white border-0 shadow-2xl overflow-hidden">
              <CardContent className="p-8 relative">
                <motion.div
                  className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                      }}
                    >
                      <Sparkles className="w-7 h-7 text-yellow-300" />
                    </motion.div>
                    <div>
                      <CardTitle className="text-white mb-1">
                        AI-Powered Recommendations 🤖
                      </CardTitle>
                      <CardDescription className="text-indigo-100">
                        Personalized insights to boost your
                        performance
                      </CardDescription>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        icon: Brain,
                        title: "Focus on Organic Chemistry",
                        desc: "Your score in this topic is below average. Spend 30 more minutes this week on reaction mechanisms.",
                      },
                      {
                        icon: TrendingUp,
                        title:
                          "Increase Hard Difficulty Questions",
                        desc: "You're performing well! Try more challenging problems to accelerate your learning journey.",
                      },
                      {
                        icon: Calendar,
                        title: "Schedule Weekend Catch-up",
                        desc: "Revise topics from 2 weeks ago for better long-term retention and memory consolidation.",
                      },
                    ].map((item, idx) => (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ scale: 1.02, x: 5 }}
                        className="flex items-start gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all"
                      >
                        <div className="bg-white/20 p-3 rounded-xl">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-white mb-1">
                            {item.title}
                          </p>
                          <p className="text-sm text-indigo-100">
                            {item.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}