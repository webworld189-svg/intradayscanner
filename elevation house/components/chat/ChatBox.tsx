'use client';

import { useState, useRef, useEffect } from 'react';
import { FiSend, FiImage, FiCamera, FiX, FiLoader } from 'react-icons/fi';
import { API_2D_FLOORPLAN_GENERATOR, API_3D_MODEL_GENERATOR, API_PHOTO_TO_ELEVATION } from '@/lib/api/placeholders';
import { FloorPlanInput } from '@/lib/api/placeholders';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  image?: string;
  timestamp: Date;
}

interface ChatData {
  photo?: File;
  photoPreview?: string;
  plotSize?: number;
  unit?: 'sqft' | 'sqm';
  floors?: number;
  bedrooms?: number;
  bathrooms?: number;
  style?: 'modern' | 'luxury' | 'minimal' | 'traditional';
  roofType?: 'flat' | 'sloped' | 'gable';
  orientation?: 'north' | 'south' | 'east' | 'west';
  specialFeatures?: string[];
  description?: string;
  generateType?: '2d' | '3d' | 'elevation' | 'all';
}

export default function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! 👋 I\'m your AI assistant. I can help you create 2D floor plans and 3D models. Would you like to upload a photo of your building or start from scratch?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [chatData, setChatData] = useState<ChatData>({});
  const [isTyping, setIsTyping] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResults, setGeneratedResults] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string>('photo');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (type: 'user' | 'bot', content: string, image?: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      image,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setChatData({ ...chatData, photo: file, photoPreview: reader.result as string });
        addMessage('user', 'Photo uploaded', reader.result as string);
        setTimeout(() => {
          askNextQuestion('photo_uploaded');
        }, 1000);
      };
      reader.readAsDataURL(file);
    }
  };

  const askNextQuestion = (context: string) => {
    setIsTyping(true);
    setTimeout(() => {
      let question = '';
      let nextContext = '';

      if (context === 'photo') {
        question = 'Great! Please upload a photo of your building or existing plan. You can click the 📷 icon to upload, or type "skip" to start without photo.';
        nextContext = 'photo_uploaded';
      } else if (context === 'photo_uploaded') {
        if (chatData.photo) {
          question = 'Perfect! I can see your photo. What would you like to generate?\n\n1️⃣ 2D Floor Plan\n2️⃣ 3D Model\n3️⃣ 3D Elevations\n4️⃣ All of the above';
        } else {
          question = 'No problem! We can start from scratch. What would you like to generate?\n\n1️⃣ 2D Floor Plan\n2️⃣ 3D Model\n3️⃣ 3D Elevations\n4️⃣ All of the above';
        }
        nextContext = 'generate_type';
      } else if (context === 'generate_type') {
        question = 'What is the plot size? (e.g., 2000 sqft or 200 sqm)';
        nextContext = 'plot_size';
      } else if (context === 'plot_size') {
        question = 'How many floors do you want? (1, 2, 3, etc.)';
        nextContext = 'floors';
      } else if (context === 'floors') {
        question = 'How many bedrooms do you need?';
        nextContext = 'bedrooms';
      } else if (context === 'bedrooms') {
        question = 'How many bathrooms do you need?';
        nextContext = 'bathrooms';
      } else if (context === 'bathrooms') {
        question = 'What style do you prefer?\n\n1️⃣ Modern\n2️⃣ Luxury\n3️⃣ Minimal\n4️⃣ Traditional';
        nextContext = 'style';
      } else if (context === 'style') {
        question = 'What type of roof?\n\n1️⃣ Flat\n2️⃣ Sloped\n3️⃣ Gable';
        nextContext = 'roof';
      } else if (context === 'roof') {
        question = 'Any special features? (e.g., Balcony, Terrace, Garden, Parking)\n\nType "done" when finished.';
        nextContext = 'features';
      } else if (context === 'features') {
        question = 'Perfect! I have all the information. Should I generate your plans now? (yes/no)';
        nextContext = 'confirm';
      } else if (context === 'confirm') {
        return; // Will trigger generation
      }

      if (question) {
        addMessage('bot', question);
        setCurrentQuestion(nextContext);
        setIsTyping(false);
      }
    }, 1500);
  };

  const parseAnswer = (answer: string, context: string) => {
    const lowerAnswer = answer.toLowerCase().trim();

    if (context === 'generate_type') {
      if (lowerAnswer.includes('1') || lowerAnswer.includes('2d') || lowerAnswer.includes('floor')) {
        setChatData({ ...chatData, generateType: '2d' });
      } else if (lowerAnswer.includes('2') || lowerAnswer.includes('3d') || lowerAnswer.includes('model')) {
        setChatData({ ...chatData, generateType: '3d' });
      } else if (lowerAnswer.includes('3') || lowerAnswer.includes('elevation')) {
        setChatData({ ...chatData, generateType: 'elevation' });
      } else if (lowerAnswer.includes('4') || lowerAnswer.includes('all')) {
        setChatData({ ...chatData, generateType: 'all' });
      }
    } else if (context === 'plot_size') {
      const match = answer.match(/(\d+)\s*(sqft|sqm|sq\.ft|sq\.m)/i);
      if (match) {
        const size = parseInt(match[1]);
        const unit = match[2].toLowerCase().includes('sqm') ? 'sqm' : 'sqft';
        setChatData({ ...chatData, plotSize: size, unit });
      }
    } else if (context === 'floors') {
      const floors = parseInt(answer);
      if (!isNaN(floors)) {
        setChatData({ ...chatData, floors });
      }
    } else if (context === 'bedrooms') {
      const bedrooms = parseInt(answer);
      if (!isNaN(bedrooms)) {
        setChatData({ ...chatData, bedrooms });
      }
    } else if (context === 'bathrooms') {
      const bathrooms = parseInt(answer);
      if (!isNaN(bathrooms)) {
        setChatData({ ...chatData, bathrooms });
      }
    } else if (context === 'style') {
      if (lowerAnswer.includes('1') || lowerAnswer.includes('modern')) {
        setChatData({ ...chatData, style: 'modern' });
      } else if (lowerAnswer.includes('2') || lowerAnswer.includes('luxury')) {
        setChatData({ ...chatData, style: 'luxury' });
      } else if (lowerAnswer.includes('3') || lowerAnswer.includes('minimal')) {
        setChatData({ ...chatData, style: 'minimal' });
      } else if (lowerAnswer.includes('4') || lowerAnswer.includes('traditional')) {
        setChatData({ ...chatData, style: 'traditional' });
      }
    } else if (context === 'roof') {
      if (lowerAnswer.includes('1') || lowerAnswer.includes('flat')) {
        setChatData({ ...chatData, roofType: 'flat' });
      } else if (lowerAnswer.includes('2') || lowerAnswer.includes('sloped')) {
        setChatData({ ...chatData, roofType: 'sloped' });
      } else if (lowerAnswer.includes('3') || lowerAnswer.includes('gable')) {
        setChatData({ ...chatData, roofType: 'gable' });
      }
    } else if (context === 'features') {
      if (lowerAnswer !== 'done') {
        const features = chatData.specialFeatures || [];
        setChatData({ ...chatData, specialFeatures: [...features, answer] });
        addMessage('bot', 'Got it! Any more features? Type "done" when finished.');
        return false; // Don't move to next question
      }
    } else if (context === 'confirm') {
      if (lowerAnswer.includes('yes') || lowerAnswer.includes('y')) {
        generatePlans();
        return false;
      } else {
        addMessage('bot', 'Okay, let me know if you want to change anything or generate later.');
        return false;
      }
    }

    return true;
  };

  const handleSend = () => {
    if (!input.trim() && !chatData.photo) return;

    if (input.trim()) {
      const userInput = input.trim().toLowerCase();
      
      // Handle skip for photo
      if (currentQuestion === 'photo' && (userInput === 'skip' || userInput === 'no photo')) {
        addMessage('user', 'Skip photo');
        setInput('');
        setTimeout(() => {
          askNextQuestion('photo_uploaded');
        }, 1000);
        return;
      }

      addMessage('user', input);
      const shouldContinue = parseAnswer(input, currentQuestion);
      setInput('');

      if (shouldContinue) {
        setTimeout(() => {
          askNextQuestion(currentQuestion);
        }, 1000);
      }
    }
  };

  const generatePlans = async () => {
    setIsGenerating(true);
    addMessage('bot', '🚀 Generating your plans... This may take a few minutes. Please wait!');

    try {
      const results: any = {};

      if (chatData.generateType === '2d' || chatData.generateType === 'all') {
        const input: FloorPlanInput = {
          plotSize: chatData.plotSize || 2000,
          unit: chatData.unit || 'sqft',
          floors: chatData.floors || 1,
          bedrooms: chatData.bedrooms || 2,
          bathrooms: chatData.bathrooms || 1,
          rooms: [],
          ceilingHeight: 10,
          roofType: chatData.roofType || 'flat',
          style: chatData.style || 'modern',
          orientation: chatData.orientation || 'north',
          specialFeatures: chatData.specialFeatures || [],
          customNotes: chatData.description,
        };

        if (chatData.photo && chatData.generateType === 'elevation') {
          const elevationResult = await API_PHOTO_TO_ELEVATION(chatData.photo, chatData.description || '');
          results.elevations = elevationResult;
        }

        if (chatData.generateType === '2d' || chatData.generateType === 'all') {
          const plan2D = await API_2D_FLOORPLAN_GENERATOR(input);
          results.plan2D = plan2D;
        }

        if (chatData.generateType === '3d' || chatData.generateType === 'all') {
          const model3D = await API_3D_MODEL_GENERATOR(input);
          results.model3D = model3D;
        }
      }

      setGeneratedResults(results);
      addMessage('bot', '✅ Your plans are ready! Check the results below.');
      toast.success('Plans generated successfully!');
    } catch (error) {
      addMessage('bot', '❌ Sorry, there was an error generating your plans. Please try again.');
      toast.error('Failed to generate plans');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-lg border border-gray-200">
      {/* Chat Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-primary-600 via-accent-purple to-accent-pink text-white rounded-t-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-sm">🤖</span>
            </div>
            <div>
              <h3 className="font-semibold">AI Assistant</h3>
              <p className="text-xs text-primary-100">I'll help you create your plans</p>
            </div>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 hover:bg-white/20 rounded-lg transition"
            title="Upload Photo"
          >
            <FiCamera size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.type === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {message.image && (
                <img
                  src={message.image}
                  alt="Uploaded"
                  className="mb-2 rounded-lg max-w-full h-auto"
                />
              )}
              <p className="whitespace-pre-wrap">{message.content}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {message.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="flex justify-start">
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <FiLoader className="animate-spin text-primary-600" />
                <span className="text-primary-700 font-medium">Generating your plans...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Results */}
      {generatedResults && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <h4 className="font-semibold text-gray-800 mb-2">Generated Results:</h4>
          <div className="space-y-2">
            {generatedResults.plan2D && (
              <a
                href={generatedResults.plan2D.imageUrl}
                target="_blank"
                className="block px-3 py-2 bg-primary-600 text-white rounded text-sm hover:bg-primary-700"
              >
                📐 View 2D Floor Plan
              </a>
            )}
            {generatedResults.model3D && (
              <a
                href={generatedResults.model3D.modelUrl}
                target="_blank"
                className="block px-3 py-2 bg-primary-600 text-white rounded text-sm hover:bg-primary-700"
              >
                🏠 View 3D Model
              </a>
            )}
            {generatedResults.elevations && (
              <a
                href={generatedResults.elevations.front}
                target="_blank"
                className="block px-3 py-2 bg-primary-600 text-white rounded text-sm hover:bg-primary-700"
              >
                🏛️ View Elevations
              </a>
            )}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your answer..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isGenerating}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isGenerating}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <FiSend />
          </button>
        </div>
      </div>
    </div>
  );
}

