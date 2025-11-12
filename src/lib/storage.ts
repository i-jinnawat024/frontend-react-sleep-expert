import {
  Employee,
  Customer,
  TestResult,
  Recommendation,
} from "../types";

const STORAGE_KEYS = {
  EMPLOYEE: "sleep_expert_employee",
  CUSTOMERS: "sleep_expert_customers",
  TESTS: "sleep_expert_tests",
  RECOMMENDATIONS: "sleep_expert_recommendations",
};

// Employee functions
export const getEmployee = (): Employee | null => {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem(STORAGE_KEYS.EMPLOYEE);
  return data ? JSON.parse(data) : null;
};

export const saveEmployee = (employee: Employee): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEYS.EMPLOYEE,
    JSON.stringify(employee),
  );
};

export const initializeEmployee = (): Employee => {
  const existing = getEmployee();
  if (existing) return existing;

  const defaultEmployee: Employee = {
    id: "emp-1",
    name: "ใบหม่อน",
    nameEn: "Baimaon",
    position: "Sleep Expert",
    phone: "08x-xxx-xxxx",
    lineId: "@baimaon_sleep",
    branch: "Mattress City",
  };

  saveEmployee(defaultEmployee);
  return defaultEmployee;
};

// Customer functions
export const getCustomers = (): Customer[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOMERS);
  return data ? JSON.parse(data) : [];
};

export const saveCustomers = (customers: Customer[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEYS.CUSTOMERS,
    JSON.stringify(customers),
  );
};

export const getCustomerById = (
  id: string,
): Customer | null => {
  const customers = getCustomers();
  return customers.find((c) => c.id === id) || null;
};

export const addCustomer = (customer: Customer): void => {
  const customers = getCustomers();
  customers.push(customer);
  saveCustomers(customers);
};

export const updateCustomer = (
  id: string,
  updates: Partial<Customer>,
): void => {
  const customers = getCustomers();
  const index = customers.findIndex((c) => c.id === id);
  if (index !== -1) {
    customers[index] = {
      ...customers[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    saveCustomers(customers);
  }
};

export const deleteCustomer = (id: string): void => {
  const customers = getCustomers();
  saveCustomers(customers.filter((c) => c.id !== id));

  // Also delete related tests and recommendations
  const tests = getTests().filter((t) => t.customerId !== id);
  saveTests(tests);

  const recommendations = getRecommendations().filter(
    (r) => r.customerId !== id,
  );
  saveRecommendations(recommendations);
};

// Test functions
export const getTests = (): TestResult[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEYS.TESTS);
  return data ? JSON.parse(data) : [];
};

export const saveTests = (tests: TestResult[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEYS.TESTS,
    JSON.stringify(tests),
  );
};

export const getTestsByCustomer = (
  customerId: string,
): TestResult[] => {
  return getTests().filter((t) => t.customerId === customerId);
};

export const addTest = (test: TestResult): void => {
  const tests = getTests();
  tests.push(test);
  saveTests(tests);
};

export const deleteTest = (id: string): void => {
  const tests = getTests();
  saveTests(tests.filter((t) => t.id !== id));
};

// Recommendation functions
export const getRecommendations = (): Recommendation[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(
    STORAGE_KEYS.RECOMMENDATIONS,
  );
  return data ? JSON.parse(data) : [];
};

export const saveRecommendations = (
  recommendations: Recommendation[],
): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    STORAGE_KEYS.RECOMMENDATIONS,
    JSON.stringify(recommendations),
  );
};

export const getRecommendationByCustomer = (
  customerId: string,
): Recommendation | null => {
  const recommendations = getRecommendations();
  return (
    recommendations.find((r) => r.customerId === customerId) ||
    null
  );
};

export const saveRecommendation = (
  recommendation: Recommendation,
): void => {
  const recommendations = getRecommendations();
  const index = recommendations.findIndex(
    (r) => r.customerId === recommendation.customerId,
  );

  if (index !== -1) {
    recommendations[index] = recommendation;
  } else {
    recommendations.push(recommendation);
  }

  saveRecommendations(recommendations);
};