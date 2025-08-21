import { PlacementDepartment, TeamMember, Company, PlacementRecord, PlacementNews } from '../types';

export const placementDepartment: PlacementDepartment = {
  vision: "To be a premier placement cell that bridges the gap between academia and industry, ensuring 100% placement for all eligible students with leading organizations worldwide.",
  mission: "To provide comprehensive career guidance, skill development, and placement opportunities that align with industry requirements and student aspirations, fostering long-term career success.",
  objectives: [
    "Achieve 100% placement for all eligible students",
    "Establish strong industry partnerships with top-tier companies",
    "Provide comprehensive pre-placement training and skill development",
    "Facilitate internship opportunities for practical exposure",
    "Organize industry interactions and guest lectures",
    "Maintain alumni network for continuous support",
    "Conduct regular career counseling sessions",
    "Ensure fair and transparent placement process"
  ],
  facilities: [
    "State-of-the-art placement center with modern infrastructure",
    "Dedicated interview rooms with video conferencing facilities",
    "Computer lab with latest software for online assessments",
    "Auditorium for pre-placement talks and presentations",
    "Career counseling rooms for one-on-one guidance",
    "Library with placement preparation materials",
    "Mock interview setup with recording facilities",
    "High-speed internet connectivity for virtual interviews"
  ],
  team: [
    {
      id: "1",
      name: "Dr. Rajesh Kumar",
      designation: "Director - Placement & Training",
      email: "director.placement@srmup.in",
      phone: "+91-9876543210",
      qualifications: ["Ph.D. in Management", "MBA - HR", "B.Tech - CSE"],
      experience: "15+ years in academia and industry placement"
    },
    {
      id: "2",
      name: "Prof. Priya Sharma",
      designation: "Assistant Director - Placements",
      email: "priya.sharma@srmup.in",
      phone: "+91-9876543211",
      qualifications: ["MBA - Marketing", "B.Tech - IT"],
      experience: "10+ years in placement and career counseling"
    },
    {
      id: "3",
      name: "Mr. Amit Singh",
      designation: "Placement Officer - Technical",
      email: "amit.singh@srmup.in",
      phone: "+91-9876543212",
      qualifications: ["M.Tech - CSE", "B.Tech - ECE"],
      experience: "8+ years in technical recruitment and training"
    },
    {
      id: "4",
      name: "Ms. Neha Gupta",
      designation: "Placement Officer - Non-Technical",
      email: "neha.gupta@srmup.in",
      phone: "+91-9876543213",
      qualifications: ["MBA - Finance", "B.Com"],
      experience: "6+ years in non-technical placement and training"
    }
  ]
};

export const topRecruiters: Company[] = [
  {
    id: "1",
    name: "Tata Consultancy Services",
    sector: "Information Technology",
    type: "Service",
    packageRange: { min: 3.5, max: 7.0 },
    roles: ["Software Developer", "System Engineer", "Business Analyst"],
    eligibilityCriteria: {
      minCGPA: 6.0,
      branches: ["Computer Science", "Information Technology", "Electronics"],
      skills: ["Programming", "Problem Solving", "Communication"]
    },
    selectionProcess: ["Online Test", "Technical Interview", "HR Interview"],
    visitHistory: [
      { year: 2024, studentsHired: 45, averagePackage: 4.2 },
      { year: 2023, studentsHired: 38, averagePackage: 3.8 },
      { year: 2022, studentsHired: 42, averagePackage: 3.6 }
    ],
    website: "https://www.tcs.com"
  },
  {
    id: "2",
    name: "Infosys Limited",
    sector: "Information Technology",
    type: "Service",
    packageRange: { min: 4.0, max: 8.5 },
    roles: ["Software Engineer", "Systems Engineer", "Digital Specialist"],
    eligibilityCriteria: {
      minCGPA: 6.5,
      branches: ["Computer Science", "Information Technology", "Electronics", "Electrical"],
      skills: ["Java", "Python", "Web Development", "Database Management"]
    },
    selectionProcess: ["Online Assessment", "Technical Interview", "HR Interview"],
    visitHistory: [
      { year: 2024, studentsHired: 35, averagePackage: 5.2 },
      { year: 2023, studentsHired: 32, averagePackage: 4.8 },
      { year: 2022, studentsHired: 28, averagePackage: 4.5 }
    ],
    website: "https://www.infosys.com"
  },
  {
    id: "3",
    name: "Amazon",
    sector: "E-commerce & Cloud Computing",
    type: "Product",
    packageRange: { min: 15.0, max: 45.0 },
    roles: ["Software Development Engineer", "Cloud Solutions Architect", "Data Scientist"],
    eligibilityCriteria: {
      minCGPA: 7.5,
      branches: ["Computer Science", "Information Technology"],
      skills: ["Data Structures", "Algorithms", "System Design", "AWS"]
    },
    selectionProcess: ["Online Assessment", "Technical Rounds (3)", "Bar Raiser Interview"],
    visitHistory: [
      { year: 2024, studentsHired: 8, averagePackage: 28.5 },
      { year: 2023, studentsHired: 6, averagePackage: 25.2 },
      { year: 2022, studentsHired: 5, averagePackage: 22.8 }
    ],
    website: "https://www.amazon.com"
  },
  {
    id: "4",
    name: "Microsoft",
    sector: "Technology",
    type: "Product",
    packageRange: { min: 18.0, max: 50.0 },
    roles: ["Software Engineer", "Program Manager", "Data & Applied Scientist"],
    eligibilityCriteria: {
      minCGPA: 8.0,
      branches: ["Computer Science", "Information Technology"],
      skills: ["C++", "C#", ".NET", "Azure", "Machine Learning"]
    },
    selectionProcess: ["Online Coding Test", "Technical Interviews (4)", "Final Interview"],
    visitHistory: [
      { year: 2024, studentsHired: 4, averagePackage: 42.0 },
      { year: 2023, studentsHired: 3, averagePackage: 38.5 },
      { year: 2022, studentsHired: 2, averagePackage: 35.0 }
    ],
    website: "https://www.microsoft.com"
  },
  {
    id: "5",
    name: "Wipro Limited",
    sector: "Information Technology",
    type: "Service",
    packageRange: { min: 3.5, max: 6.5 },
    roles: ["Project Engineer", "Software Developer", "Business Analyst"],
    eligibilityCriteria: {
      minCGPA: 6.0,
      branches: ["Computer Science", "Information Technology", "Electronics", "Mechanical"],
      skills: ["Programming", "Database", "Web Technologies"]
    },
    selectionProcess: ["Written Test", "Technical Interview", "HR Interview"],
    visitHistory: [
      { year: 2024, studentsHired: 28, averagePackage: 4.8 },
      { year: 2023, studentsHired: 25, averagePackage: 4.5 },
      { year: 2022, studentsHired: 30, averagePackage: 4.2 }
    ],
    website: "https://www.wipro.com"
  }
];

