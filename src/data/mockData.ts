import { Student } from '../types';

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    rollNumber: 'SRM2021001',
    branch: 'Computer Science',
    cgpa: 8.5,
    skills: ['Java', 'Python', 'React', 'Machine Learning'],
    internships: 2,
    projects: 4,
    certifications: 3,
    communicationScore: 8,
    technicalScore: 9,
    placementStatus: 'placed',
    company: 'TCS',
    package: 7.5,
    year: 2024
  },
  {
    id: '2',
    name: 'Rahul Kumar',
    rollNumber: 'SRM2021002',
    branch: 'Computer Science',
    cgpa: 7.8,
    skills: ['JavaScript', 'Node.js', 'MongoDB'],
    internships: 1,
    projects: 3,
    certifications: 2,
    communicationScore: 7,
    technicalScore: 8,
    placementStatus: 'placed',
    company: 'Infosys',
    package: 6.5,
    year: 2024
  },
  {
    id: '3',
    name: 'Anjali Singh',
    rollNumber: 'SRM2021003',
    branch: 'Information Technology',
    cgpa: 9.1,
    skills: ['Python', 'Django', 'AWS', 'DevOps'],
    internships: 3,
    projects: 5,
    certifications: 4,
    communicationScore: 9,
    technicalScore: 9,
    placementStatus: 'placed',
    company: 'Amazon',
    package: 28.5,
    year: 2024
  },
  {
    id: '4',
    name: 'Vikash Agarwal',
    rollNumber: 'SRM2021004',
    branch: 'Electronics',
    cgpa: 7.2,
    skills: ['C++', 'Embedded Systems', 'IoT'],
    internships: 1,
    projects: 2,
    certifications: 1,
    communicationScore: 6,
    technicalScore: 7,
    placementStatus: 'not-placed',
    year: 2024
  },
  {
    id: '5',
    name: 'Sneha Patel',
    rollNumber: 'SRM2021005',
    branch: 'Computer Science',
    cgpa: 8.9,
    skills: ['React', 'Node.js', 'Docker', 'Kubernetes'],
    internships: 2,
    projects: 6,
    certifications: 3,
    communicationScore: 8,
    technicalScore: 9,
    placementStatus: 'placed',
    company: 'Google',
    package: 45.0,
    year: 2024
  }
];

export const companies = [
  'TCS', 'Infosys', 'Wipro', 'Accenture', 'Amazon', 'Google', 'Microsoft',
  'IBM', 'Capgemini', 'HCL', 'Tech Mahindra', 'Cognizant', 'Adobe', 'Oracle'
];

export const branches = [
  'Computer Science', 'Information Technology', 'Electronics', 
  'Mechanical', 'Civil', 'Electrical', 'Chemical'
];

export const skills = [
  'Java', 'Python', 'JavaScript', 'React', 'Node.js', 'Angular', 'Vue.js',
  'Machine Learning', 'Data Science', 'AWS', 'Azure', 'Docker', 'Kubernetes',
  'MongoDB', 'MySQL', 'PostgreSQL', 'C++', 'C#', '.NET', 'Spring Boot'
];