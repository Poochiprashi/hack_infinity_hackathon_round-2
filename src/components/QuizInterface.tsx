import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { CheckCircle2, XCircle, TrendingUp, Brain, Sparkles, Trophy, Zap, Target, ChevronRight } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';
import { motion, AnimatePresence } from 'motion/react';

export function QuizInterface() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

  const quizzes = {
    easy: [
      {
        topic: 'Data Structures',
        question: 'Which data structure follows LIFO (Last In First Out) principle?',
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correct: 1,
        explanation: 'Stack follows LIFO principle where the last element added is the first one to be removed.',
      },
      {
        topic: 'Quantum Mechanics',
        question: 'What does "quantum" mean in quantum mechanics?',
        options: ['Large amount', 'Discrete packet of energy', 'Continuous wave', 'Random event'],
        correct: 1,
        explanation: 'Quantum refers to discrete, indivisible packets of energy.',
      },
    ],
    medium: [
      {
        topic: 'Data Structures',
        question: 'What is the average time complexity of insertion in a hash table?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        correct: 2,
        explanation: 'Hash tables provide O(1) average case insertion due to direct addressing via hash function.',
      },
      {
        topic: 'Quantum Mechanics',
        question: 'The Schrödinger equation is primarily used to determine what?',
        options: ['Particle position', 'Wave function', 'Energy levels only', 'Particle mass'],
        correct: 1,
        explanation: 'The Schrödinger equation describes how the wave function of a quantum system evolves over time.',
      },
    ],
    hard: [
      {
        topic: 'Organic Chemistry',
        question: 'In an SN1 reaction, what is the rate-determining step?',
        options: ['Nucleophilic attack', 'Formation of carbocation', 'Proton transfer', 'Leaving group departure and carbocation formation'],
        correct: 3,
        explanation: 'In SN1, the rate-determining step is the formation of the carbocation intermediate through leaving group departure.',
      },
      {
        topic: 'Data Structures',
        question: 'Which self-balancing BST guarantees O(log n) for all operations?',
        options: ['Binary Search Tree', 'AVL Tree', 'Complete Binary Tree', 'Heap'],
        correct: 1,
        explanation: 'AVL trees maintain strict balance (height difference ≤ 1) ensuring O(log n) for search, insert, and delete.',
      },
    ],
  };

  const questions = quizzes[difficulty];
  const totalQuestions = questions.length;

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setShowResult(false);
  };

  const handleAnswer = () => {
    const isCorrect = parseInt(selectedAnswer) === questions[currentQuestion].correct;
    setAnswers([...answers, isCorrect]);
    if (isCorrect) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const nextQuestion = () => {
    setSelectedAnswer('');
    setShowResult(false);
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setQuizStarted(false);
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'from-green-600 to-emerald-600';
    if (percentage >= 60) return 'from-yellow-600 to-orange-600';
    return 'from-red-600 to-pink-600';
  };

  if (!quizStarted) {
    const scorePercentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    const showResults = answers.length > 0;

    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-6 h-6 text-orange-600" />
                <CardTitle className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Quiz Arena 🧠
                </CardTitle>
              </div>
              <CardDescription>Challenge yourself with AI-powered adaptive quizzes!</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Alert className={`bg-gradient-to-br ${getScoreColor(scorePercentage)} text-white border-0 shadow-xl`}>
                    <Trophy className="w-5 h-5 text-white" />
                    <AlertDescription>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-white">Quiz Completed! 🎉</p>
                          <p className="text-white">
                            Score: {score}/{totalQuestions} ({scorePercentage}%)
                          </p>
                        </div>
                        <div className="bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                          <motion.div
                            className="h-full bg-white/80"
                            initial={{ width: 0 }}
                            animate={{ width: `${scorePercentage}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                        <p className="text-sm text-white/90">
                          {scorePercentage >= 80 
                            ? '🎉 Excellent! You\'re crushing it! Moving you to harder questions.' 
                            : scorePercentage >= 60 
                            ? '👍 Good job! You\'re on the right track. Keep practicing!' 
                            : '💪 Don\'t give up! Review the material and try again - you got this!'}
                        </p>
                      </div>
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5 text-orange-600" />
                    <Label className="text-gray-900">Choose Your Challenge Level</Label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { level: 'easy', label: 'Easy', emoji: '😊', desc: 'Foundational concepts', gradient: 'from-green-500 to-emerald-500' },
                      { level: 'medium', label: 'Medium', emoji: '🤔', desc: 'Application & analysis', gradient: 'from-yellow-500 to-orange-500' },
                      { level: 'hard', label: 'Hard', emoji: '🔥', desc: 'Advanced problems', gradient: 'from-red-500 to-pink-500' },
                    ].map((item) => (
                      <motion.div
                        key={item.level}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          variant="outline"
                          onClick={() => setDifficulty(item.level as typeof difficulty)}
                          className={`w-full h-auto py-6 flex-col gap-2 border-2 transition-all ${
                            difficulty === item.level
                              ? `bg-gradient-to-br ${item.gradient} text-white border-0 shadow-lg`
                              : 'border-gray-200 hover:border-orange-300'
                          }`}
                        >
                          <span className="text-3xl">{item.emoji}</span>
                          <span className={difficulty === item.level ? 'text-white' : ''}>{item.label}</span>
                          <span className={`text-xs ${difficulty === item.level ? 'text-white/80' : 'text-gray-500'}`}>
                            {item.desc}
                          </span>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button onClick={startQuiz} size="lg" className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white border-0 shadow-lg hover:shadow-xl py-6">
                    <Zap className="w-5 h-5 mr-2" />
                    Start {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Quiz
                    <Sparkles className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </div>

              {/* Recent Quiz Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-orange-100">
                {[
                  { label: 'Quizzes Taken', value: '23', gradient: 'from-blue-500 to-cyan-500' },
                  { label: 'Average Score', value: '84%', gradient: 'from-purple-500 to-fuchsia-500' },
                  { label: 'Topics Covered', value: '15', gradient: 'from-green-500 to-emerald-500' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`text-center p-6 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}
                  >
                    <p className="text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-white/80">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
            <div className="flex items-center justify-between mb-3">
              <Badge className={
                difficulty === 'easy' ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0' :
                difficulty === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0' :
                'bg-gradient-to-r from-red-500 to-pink-500 text-white border-0'
              }>
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Mode
              </Badge>
              <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-200">
                {question.topic}
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-orange-600" />
              <div className="flex-1">
                <CardTitle>Question {currentQuestion + 1} of {totalQuestions}</CardTitle>
                <CardDescription className="mt-1">Think carefully before answering!</CardDescription>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-3 bg-white/50 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl border-2 border-orange-100"
            >
              <p className="text-gray-900 text-lg leading-relaxed">{question.question}</p>
            </motion.div>

            <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} disabled={showResult}>
              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  const isCorrect = idx === question.correct;
                  const isSelected = parseInt(selectedAnswer) === idx;
                  
                  let className = 'relative flex items-center space-x-4 p-5 border-2 rounded-2xl cursor-pointer transition-all duration-300';
                  
                  if (showResult) {
                    if (isCorrect) {
                      className += ' bg-gradient-to-r from-green-50 to-emerald-50 border-green-500 shadow-lg';
                    } else if (isSelected && !isCorrect) {
                      className += ' bg-gradient-to-r from-red-50 to-pink-50 border-red-500 shadow-lg';
                    } else {
                      className += ' border-gray-200 opacity-50';
                    }
                  } else {
                    className += isSelected 
                      ? ' border-orange-500 bg-gradient-to-r from-orange-50 to-red-50 shadow-md' 
                      : ' border-gray-200 hover:border-orange-300 hover:bg-orange-50/50';
                  }

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={!showResult ? { scale: 1.02 } : {}}
                      className={className}
                    >
                      <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                      <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer text-gray-900">
                        {option}
                      </Label>
                      <AnimatePresence>
                        {showResult && isCorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          >
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          </motion.div>
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                          >
                            <XCircle className="w-6 h-6 text-red-600" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </RadioGroup>

            <AnimatePresence>
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Alert className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    <AlertDescription>
                      <p className="text-blue-900 mb-2">💡 Explanation</p>
                      <p className="text-sm text-blue-700">{question.explanation}</p>
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between pt-6 border-t border-orange-100">
              <Button variant="outline" onClick={() => setQuizStarted(false)} className="border-orange-200 hover:bg-orange-50">
                Exit Quiz
              </Button>
              {!showResult ? (
                <Button 
                  onClick={handleAnswer} 
                  disabled={!selectedAnswer}
                  className="bg-gradient-to-r from-orange-600 to-red-600 text-white border-0 disabled:opacity-50"
                >
                  Submit Answer
                  <CheckCircle2 className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={nextQuestion}
                  className="bg-gradient-to-r from-orange-600 to-red-600 text-white border-0"
                >
                  {currentQuestion + 1 < totalQuestions ? 'Next Question' : 'Finish Quiz'}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
