import { Student, PlacementStats } from '../types';

export function calculatePlacementStats(students: Student[]): PlacementStats {
  const totalStudents = students.length;
  const placedStudents = students.filter(s => s.placementStatus === 'placed').length;
  
  const placedStudentData = students.filter(s => s.placementStatus === 'placed' && s.package);
  const averagePackage = placedStudentData.reduce((sum, s) => sum + (s.package || 0), 0) / placedStudentData.length;
  const highestPackage = Math.max(...placedStudentData.map(s => s.package || 0));
  
  const placementPercentage = (placedStudents / totalStudents) * 100;
  
  // Top companies
  const companyCount: { [key: string]: number } = {};
  students.forEach(s => {
    if (s.company) {
      companyCount[s.company] = (companyCount[s.company] || 0) + 1;
    }
  });
  
  const topCompanies = Object.entries(companyCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  
  // Branch-wise stats
  const branchStats: { [key: string]: { placed: number; total: number } } = {};
  students.forEach(s => {
    if (!branchStats[s.branch]) {
      branchStats[s.branch] = { placed: 0, total: 0 };
    }
    branchStats[s.branch].total++;
    if (s.placementStatus === 'placed') {
      branchStats[s.branch].placed++;
    }
  });
  
  const branchWiseStats = Object.entries(branchStats).map(([branch, stats]) => ({
    branch,
    placed: stats.placed,
    total: stats.total
  }));
  
  return {
    totalStudents,
    placedStudents,
    averagePackage,
    highestPackage,
    placementPercentage,
    topCompanies,
    branchWiseStats
  };
}