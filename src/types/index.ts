export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  branch: string;
  cgpa: number;
  skills: string[];
  internships: number;
  projects: number;
  certifications: number;
  communicationScore: number;
  technicalScore: number;
  placementStatus: 'placed' | 'not-placed' | 'pending';
  company?: string;
  package?: number;
  year: number;
}

export interface PlacementStats {
  totalStudents: number;
  placedStudents: number;
  averagePackage: number;
  highestPackage: number;
  placementPercentage: number;
  topCompanies: { name: string; count: number }[];
  branchWiseStats: { branch: string; placed: number; total: number }[];
}

export interface PredictionResult {
  probability: number;
  factors: {
    cgpa: number;
    skills: number;
    experience: number;
    communication: number;
    technical: number;
  };
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface PlacementDepartment {
  vision: string;
  mission: string;
  objectives: string[];
  facilities: string[];
  team: TeamMember[];
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  email: string;
  phone: string;
  image?: string;
  qualifications: string[];
  experience: string;
}

export interface Company {
  id: string;
  name: string;
  sector: string;
  type: 'Product' | 'Service' | 'Consulting' | 'Startup';
  packageRange: {
    min: number;
    max: number;
  };
  roles: string[];
  eligibilityCriteria: {
    minCGPA: number;
    branches: string[];
    skills: string[];
  };
  selectionProcess: string[];
  visitHistory: {
    year: number;
    studentsHired: number;
    averagePackage: number;
  }[];
  website?: string;
  logo?: string;
}

export interface PlacementRecord {
  year: number;
  totalStudents: number;
  placedStudents: number;
  averagePackage: number;
  highestPackage: number;
  medianPackage: number;
  companiesVisited: number;
  offersReceived: number;
  multipleOffers: number;
  branchWiseData: {
    branch: string;
    totalStudents: number;
    placedStudents: number;
    averagePackage: number;
    highestPackage: number;
  }[];
}

export interface PlacementNews {
  id: string;
  title: string;
  content: string;
  date: Date;
  type: 'announcement' | 'achievement' | 'event' | 'news';
  image?: string;
}