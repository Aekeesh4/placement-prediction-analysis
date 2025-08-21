import { Student, PredictionResult } from '../types';

export function predictPlacement(student: Omit<Student, 'id' | 'placementStatus' | 'company' | 'package'>): PredictionResult {
  // Weighted scoring algorithm
  const cgpaScore = Math.min(student.cgpa / 10, 1) * 0.3;
  const skillsScore = Math.min(student.skills.length / 8, 1) * 0.2;
  const experienceScore = Math.min((student.internships + student.projects) / 8, 1) * 0.25;
  const communicationScore = student.communicationScore / 10 * 0.15;
  const technicalScore = student.technicalScore / 10 * 0.1;

  const totalScore = cgpaScore + skillsScore + experienceScore + communicationScore + technicalScore;
  const probability = Math.min(totalScore * 100, 95);

  const recommendations: string[] = [];
  
  if (student.cgpa < 7.5) {
    recommendations.push('Focus on improving academic performance - aim for CGPA > 7.5');
  }
  
  if (student.skills.length < 4) {
    recommendations.push('Learn more technical skills relevant to your field');
  }
  
  if (student.internships < 1) {
    recommendations.push('Gain practical experience through internships');
  }
  
  if (student.projects < 2) {
    recommendations.push('Work on more projects to showcase your abilities');
  }
  
  if (student.communicationScore < 7) {
    recommendations.push('Improve communication skills through practice and training');
  }
  
  if (student.technicalScore < 7) {
    recommendations.push('Strengthen technical knowledge through practice and certifications');
  }

  return {
    probability,
    factors: {
      cgpa: cgpaScore * 100,
      skills: skillsScore * 100,
      experience: experienceScore * 100,
      communication: communicationScore * 100,
      technical: technicalScore * 100
    },
    recommendations
  };
}