export const placementRecords: PlacementRecord[] = [
  {
    year: 2024,
    totalStudents: 850,
    placedStudents: 765,
    averagePackage: 8.5,
    highestPackage: 45.0,
    medianPackage: 6.8,
    companiesVisited: 120,
    offersReceived: 892,
    multipleOffers: 127,
    branchWiseData: [
      {
        branch: "Computer Science",
        totalStudents: 180,
        placedStudents: 175,
        averagePackage: 12.5,
        highestPackage: 45.0
      },
      {
        branch: "Information Technology",
        totalStudents: 150,
        placedStudents: 145,
        averagePackage: 10.8,
        highestPackage: 28.5
      },
      {
        branch: "Electronics",
        totalStudents: 120,
        placedStudents: 108,
        averagePackage: 7.2,
        highestPackage: 15.0
      },
      {
        branch: "Mechanical",
        totalStudents: 140,
        placedStudents: 125,
        averagePackage: 6.5,
        highestPackage: 12.0
      },
      {
        branch: "Civil",
        totalStudents: 100,
        placedStudents: 85,
        averagePackage: 5.8,
        highestPackage: 10.0
      },
      {
        branch: "Electrical",
        totalStudents: 90,
        placedStudents: 78,
        averagePackage: 6.2,
        highestPackage: 11.5
      },
      {
        branch: "Chemical",
        totalStudents: 70,
        placedStudents: 49,
        averagePackage: 5.5,
        highestPackage: 9.0
      }
    ]
  },
  {
    year: 2023,
    totalStudents: 820,
    placedStudents: 705,
    averagePackage: 7.8,
    highestPackage: 38.5,
    medianPackage: 6.2,
    companiesVisited: 115,
    offersReceived: 798,
    multipleOffers: 93,
    branchWiseData: [
      {
        branch: "Computer Science",
        totalStudents: 175,
        placedStudents: 168,
        averagePackage: 11.2,
        highestPackage: 38.5
      },
      {
        branch: "Information Technology",
        totalStudents: 145,
        placedStudents: 138,
        averagePackage: 9.8,
        highestPackage: 25.2
      },
      {
        branch: "Electronics",
        totalStudents: 115,
        placedStudents: 98,
        averagePackage: 6.8,
        highestPackage: 14.0
      },
      {
        branch: "Mechanical",
        totalStudents: 135,
        placedStudents: 115,
        averagePackage: 6.0,
        highestPackage: 11.0
      },
      {
        branch: "Civil",
        totalStudents: 95,
        placedStudents: 78,
        averagePackage: 5.5,
        highestPackage: 9.5
      },
      {
        branch: "Electrical",
        totalStudents: 85,
        placedStudents: 70,
        averagePackage: 5.8,
        highestPackage: 10.5
      },
      {
        branch: "Chemical",
        totalStudents: 70,
        placedStudents: 38,
        averagePackage: 5.2,
        highestPackage: 8.5
      }
    ]
  }
];

export const placementNews: PlacementNews[] = [
  {
    id: "1",
    title: "Record Breaking Placement Season 2024",
    content: "SRM University UP achieves 90% placement rate with highest package of ₹45 LPA. Over 120 companies participated in the placement drive.",
    date: new Date('2024-05-15'),
    type: "achievement"
  },
  {
    id: "2",
    title: "Microsoft Campus Recruitment Drive",
    content: "Microsoft will be conducting campus interviews on March 20-21, 2024. Eligible students from CSE and IT branches can apply.",
    date: new Date('2024-03-10'),
    type: "announcement"
  },
  {
    id: "3",
    title: "Industry Expert Session on AI/ML Careers",
    content: "Join us for an exclusive session with industry experts from Google and Amazon on career opportunities in Artificial Intelligence and Machine Learning.",
    date: new Date('2024-02-28'),
    type: "event"
  },
  {
    id: "4",
    title: "Pre-Placement Training Program",
    content: "Comprehensive training program covering aptitude, technical skills, and soft skills development starts from January 15, 2024.",
    date: new Date('2024-01-10'),
    type: "announcement"
  },
  {
    id: "5",
    title: "Alumni Success Story: From Campus to Silicon Valley",
    content: "Our alumnus Rahul Sharma (Batch 2020) shares his journey from SRM UP to landing a senior engineer role at Apple Inc.",
    date: new Date('2024-01-05'),
    type: "news"
  }
];