import { Employee, Zone, EnergyData, Achievement } from '../types';

// Admin
export const admin: Employee = {
  id: 'admin1',
  name: 'John Anderson',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
  department: 'Executive',
  position: { x: 90, y: 10 },
  laptopHours: 6.5,
  isDarkMode: true,
  awePoints: 850,
  email: 'john.anderson@ecofuelers.com',
  role: 'admin',
  joinDate: '2023-01-01',
  performanceScore: 95,
  energyScore: 92
};

// Managers
export const managers: Employee[] = [
  {
    id: 'mgr1',
    name: 'Sarah Williams',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Engineering',
    position: { x: 25, y: 40 },
    laptopHours: 8.1,
    isDarkMode: true,
    awePoints: 510,
    email: 'sarah.williams@ecofuelers.com',
    role: 'manager',
    joinDate: '2023-02-15',
    performanceScore: 88,
    energyScore: 85
  },
  {
    id: 'mgr2',
    name: 'Michael Chen',
    avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Design',
    position: { x: 35, y: 30 },
    laptopHours: 7.5,
    isDarkMode: false,
    awePoints: 480,
    email: 'michael.chen@ecofuelers.com',
    role: 'manager',
    joinDate: '2023-03-01',
    performanceScore: 92,
    energyScore: 88
  },
  {
    id: 'mgr3',
    name: 'Emily Rodriguez',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Marketing',
    position: { x: 45, y: 60 },
    laptopHours: 7.2,
    isDarkMode: true,
    awePoints: 340,
    email: 'emily.rodriguez@ecofuelers.com',
    role: 'manager',
    joinDate: '2023-04-01',
    performanceScore: 90,
    energyScore: 87
  },
  {
    id: 'mgr4',
    name: 'David Kim',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Product',
    position: { x: 50, y: 30 },
    laptopHours: 5.2,
    isDarkMode: true,
    awePoints: 280,
    email: 'david.kim@ecofuelers.com',
    role: 'manager',
    joinDate: '2023-05-01',
    performanceScore: 86,
    energyScore: 89
  },
  {
    id: 'mgr5',
    name: 'Lisa Thompson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Finance',
    position: { x: 30, y: 15 },
    laptopHours: 6.8,
    isDarkMode: false,
    awePoints: 450,
    email: 'lisa.thompson@ecofuelers.com',
    role: 'manager',
    joinDate: '2023-06-01',
    performanceScore: 91,
    energyScore: 86
  }
];

