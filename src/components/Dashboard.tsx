import { useState } from 'react';
import { Plus, Search, FileText, User, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Customer } from '../types';
import { getCustomers } from '../lib/storage';

interface DashboardProps {
  employeeName: string;
  onNewCustomer: () => void;
  onViewCustomer: (customerId: string) => void;
  onExportPDF: (customerId: string) => void;
  onEmployeeProfile: () => void;
  onExportData: () => void;
}

export function Dashboard({
  employeeName,
  onNewCustomer,
  onViewCustomer,
  onExportPDF,
  onEmployeeProfile,
  onExportData,
}: DashboardProps) {
  const [customers, setCustomers] = useState<Customer[]>(getCustomers());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 shadow-md">
        <div className="max-w-7xl mx-auto">
          <h1 className="mb-2">สวัสดี, คุณ{employeeName}</h1>
          <p className="opacity-90">Sleep Expert Assistant</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Main Action Button */}
        <Button
          onClick={onNewCustomer}
          className="w-full md:w-auto bg-[#4CAF50] hover:bg-[#45a049] text-white py-6 shadow-lg"
          size="lg"
        >
          <Plus className="mr-2 h-5 w-5" />
          เริ่มโปรไฟล์ลูกค้าใหม่
        </Button>

        {/* Customer List Section */}
        <div className="bg-card rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2>รายชื่อลูกค้าที่ดูแล</h2>
            <div className="relative flex-1 md:max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ค้นหาลูกค้า..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {filteredCustomers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>ยังไม่มีลูกค้าในระบบ</p>
              <p className="mt-2">กดปุ่มด้านบนเพื่อเริ่มต้น</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredCustomers.map((customer) => (
                <Card key={customer.id} className="p-4 hover:shadow-lg transition-shadow">
                  <div className="space-y-3">
                    <div>
                      <h3 className="mb-1">{customer.name}</h3>
                      <p className="text-muted-foreground">
                        {customer.age} ปี | {customer.gender === 'male' ? 'ชาย' : customer.gender === 'female' ? 'หญิง' : 'อื่นๆ'}
                      </p>
                      <p className="text-muted-foreground">
                        ปัญหา: {customer.sleepProblems.join(', ')}
                      </p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button
                        onClick={() => onViewCustomer(customer.id)}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <FileText className="mr-1 h-4 w-4" />
                        ดูรายละเอียด
                      </Button>
                      <Button
                        onClick={() => onExportPDF(customer.id)}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <Download className="mr-1 h-4 w-4" />
                        Export PDF
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Secondary Actions */}
        <div className="grid gap-4 md:grid-cols-2">
          <Button
            onClick={onEmployeeProfile}
            variant="outline"
            className="py-6"
            size="lg"
          >
            <User className="mr-2 h-5 w-5" />
            โปรไฟล์ของฉัน (นามบัตร)
          </Button>
          <Button
            onClick={onExportData}
            variant="outline"
            className="py-6"
            size="lg"
          >
            <Download className="mr-2 h-5 w-5" />
            ส่งออกข้อมูล (Export)
          </Button>
        </div>
      </div>
    </div>
  );
}
