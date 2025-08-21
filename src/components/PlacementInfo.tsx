import React, { useState } from 'react';
import { 
  Target, 
  Users, 
  Award, 
  Building2, 
  Mail, 
  Phone, 
  ExternalLink,
  TrendingUp,
  Calendar,
  MapPin,
  BookOpen,
  Star
} from 'lucide-react';
import { placementDepartment, topRecruiters, placementRecords, placementNews } from '../data/placementDepartment';

export function PlacementInfo() {
  const [activeSection, setActiveSection] = useState<'overview' | 'team' | 'companies' | 'records' | 'news'>('overview');

  const sections = [
    { id: 'overview' as const, name: 'Overview', icon: Target },
    { id: 'team' as const, name: 'Our Team', icon: Users },
    { id: 'companies' as const, name: 'Top Recruiters', icon: Building2 },
    { id: 'records' as const, name: 'Placement Records', icon: TrendingUp },
    { id: 'news' as const, name: 'Latest News', icon: Calendar },
  ];

  const currentYear = placementRecords[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8">
        <h1 className="text-3xl font-bold mb-2">Placement & Training Department</h1>
        <p className="text-blue-100 text-lg">SRM University, Uttar Pradesh</p>
        <div className="flex justify-center items-center space-x-6 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{currentYear.placementPercentage?.toFixed(1) || '90.0'}%</div>
            <div className="text-sm text-blue-200">Placement Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">₹{currentYear.highestPackage}L</div>
            <div className="text-sm text-blue-200">Highest Package</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{currentYear.companiesVisited}</div>
            <div className="text-sm text-blue-200">Companies Visited</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white rounded-xl shadow-lg p-2">
        <div className="flex flex-wrap gap-2">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeSection === section.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{section.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeSection === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Vision & Mission */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Vision & Mission
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Vision</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{placementDepartment.vision}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Mission</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{placementDepartment.mission}</p>
                </div>
              </div>
            </div>

            {/* Objectives */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-emerald-600" />
                Our Objectives
              </h3>
              <ul className="space-y-2">
                {placementDepartment.objectives.map((objective, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-purple-600" />
                Facilities & Infrastructure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {placementDepartment.facilities.map((facility, index) => (
                  <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                    <MapPin className="w-4 h-4 text-purple-600 mt-0.5 mr-3 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{facility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'team' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {placementDepartment.team.map((member) => (
              <div key={member.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{member.name}</h4>
                    <p className="text-blue-600 font-medium text-sm">{member.designation}</p>
                    <p className="text-gray-600 text-sm mt-1">{member.experience}</p>
                  </div>
                </div>
                
                <div className="mt-4 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <a href={`mailto:${member.email}`} className="hover:text-blue-600">
                      {member.email}
                    </a>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <a href={`tel:${member.phone}`} className="hover:text-blue-600">
                      {member.phone}
                    </a>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-800 text-sm mb-2">Qualifications</h5>
                    <div className="flex flex-wrap gap-1">
                      {member.qualifications.map((qual, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {qual}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'companies' && (
          <div className="space-y-6">
            {topRecruiters.map((company) => (
              <div key={company.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-6">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{company.name}</h3>
                        <p className="text-gray-600">{company.sector} • {company.type}</p>
                        <div className="flex items-center mt-2">
                          <span className="text-sm text-gray-600 mr-4">
                            Package: ₹{company.packageRange.min}L - ₹{company.packageRange.max}L
                          </span>
                          {company.website && (
                            <a 
                              href={company.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              Website
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Roles Offered</h4>
                        <div className="flex flex-wrap gap-1">
                          {company.roles.map((role, index) => (
                            <span key={index} className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs rounded-full">
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Required Skills</h4>
                        <div className="flex flex-wrap gap-1">
                          {company.eligibilityCriteria.skills.map((skill, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Eligibility</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Min CGPA: {company.eligibilityCriteria.minCGPA}</li>
                          <li>• Branches: {company.eligibilityCriteria.branches.join(', ')}</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Selection Process</h4>
                        <div className="flex flex-wrap gap-1">
                          {company.selectionProcess.map((step, index) => (
                            <span key={index} className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                              {step}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 lg:mt-0 lg:w-64">
                    <h4 className="font-semibold text-gray-800 mb-3">Placement History</h4>
                    <div className="space-y-2">
                      {company.visitHistory.map((record) => (
                        <div key={record.year} className="bg-gray-50 rounded-lg p-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-gray-900">{record.year}</span>
                            <span className="text-sm text-gray-600">{record.studentsHired} hired</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            Avg Package: ₹{record.averagePackage}L
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'records' && (
          <div className="space-y-6">
            {placementRecords.map((record) => (
              <div key={record.year} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Placement Statistics {record.year}</h3>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-emerald-600">
                        {((record.placedStudents / record.totalStudents) * 100).toFixed(1)}%
                      </div>
                      <div className="text-xs text-gray-600">Placement Rate</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">{record.totalStudents}</div>
                    <div className="text-xs text-gray-600">Total Students</div>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-xl font-bold text-emerald-600">{record.placedStudents}</div>
                    <div className="text-xs text-gray-600">Placed</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-xl font-bold text-orange-600">₹{record.averagePackage}L</div>
                    <div className="text-xs text-gray-600">Average Package</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">₹{record.highestPackage}L</div>
                    <div className="text-xs text-gray-600">Highest Package</div>
                  </div>
                  <div className="text-center p-3 bg-indigo-50 rounded-lg">
                    <div className="text-xl font-bold text-indigo-600">{record.companiesVisited}</div>
                    <div className="text-xs text-gray-600">Companies</div>
                  </div>
                  <div className="text-center p-3 bg-teal-50 rounded-lg">
                    <div className="text-xl font-bold text-teal-600">{record.offersReceived}</div>
                    <div className="text-xs text-gray-600">Total Offers</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-4">Branch-wise Performance</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {record.branchWiseData.map((branch) => {
                      const percentage = (branch.placedStudents / branch.totalStudents) * 100;
                      return (
                        <div key={branch.branch} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-medium text-gray-900">{branch.branch}</h5>
                            <span className="text-sm font-semibold text-blue-600">{percentage.toFixed(1)}%</span>
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex justify-between">
                              <span>Placed:</span>
                              <span>{branch.placedStudents}/{branch.totalStudents}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Avg Package:</span>
                              <span>₹{branch.averagePackage}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Highest:</span>
                              <span>₹{branch.highestPackage}L</span>
                            </div>
                          </div>
                          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'news' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {placementNews.map((news) => (
              <div key={news.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${
                    news.type === 'achievement' ? 'bg-emerald-100' :
                    news.type === 'announcement' ? 'bg-blue-100' :
                    news.type === 'event' ? 'bg-purple-100' : 'bg-orange-100'
                  }`}>
                    {news.type === 'achievement' && <Award className="w-4 h-4 text-emerald-600" />}
                    {news.type === 'announcement' && <BookOpen className="w-4 h-4 text-blue-600" />}
                    {news.type === 'event' && <Calendar className="w-4 h-4 text-purple-600" />}
                    {news.type === 'news' && <Star className="w-4 h-4 text-orange-600" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-900 leading-tight">{news.title}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        news.type === 'achievement' ? 'bg-emerald-100 text-emerald-800' :
                        news.type === 'announcement' ? 'bg-blue-100 text-blue-800' :
                        news.type === 'event' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {news.type}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{news.content}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="w-3 h-3 mr-1" />
                      {news.date.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}