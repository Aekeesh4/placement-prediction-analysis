import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle } from 'lucide-react';
import { ChatMessage } from '../types';
import { placementDepartment, topRecruiters, placementRecords } from '../data/placementDepartment';

const responses = {
  greeting: [
    "Hello! I'm your SRM UP placement assistant. How can I help you today?",
    "Hi there! I'm here to help with your placement queries at SRM University UP. What would you like to know?",
    "Welcome to SRM UP Placement Portal! I can help you with placement statistics, company information, and career guidance."
  ],
  placement: [
    `SRM University UP has achieved an excellent placement rate of ${((placementRecords[0].placedStudents / placementRecords[0].totalStudents) * 100).toFixed(1)}% this year with ${placementRecords[0].companiesVisited} companies participating.`,
    "The placement process typically starts in semester 7. Companies visit campus for pre-placement talks, written tests, and interviews. Our placement cell provides comprehensive support throughout the process.",
    `Top recruiters include ${topRecruiters.slice(0, 5).map(c => c.name).join(', ')} and many more leading companies across various sectors.`
  ],
  requirements: [
    "Most companies require a minimum CGPA of 6.0-7.0, though premium companies like Amazon and Microsoft may require 7.5-8.0 or higher.",
    "Key skills in demand include programming languages (Java, Python, C++), data structures, algorithms, web development, cloud computing, and problem-solving abilities.",
    "Communication skills, teamwork, leadership qualities, and practical project experience are equally important for placement success. Our department provides comprehensive training in all these areas."
  ],
  salary: [
    `The average placement package this year is ₹${placementRecords[0].averagePackage} LPA, with the highest being ₹${placementRecords[0].highestPackage} LPA.`,
    `Salary packages vary by company and role, ranging from ₹3.5 LPA to ₹${placementRecords[0].highestPackage} LPA for different positions across various sectors.`,
    "Premium companies like Amazon, Microsoft, Google offer packages ranging from ₹15-50 LPA for fresh graduates, while service companies typically offer ₹3.5-8 LPA."
  ],
  preparation: [
    "Focus on coding practice, data structures, algorithms, and system design for technical interviews.",
    "Improve communication skills, work on practical projects, and build a strong resume highlighting your achievements and technical skills.",
    "Practice aptitude tests, group discussions, and mock interviews to build confidence. Our placement cell conducts regular training sessions for all these areas.",
    "Stay updated with latest technology trends, contribute to open-source projects, and maintain a strong LinkedIn profile to attract recruiters."
  ],
  department: [
    `Our Placement & Training Department is led by ${placementDepartment.team[0].name}, ${placementDepartment.team[0].designation}. We have a dedicated team of ${placementDepartment.team.length} professionals.`,
    `Our vision is: "${placementDepartment.vision}"`,
    `We offer state-of-the-art facilities including ${placementDepartment.facilities.slice(0, 3).join(', ')} and many more modern amenities.`
  ],
  contact: [
    `You can reach our placement team at: Director - ${placementDepartment.team[0].email}, Phone: ${placementDepartment.team[0].phone}`,
    `For technical placements, contact ${placementDepartment.team[2].name} at ${placementDepartment.team[2].email}`,
    `For non-technical placements, contact ${placementDepartment.team[3].name} at ${placementDepartment.team[3].email}`
  ],
  companies: [
    `We have partnerships with ${topRecruiters.length}+ top companies including ${topRecruiters.slice(0, 3).map(c => c.name).join(', ')} and many more.`,
    `Companies visit us for roles in software development, consulting, data science, product management, and various engineering positions.`,
    `Our recruiters span across IT services, product companies, consulting firms, and emerging startups offering diverse career opportunities.`
  ]
};

export function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hello! I'm your placement assistant. I can help you with placement statistics, requirements, salary information, and preparation tips. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    }
    
    if (lowerMessage.includes('placement') || lowerMessage.includes('job') || lowerMessage.includes('recruit')) {
      return responses.placement[Math.floor(Math.random() * responses.placement.length)];
    }
    
    if (lowerMessage.includes('requirement') || lowerMessage.includes('eligibility') || lowerMessage.includes('criteria')) {
      return responses.requirements[Math.floor(Math.random() * responses.requirements.length)];
    }
    
    if (lowerMessage.includes('salary') || lowerMessage.includes('package') || lowerMessage.includes('ctc')) {
      return responses.salary[Math.floor(Math.random() * responses.salary.length)];
    }
    
    if (lowerMessage.includes('prepare') || lowerMessage.includes('study') || lowerMessage.includes('practice')) {
      return responses.preparation[Math.floor(Math.random() * responses.preparation.length)];
    }
    
    if (lowerMessage.includes('department') || lowerMessage.includes('team') || lowerMessage.includes('staff')) {
      return responses.department[Math.floor(Math.random() * responses.department.length)];
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('phone')) {
      return responses.contact[Math.floor(Math.random() * responses.contact.length)];
    }
    
    if (lowerMessage.includes('company') || lowerMessage.includes('companies') || lowerMessage.includes('recruiter')) {
      return responses.companies[Math.floor(Math.random() * responses.companies.length)];
    }
    
    if (lowerMessage.includes('srm') || lowerMessage.includes('university')) {
      return "SRM University UP is committed to providing excellent placement opportunities. We have achieved consistent growth in placement rates and package offerings over the years.";
    }
    
    return "I understand you're asking about placements at SRM UP. I can help with information about placement statistics, company requirements, salary packages, preparation tips, department details, and contact information. Could you be more specific about what you'd like to know?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: getResponse(input),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-full">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">SRM UP Placement Assistant</h2>
              <p className="text-blue-100">Ask me about placements, companies, requirements, and career guidance</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`p-2 rounded-full ${message.sender === 'user' ? 'bg-blue-500' : 'bg-gray-300'}`}>
                  {message.sender === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-gray-700" />
                  )}
                </div>
                <div
                  className={`p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3 max-w-xs lg:max-w-md">
                <div className="p-2 bg-gray-300 rounded-full">
                  <Bot className="w-4 h-4 text-gray-700" />
                </div>
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t p-4">
          <div className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about SRM UP placements, companies, requirements, or career guidance..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}