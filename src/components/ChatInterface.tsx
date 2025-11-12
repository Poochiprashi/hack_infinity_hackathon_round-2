import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Send, Bot, User, BookOpen, FileText, Sparkles, MessageCircle, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hey there! 👋 I'm your AI study assistant. I've read all your uploaded materials and I'm here to help! Ask me anything about your study topics!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sampleQuestions = [
    "Explain the Heisenberg Uncertainty Principle 🔬",
    "What's the difference between SN1 and SN2 reactions? ⚗️",
    "How does a Binary Search Tree work? 💻",
    "Summarize Chapter 3 of Quantum Mechanics 📖",
  ];

  const mockResponses: Record<string, { answer: string; sources: string[] }> = {
    "explain the heisenberg uncertainty principle": {
      answer: "The Heisenberg Uncertainty Principle is a fundamental concept in quantum mechanics that states it's impossible to simultaneously know both the exact position and momentum of a particle with perfect precision.\n\nMathematically, it's expressed as Δx·Δp ≥ ℏ/2, where:\n• Δx is the uncertainty in position\n• Δp is the uncertainty in momentum\n• ℏ is the reduced Planck constant\n\nThis principle arises from the wave-particle duality of matter and has profound implications for our understanding of the quantum world! 🌌",
      sources: ["Quantum_Mechanics_Ch3.pdf - Page 12", "Quantum_Mechanics_Ch3.pdf - Page 15"],
    },
    "what is the difference between sn1 and sn2 reactions": {
      answer: "Great question! SN1 and SN2 are two different mechanisms of nucleophilic substitution:\n\n**SN1 (Substitution Nucleophilic Unimolecular):**\n• Two-step mechanism with carbocation intermediate\n• Rate depends only on substrate concentration\n• Results in racemization (mixture of stereoisomers)\n• Favored by tertiary substrates\n\n**SN2 (Substitution Nucleophilic Bimolecular):**\n• One-step mechanism with backside attack\n• Rate depends on both nucleophile and substrate\n• Results in inversion of configuration\n• Favored by primary substrates\n\nThe choice between mechanisms depends on substrate structure, solvent, and nucleophile strength. Hope this helps! ⚗️",
      sources: ["OrganicChem_Notes.pdf - Page 7", "OrganicChem_Notes.pdf - Page 9"],
    },
    "how does a binary search tree work": {
      answer: "A Binary Search Tree (BST) is a hierarchical data structure where each node has at most two children. The key property is that for any node:\n• All values in the left subtree are smaller\n• All values in the right subtree are larger\n\n**Operations:**\n• **Search:** Start at root, go left if target is smaller, right if larger. O(log n) average case.\n• **Insert:** Follow search path to find position, add as leaf node.\n• **Delete:** Three cases - leaf node, one child, or two children (replace with in-order successor/predecessor).\n\nBSTs provide efficient searching, insertion, and deletion when balanced, but can degrade to O(n) if unbalanced! 💻",
      sources: ["DataStructures_Slides.pdf - Page 15", "DataStructures_Slides.pdf - Page 18"],
    },
    "default": {
      answer: "I can help answer questions based on your uploaded study materials including Quantum Mechanics, Organic Chemistry, and Data Structures. Please ask a specific question or choose from the suggested questions below! 📚",
      sources: [],
    },
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const normalizedInput = input.toLowerCase().trim();
      const response = mockResponses[normalizedInput] || mockResponses.default;

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.answer,
        sources: response.sources,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="h-[700px] flex flex-col border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 border-b border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MessageCircle className="w-6 h-6 text-indigo-600" />
              </motion.div>
              <CardTitle className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Study Chat 💬
              </CardTitle>
            </div>
            <CardDescription>Ask me anything about your study materials - I've got the answers!</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <ScrollArea className="flex-1 px-6">
              <div className="space-y-4 py-6">
                <AnimatePresence>
                  {messages.map((message, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <motion.div
                          className="bg-gradient-to-br from-indigo-600 to-blue-600 p-2 rounded-2xl h-10 w-10 flex items-center justify-center flex-shrink-0 shadow-lg"
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 4, repeat: Infinity }}
                        >
                          <Bot className="w-5 h-5 text-white" />
                        </motion.div>
                      )}
                      <div className={`max-w-[75%] space-y-2 ${message.role === 'user' ? 'order-first' : ''}`}>
                        <motion.div
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          className={`p-4 rounded-2xl shadow-md ${
                            message.role === 'user' 
                              ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white ml-auto rounded-br-md' 
                              : 'bg-gradient-to-br from-gray-50 to-indigo-50 text-gray-900 border border-indigo-100 rounded-bl-md'
                          }`}
                        >
                          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                        </motion.div>
                        {message.sources && message.sources.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-1 pl-2"
                          >
                            <p className="text-xs text-gray-500 flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              Sources:
                            </p>
                            {message.sources.map((source, sidx) => (
                              <motion.div
                                key={sidx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: sidx * 0.1 }}
                                className="flex items-center gap-2 text-xs bg-white px-3 py-1 rounded-lg border border-indigo-100"
                              >
                                <FileText className="w-3 h-3 text-indigo-600" />
                                <span className="text-gray-600">{source}</span>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </div>
                      {message.role === 'user' && (
                        <div className="bg-gradient-to-br from-purple-500 to-fuchsia-500 p-2 rounded-2xl h-10 w-10 flex items-center justify-center flex-shrink-0 shadow-lg">
                          <User className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                <AnimatePresence>
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex gap-3"
                    >
                      <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-2 rounded-2xl h-10 w-10 flex items-center justify-center shadow-lg">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="bg-gradient-to-br from-gray-50 to-indigo-50 p-4 rounded-2xl border border-indigo-100 shadow-md">
                        <div className="flex gap-2">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-indigo-400 rounded-full"
                              animate={{ y: [0, -8, 0] }}
                              transition={{
                                duration: 0.6,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollArea>

            {/* Sample Questions */}
            {messages.length === 1 && (
              <div className="px-6 py-4 border-t bg-gradient-to-br from-indigo-50 to-blue-50">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-indigo-600" />
                  <p className="text-sm text-gray-700">Try asking me:</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sampleQuestions.map((question, idx) => (
                    <motion.button
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleQuestionClick(question)}
                      className="text-left text-sm p-3 bg-white border-2 border-indigo-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all shadow-sm hover:shadow-md"
                    >
                      {question}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything about your notes... 💭"
                  className="flex-1 border-2 border-indigo-200 focus:border-indigo-400 rounded-xl"
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    onClick={handleSend} 
                    disabled={!input.trim() || isTyping}
                    className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl disabled:opacity-50 px-6"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Available Documents */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-xl overflow-hidden bg-white/80 backdrop-blur-sm">
          <CardHeader className="bg-gradient-to-br from-purple-50 to-fuchsia-50">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-600" />
              <CardTitle>Available Study Materials</CardTitle>
            </div>
            <CardDescription>Documents I can answer questions about</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'Quantum Mechanics Ch3', pages: 24, topics: 5, gradient: 'from-blue-500 to-cyan-500', emoji: '⚛️' },
                { name: 'Organic Chemistry Notes', pages: 18, topics: 4, gradient: 'from-purple-500 to-fuchsia-500', emoji: '⚗️' },
                { name: 'Data Structures Slides', pages: 45, topics: 8, gradient: 'from-green-500 to-emerald-500', emoji: '💻' },
              ].map((doc, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="flex items-center gap-3 p-4 bg-gradient-to-br from-white to-purple-50 rounded-2xl border border-purple-100 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className={`bg-gradient-to-br ${doc.gradient} p-3 rounded-xl shadow-md`}>
                    <span className="text-2xl">{doc.emoji}</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.pages} pages • {doc.topics} topics</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
