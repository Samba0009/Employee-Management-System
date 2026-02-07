import { Employee, CreateEmployeeRequest, UpdateEmployeeRequest } from '@/types/employee';

// Simulated API endpoint
// const API_BASE_URL = '/api/employees';

// In-memory storage for demo purposes
let employees: Employee[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    salary: 95000,
    startDate: '2022-01-15',
    status: 'active',
    address: {
      street: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102'
    },
    emergencyContact: {
      name: 'Jane Doe',
      phone: '+1 (555) 987-6543',
      relationship: 'Spouse'
    },
    createdAt: '2022-01-15T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Marketing',
    position: 'Marketing Manager',
    salary: 85000,
    startDate: '2021-06-01',
    status: 'active',
    address: {
      street: '456 Oak Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    emergencyContact: {
      name: 'Tom Johnson',
      phone: '+1 (555) 876-5432',
      relationship: 'Brother'
    },
    createdAt: '2021-06-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const employeeService = {
  // Get all employees
  async getAllEmployees(): Promise<Employee[]> {
    await delay();
    return [...employees];
  },

  // Get employee by ID
  async getEmployeeById(id: string): Promise<Employee | null> {
    await delay();
    const employee = employees.find(emp => emp.id === id);
    return employee || null;
  },

  // Create new employee
  async createEmployee(data: CreateEmployeeRequest): Promise<Employee> {
    await delay();
    const newEmployee: Employee = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    employees.push(newEmployee);
    return newEmployee;
  },

  // Update employee
  async updateEmployee(data: UpdateEmployeeRequest): Promise<Employee | null> {
    await delay();
    const index = employees.findIndex(emp => emp.id === data.id);
    if (index === -1) return null;

    employees[index] = {
      ...employees[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return employees[index];
  },

  // Delete employee
  async deleteEmployee(id: string): Promise<boolean> {
    await delay();
    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) return false;

    employees.splice(index, 1);
    return true;
  },

  // Search employees
  async searchEmployees(query: string): Promise<Employee[]> {
    await delay();
    const lowercaseQuery = query.toLowerCase();
    return employees.filter(emp => 
      emp.firstName.toLowerCase().includes(lowercaseQuery) ||
      emp.lastName.toLowerCase().includes(lowercaseQuery) ||
      emp.email.toLowerCase().includes(lowercaseQuery) ||
      emp.department.toLowerCase().includes(lowercaseQuery) ||
      emp.position.toLowerCase().includes(lowercaseQuery)
    );
  }
};