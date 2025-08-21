import React, { useState } from 'react';
import { Brain, TrendingUp, User, BookOpen, Award, MessageCircle, Code } from 'lucide-react';
import { PredictionResult } from '../types';
import { predictPlacement } from '../utils/predictions';
import { skills as availableSkills, branches } from '../data/mockData';

export function PredictionForm() {
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    branch: '',
    cgpa: 0,
    skills: [] as string[],
    internships: 0,
    projects: 0,
    certifications: 0,
    communicationScore: 0,
    technicalScore: 0,
    year: 2024
  });

  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const result = predictPlacement(formData);
      setPrediction(result);
      setIsLoading(false);
    }, 1500);
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
          <Brain className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Placement Prediction</h2>
        <p className="text-gray-600">Enter your details to get personalized placement predictions and recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Personal Information
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                <input
                  type="text"
                  value={formData.rollNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, rollNumber: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                <select
                  value={formData.branch}
                  onChange={(e) => setFormData(prev => ({ ...prev, branch: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Branch</option>
                  {branches.map(branch => (
                    <option key={branch} value={branch}>{branch}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Academic Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                Academic Details
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CGPA ({formData.cgpa}/10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.cgpa}
                  onChange={(e) => setFormData(prev => ({ ...prev, cgpa: parseFloat(e.target.value) }))}
                  className="w-full"
                />
                <div className="text-right text-sm text-gray-600">{formData.cgpa}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Internships</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.internships}
                    onChange={(e) => setFormData(prev => ({ ...prev, internships: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Projects</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.projects}
                    onChange={(e) => setFormData(prev => ({ ...prev, projects: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Certifications</label>
                <input
                  type="number"
                  min="0"
                  value={formData.certifications}
                  onChange={(e) => setFormData(prev => ({ ...prev, certifications: parseInt(e.target.value) || 0 }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Code className="w-5 h-5 mr-2" />
                Technical Skills
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                {availableSkills.map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleSkillToggle(skill)}
                    className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                      formData.skills.includes(skill)
                        ? 'bg-blue-100 border-blue-500 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-600">Selected: {formData.skills.length} skills</p>
            </div>

            {/* Soft Skills */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                Soft Skills Assessment
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Communication Score ({formData.communicationScore}/10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={formData.communicationScore}
                  onChange={(e) => setFormData(prev => ({ ...prev, communicationScore: parseInt(e.target.value) }))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Technical Score ({formData.technicalScore}/10)
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={formData.technicalScore}
                  onChange={(e) => setFormData(prev => ({ ...prev, technicalScore: parseInt(e.target.value) }))}
                  className="w-full"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? 'Analyzing...' : 'Predict Placement'}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          {prediction ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                  prediction.probability >= 70 ? 'bg-green-100' : prediction.probability >= 40 ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  <TrendingUp className={`w-10 h-10 ${
                    prediction.probability >= 70 ? 'text-green-600' : prediction.probability >= 40 ? 'text-yellow-600' : 'text-red-600'
                  }`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {prediction.probability.toFixed(1)}%
                </h3>
                <p className={`text-lg font-medium ${
                  prediction.probability >= 70 ? 'text-green-600' : prediction.probability >= 40 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {prediction.probability >= 70 ? 'High Placement Probability' : 
                   prediction.probability >= 40 ? 'Moderate Placement Probability' : 'Low Placement Probability'}
                </p>
              </div>

              {/* Factor Analysis */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Factor Analysis</h4>
                <div className="space-y-3">
                  {Object.entries(prediction.factors).map(([factor, score]) => (
                    <div key={factor} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {factor === 'cgpa' ? 'CGPA' : factor}
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${score}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 w-12">{score.toFixed(0)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              {prediction.recommendations.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {prediction.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Ready to Predict</h3>
              <p className="text-gray-600">Fill out the form to get your placement prediction and personalized recommendations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}