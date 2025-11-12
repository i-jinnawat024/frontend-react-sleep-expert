export interface Employee {
  id: string;
  name: string;
  nameEn: string;
  position: string;
  phone: string;
  lineId: string;
  branch: string;
  photoUrl?: string;
}

export interface Customer {
  id: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  sleepPosition: 'back' | 'right' | 'left' | 'stomach';
  sleepProblems: string[];
  sleepWith: 'alone' | 'partner';
  preference: 'soft' | 'medium' | 'firm';
  roomTemperature: number;
  budget: number;
  employeeId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TestResult {
  id: string;
  customerId: string;
  productName: string;
  softness: number; // 1-5
  support: number; // 1-5
  cooling: number; // 1-5
  satisfaction: number; // 1-5
  customerFeedback: string;
  createdAt: string;
}

export interface Recommendation {
  customerId: string;
  recommendedProduct: string;
  reason: string;
  pillowRecommendation: string;
  additionalNotes: string;
  createdAt: string;
}
