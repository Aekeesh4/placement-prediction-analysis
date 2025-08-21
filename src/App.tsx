import React, { useState } from 'react';
import { BarChart3, Users, Brain, MessageCircle, TrendingUp, Menu, X, Info } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { PredictionForm } from './components/PredictionForm';
import { Chatbot } from './components/Chatbot';
import { StudentTable } from './components/StudentTable';
import { PlacementInfo } from './components/PlacementInfo';
import { mockStudents } from './data/mockData';
import { calculatePlacementStats } from './utils/analytics';

type ActiveTab = 'dashboard' | 'prediction' | 'students' | 'chatbot' | 'info';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const stats = calculatePlacementStats(mockStudents);

  const navigation = [
    { id: 'dashboard' as const, name: 'Dashboard', icon: BarChart3 },
    { id: 'info' as const, name: 'Department Info', icon: Info },
    { id: 'prediction' as const, name: 'Prediction', icon: Brain },
    { id: 'students' as const, name: 'Students', icon: Users },
    { id: 'chatbot' as const, name: 'AI Assistant', icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">PlacementPro</h1>
                  <p className="text-xs text-gray-500">SRM University UP</p>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard stats={stats} />}
        {activeTab === 'info' && <PlacementInfo />}
        {activeTab === 'prediction' && <PredictionForm />}
        {activeTab === 'students' && <StudentTable students={mockStudents} />}
        {activeTab === 'chatbot' && <Chatbot />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>© 2024 PlacementPro - SRM University UP. Built for placement analysis and prediction.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;