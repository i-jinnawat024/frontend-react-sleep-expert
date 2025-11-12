import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { Dashboard } from './components/Dashboard';
import { CustomerProfile } from './components/CustomerProfile';
import { SleepTest } from './components/SleepTest';
import { RecommendationComponent } from './components/Recommendation';
import { EmployeeProfile } from './components/EmployeeProfile';
import { ExportDialog } from './components/ExportDialog';
import { Employee, Customer } from './types';
import {
  initializeEmployee,
  getEmployee,
  saveEmployee,
  addCustomer,
  updateCustomer,
  getCustomerById,
} from './lib/storage';
import { toast } from 'sonner@2.0.3';

type Screen = 'dashboard' | 'profile' | 'test' | 'recommend' | 'employee-profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [currentCustomerId, setCurrentCustomerId] = useState<string | null>(null);
  const [showExportDialog, setShowExportDialog] = useState(false);

  useEffect(() => {
    const emp = initializeEmployee();
    setEmployee(emp);
  }, []);

  const handleNewCustomer = () => {
    setCurrentCustomerId(null);
    setCurrentScreen('profile');
  };

  const handleViewCustomer = (customerId: string) => {
    setCurrentCustomerId(customerId);
    setCurrentScreen('profile');
  };

  const handleSaveCustomer = (customerData: Partial<Customer>): string => {
    if (!employee) return '';

    if (currentCustomerId) {
      // Update existing customer
      updateCustomer(currentCustomerId, customerData);
      toast.success('บันทึกข้อมูลลูกค้าเรียบร้อย');
      return currentCustomerId;
    } else {
      // Create new customer
      const newCustomer: Customer = {
        id: `customer-${Date.now()}`,
        name: customerData.name || '',
        age: customerData.age || 0,
        weight: customerData.weight || 0,
        height: customerData.height || 0,
        gender: customerData.gender || 'male',
        sleepPosition: customerData.sleepPosition || 'back',
        sleepProblems: customerData.sleepProblems || [],
        sleepWith: customerData.sleepWith || 'alone',
        preference: customerData.preference || 'medium',
        roomTemperature: customerData.roomTemperature || 25,
        budget: customerData.budget || 0,
        employeeId: employee.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      addCustomer(newCustomer);
      setCurrentCustomerId(newCustomer.id);
      toast.success('สร้างโปรไฟล์ลูกค้าใหม่เรียบร้อย');
      return newCustomer.id;
    }
  };

  const handleGoToTest = (customerId: string) => {
    setCurrentCustomerId(customerId);
    setCurrentScreen('test');
  };

  const handleGoToRecommend = () => {
    setCurrentScreen('recommend');
  };

  const handleExportPDF = (customerId: string) => {
    const customer = getCustomerById(customerId);
    if (customer) {
      setCurrentCustomerId(customerId);
      setCurrentScreen('recommend');
      // Simulate PDF generation
      setTimeout(() => {
        toast.success(`กำลังสร้าง PDF สำหรับ ${customer.name}...`);
      }, 500);
    }
  };

  const handleEmployeeProfileSave = (updatedEmployee: Employee) => {
    saveEmployee(updatedEmployee);
    setEmployee(updatedEmployee);
    setCurrentScreen('dashboard');
  };

  const handleComplete = () => {
    setCurrentCustomerId(null);
    setCurrentScreen('dashboard');
    toast.success('เสร็จสิ้น! กลับสู่หน้าแรก');
  };

  if (!employee) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary">
        <div className="text-center">
          <div className="animate-pulse">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      {currentScreen === 'dashboard' && (
        <Dashboard
          employeeName={employee.name}
          onNewCustomer={handleNewCustomer}
          onViewCustomer={handleViewCustomer}
          onExportPDF={handleExportPDF}
          onEmployeeProfile={() => setCurrentScreen('employee-profile')}
          onExportData={() => setShowExportDialog(true)}
        />
      )}

      {currentScreen === 'profile' && (
        <CustomerProfile
          customerId={currentCustomerId || undefined}
          employeeName={employee.name}
          employeeNameEn={employee.nameEn}
          onBack={() => setCurrentScreen('dashboard')}
          onSave={handleSaveCustomer}
          onNext={handleGoToTest}
        />
      )}

      {currentScreen === 'test' && currentCustomerId && (
        <SleepTest
          customerId={currentCustomerId}
          employeeName={employee.name}
          employeeNameEn={employee.nameEn}
          onBack={() => setCurrentScreen('profile')}
          onNext={handleGoToRecommend}
        />
      )}

      {currentScreen === 'recommend' && currentCustomerId && (
        <RecommendationComponent
          customerId={currentCustomerId}
          employee={employee}
          onBack={() => setCurrentScreen('test')}
          onComplete={handleComplete}
        />
      )}

      {currentScreen === 'employee-profile' && (
        <EmployeeProfile
          employee={employee}
          onBack={() => setCurrentScreen('dashboard')}
          onSave={handleEmployeeProfileSave}
        />
      )}

      <ExportDialog open={showExportDialog} onClose={() => setShowExportDialog(false)} />

      <Toaster position="top-center" />
    </>
  );
}
