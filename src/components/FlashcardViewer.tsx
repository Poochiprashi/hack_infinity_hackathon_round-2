import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, RotateCcw, Edit2, Tag, Shuffle, BookOpen, Sparkles } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion, AnimatePresence } from 'motion/react';

export function FlashcardViewer() {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('all');

  const flashcards = [
    {
      id: 1,
      topic: 'Quantum Mechanics',
      question: 'What is the Heisenberg Uncertainty Principle?',
      answer: 'The Heisenberg Uncertainty Principle states that it is impossible to simultaneously know the exact position and momentum of a particle. Mathematically expressed as: Δx·Δp ≥ ℏ/2',
      difficulty: 'Medium',
      tags: ['Fundamental Concepts', 'Wave Mechanics'],
    },
    {
      id: 2,
      topic: 'Quantum Mechanics',
      question: 'Define Wave-Particle Duality',
      answer: 'Wave-particle duality is the concept that every particle or quantum entity exhibits both wave and particle properties. This fundamental principle was demonstrated by the double-slit experiment.',
      difficulty: 'Easy',
      tags: ['Fundamental Concepts', 'Quantum Properties'],
    },
    {
      id: 3,
      topic: 'Organic Chemistry',
      question: 'What is an SN2 reaction mechanism?',
      answer: 'SN2 (Substitution Nucleophilic Bimolecular) is a one-step reaction where the nucleophile attacks the substrate from the backside, causing inversion of configuration. Rate depends on both nucleophile and substrate concentration.',
      difficulty: 'Hard',
      tags: ['Reaction Mechanisms', 'Nucleophilic Substitution'],
    },
    {
      id: 4,
      topic: 'Data Structures',
      question: 'What is the time complexity of searching in a Binary Search Tree?',
      answer: 'Average case: O(log n) for balanced BST. Worst case: O(n) when the tree becomes skewed (degenerates to a linked list). Best case: O(1) when the root is the target.',
      difficulty: 'Medium',
      tags: ['Trees', 'Time Complexity', 'Search Algorithms'],
    },
    {
      id: 5,
      topic: 'Data Structures',
      question: 'Explain the difference between Stack and Queue',
      answer: 'Stack follows LIFO (Last In First Out) - elements are added and removed from the same end. Queue follows FIFO (First In First Out) - elements are added at rear and removed from front.',
      difficulty: 'Easy',
      tags: ['Linear Data Structures', 'ADT'],
    },
  ];

  const topics = ['all', ...new Set(flashcards.map(card => card.topic))];
  
  const filteredCards = selectedTopic === 'all' 
    ? flashcards 
    : flashcards.filter(card => card.topic === selectedTopic);

  const card = filteredCards[currentCard];

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev + 1) % filteredCards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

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

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-br from-fuchsia-50 via-pink-50 to-purple-50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-fuchsia-600" />
                  <CardTitle className="bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                    Flashcard Studio 🎴
                  </CardTitle>
                </div>
                <CardDescription>Swipe, flip, and master your concepts!</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select value={selectedTopic} onValueChange={(value) => {
                  setSelectedTopic(value);
                  setCurrentCard(0);
                  setIsFlipped(false);
                }}>
                  <SelectTrigger className="w-[200px] border-fuchsia-200">
                    <SelectValue placeholder="Filter by topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {topics.map((topic) => (
                      <SelectItem key={topic} value={topic}>
                        {topic === 'all' ? '📚 All Topics' : topic}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {/* Flashcard */}
            <div className="relative" style={{ perspective: '1000px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCard}
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <motion.div
                    className="relative w-full"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring" }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Front */}
                    <div 
                      className={`${isFlipped ? 'invisible' : 'visible'} absolute inset-0`}
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="bg-gradient-to-br from-fuchsia-500 via-pink-500 to-purple-600 rounded-3xl p-8 text-white shadow-2xl min-h-[320px] flex flex-col justify-between relative overflow-hidden">
                        <motion.div
                          className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                          transition={{ duration: 10, repeat: Infinity }}
                        />
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 mb-4">
                            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                              <Sparkles className="w-3 h-3 mr-1" />
                              Question
                            </Badge>
                            <Badge className={getDifficultyColor(card.difficulty)}>
                              {card.difficulty}
                            </Badge>
                          </div>
                          <p className="text-2xl text-white leading-relaxed">{card.question}</p>
                        </div>
                        <motion.div 
                          className="flex items-center justify-center gap-2 relative z-10"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <RotateCcw className="w-5 h-5 text-white/80" />
                          <p className="text-sm text-white/80">Tap to reveal answer</p>
                        </motion.div>
                      </div>
                    </div>

                    {/* Back */}
                    <div 
                      className={`${isFlipped ? 'visible' : 'invisible'}`}
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-3xl p-8 text-white shadow-2xl min-h-[320px] flex flex-col justify-between relative overflow-hidden">
                        <motion.div
                          className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
                          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
                          transition={{ duration: 10, repeat: Infinity }}
                        />
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 mb-4">
                            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                              ✨ Answer
                            </Badge>
                          </div>
                          <p className="text-lg text-white leading-relaxed">{card.answer}</p>
                        </div>
                        <motion.div 
                          className="flex items-center justify-center gap-2 relative z-10"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <RotateCcw className="w-5 h-5 text-white/80" />
                          <p className="text-sm text-white/80">Tap to see question</p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Card Info */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">
                    Card {currentCard + 1} of {filteredCards.length}
                  </span>
                  <div className="h-1 w-24 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-fuchsia-500 to-pink-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentCard + 1) / filteredCards.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
                <Badge variant="outline" className="bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200">
                  {card.topic}
                </Badge>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {card.tags.map((tag, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-100 to-fuchsia-100 text-purple-700 border-0">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-fuchsia-100">
              <Button onClick={prevCard} variant="outline" className="border-fuchsia-200 hover:bg-fuchsia-50">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              <div className="flex items-center gap-2">
                <Button onClick={() => setIsFlipped(!isFlipped)} variant="outline" size="icon" className="border-fuchsia-200 hover:bg-fuchsia-50">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-fuchsia-200 hover:bg-fuchsia-50">
                  <Shuffle className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-fuchsia-200 hover:bg-fuchsia-50">
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>

              <Button onClick={nextCard} className="bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white border-0 hover:from-fuchsia-700 hover:to-pink-700">
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-2xl bg-gradient-to-br from-fuchsia-50 to-pink-50 border border-fuchsia-100"
              >
                <p className="text-gray-900">{filteredCards.length}</p>
                <p className="text-sm text-gray-600">Total Cards</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100"
              >
                <p className="text-gray-900">{filteredCards.filter(c => c.difficulty === 'Easy').length}</p>
                <p className="text-sm text-gray-600">Easy</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-2xl bg-gradient-to-br from-red-50 to-pink-50 border border-red-100"
              >
                <p className="text-gray-900">{filteredCards.filter(c => c.difficulty === 'Hard').length}</p>
                <p className="text-sm text-gray-600">Hard</p>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