// Generate 10 employees for each manager
export const employees: Employee[] = managers.flatMap(manager => 
  Array.from({ length: 10 }, (_, i) => ({
    id: `emp-${manager.id}-${i + 1}`,
    name: `Employee ${i + 1}`,
    avatar: `https://images.pexels.com/photos/${1000000 + i}/pexels-photo-${1000000 + i}.jpeg?auto=compress&cs=tinysrgb&w=150`,
    department: manager.department,
    position: { x: Math.random() * 100, y: Math.random() * 100 },
    laptopHours: 5 + Math.random() * 4,
    isDarkMode: Math.random() > 0.5,
    awePoints: Math.floor(Math.random() * 300) + 100,
    email: `employee${i + 1}.${manager.department.toLowerCase()}@ecofuelers.com`,
    role: 'employee' as const,
    managerId: manager.id,
    joinDate: `2023-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
    performanceScore: Math.floor(Math.random() * 30) + 70,
    energyScore: Math.floor(Math.random() * 30) + 70
  }))
);

// Combine all employees for the admin view
export const allEmployees = [admin, ...managers, ...employees];

// Helper function to get employees by manager ID
export const getEmployeesByManager = (managerId: string): Employee[] => {
  return employees.filter(emp => emp.managerId === managerId);
};

// Helper function to get user by ID
export const getUserById = (userId: string): Employee | undefined => {
  return allEmployees.find(emp => emp.id === userId);
};

export const zones: Zone[] = [
  {
    id: 'zone1',
    name: 'Engineering Zone',
    isActive: true,
    employees: ['1', '4'],
    energyConsumption: 42.5,
    co2Emissions: 18.3
  },
  {
    id: 'zone2',
    name: 'Design Zone',
    isActive: true,
    employees: ['2'],
    energyConsumption: 28.7,
    co2Emissions: 12.1
  },
  {
    id: 'zone3',
    name: 'Marketing Zone',
    isActive: true,
    employees: ['3'],
    energyConsumption: 31.2,
    co2Emissions: 13.5
  },
  {
    id: 'zone4',
    name: 'Product & Finance Zone',
    isActive: true,
    employees: ['5', '6'],
    energyConsumption: 36.9,
    co2Emissions: 15.8
  }
];

export const energyData: EnergyData[] = [
  {
    timestamp: '2025-01-01',
    totalConsumption: 150.5,
    co2Emissions: 64.2,
    savingsPercentage: 0,
    breakdown: {
      lighting: 45.2,
      ac: 68.3,
      laptops: 25.8,
      other: 11.2
    }
  },
  {
    timestamp: '2025-01-02',
    totalConsumption: 142.3,
    co2Emissions: 60.1,
    savingsPercentage: 5.4,
    breakdown: {
      lighting: 42.8,
      ac: 63.5,
      laptops: 24.9,
      other: 11.1
    }
  },
  {
    timestamp: '2025-01-03',
    totalConsumption: 138.9,
    co2Emissions: 58.5,
    savingsPercentage: 7.7,
    breakdown: {
      lighting: 41.2,
      ac: 61.7,
      laptops: 24.5,
      other: 11.5
    }
  },
  {
    timestamp: '2025-01-04',
    totalConsumption: 135.2,
    co2Emissions: 56.8,
    savingsPercentage: 10.2,
    breakdown: {
      lighting: 40.1,
      ac: 59.2,
      laptops: 24.3,
      other: 11.6
    }
  },
  {
    timestamp: '2025-01-05',
    totalConsumption: 133.7,
    co2Emissions: 55.9,
    savingsPercentage: 11.2,
    breakdown: {
      lighting: 39.5,
      ac: 58.4,
      laptops: 24.2,
      other: 11.6
    }
  },
  {
    timestamp: '2025-01-06',
    totalConsumption: 130.1,
    co2Emissions: 54.2,
    savingsPercentage: 13.6,
    breakdown: {
      lighting: 38.2,
      ac: 56.7,
      laptops: 23.9,
      other: 11.3
    }
  },
  {
    timestamp: '2025-01-07',
    totalConsumption: 128.3,
    co2Emissions: 53.1,
    savingsPercentage: 14.8,
    breakdown: {
      lighting: 37.4,
      ac: 55.8,
      laptops: 23.7,
      other: 11.4
    }
  }
];

export const achievements: Achievement[] = [
  {
    id: 'a1',
    title: 'Energy Saver',
    description: 'Reduced energy consumption by 10%',
    points: 100,
    isCompleted: true,
    icon: 'Zap'
  },
  {
    id: 'a2',
    title: 'Dark Mode Master',
    description: 'Used dark mode for 30 days straight',
    points: 75,
    isCompleted: false,
    icon: 'Moon'
  },
  {
    id: 'a3',
    title: 'Collaboration Champion',
    description: 'Optimized seating proximity with 5+ colleagues',
    points: 150,
    isCompleted: true,
    icon: 'Users'
  },
  {
    id: 'a4',
    title: 'Carbon Crusher',
    description: 'Reduced CO2 emissions by 15%',
    points: 120,
    isCompleted: false,
    icon: 'Leaf'
  },
  {
    id: 'a5',
    title: 'First Steps',
    description: 'Complete your first week of energy monitoring',
    points: 50,
    isCompleted: true,
    icon: 'Footprints'
  },
  {
    id: 'a6',
    title: 'Optimization Guru',
    description: 'Followed 10 energy-saving recommendations',
    points: 100,
    isCompleted: false,
    icon: 'Lightbulb'
  }
];

export const getWeeklyEnergyData = (): EnergyData[] => {
  return energyData;
};

export const getDailyEnergyData = (): EnergyData => {
  return energyData[energyData.length - 1];
};

export const getEmployeeRecommendations = (employeeId: string): string[] => {
  const recommendations = [
    'Consider moving closer to colleagues in your department to optimize AC usage',
    'Switch to dark mode to reduce screen energy consumption by up to 30%',
    'Adjust your laptop screen brightness to 70% for optimal energy savings',
    'Enable sleep mode after 5 minutes of inactivity',
    'Join the "Shared Space" initiative to reduce overall energy usage'
  ];
  
  return recommendations.slice(0, 3);
};

export const getLeaderboard = (): Employee[] => {
  return [...allEmployees].sort((a, b) => b.awePoints - a.awePoints);
};

export const calculatePotentialSavings = (): { energy: number; co2: number; cost: number } => {
  return {
    energy: 42.3,
    co2: 18.5,
    cost: 12.7
  };
};